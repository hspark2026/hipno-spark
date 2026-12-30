import type { OrderRecord } from "./orders";

const COOKIE = "hipno_admin_session";
// This is a publishable Supabase project key, not a service-role secret.
// The production Edge Function keeps privileged database credentials in Supabase.
const config = () => ({
  url: (process.env.SUPABASE_URL || "https://ygwuxpnofpxejkxwsrmv.supabase.co").replace(/\/$/, ""),
  anon: process.env.SUPABASE_ANON_KEY || "sb_publishable_A6ba3us5s_xyKz2H09PhtA_s1CE3lr3",
  adminEmail: (process.env.ADMIN_EMAIL || "hipnospark@gmail.com").trim().toLowerCase(),
});
export function databaseReady() { const c = config(); return Boolean(c.url && c.anon); }
export function adminReady() { const c = config(); return Boolean(databaseReady() && c.anon && c.adminEmail); }
export function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers } });
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return !origin || origin === new URL(request.url).origin;
}
export async function readJson(request: Request, limit = 24000): Promise<unknown> {
  if (Number(request.headers.get("content-length") || 0) > limit) throw new Error("Request too large.");
  const text = await request.text();
  if (text.length > limit) throw new Error("Request too large.");
  return JSON.parse(text);
}
async function edgeRequest(body: object, token?: string) {
  const c = config();
  if (!databaseReady()) throw new Error("Order database not configured.");
  const headers: Record<string,string> = { apikey: c.anon, "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  return await fetch(`${c.url}/functions/v1/hipno-orders`, { method: "POST", headers, body: JSON.stringify(body), cache: "no-store" });
}
export async function insertOrder(order: OrderRecord): Promise<OrderRecord> {
  const response = await edgeRequest({ action: "create", id: order.id, customer: order.customer, items: order.lines.map(line => ({ id: line.id, quantity: line.quantity })) });
  if (!response.ok) throw new Error("Order database unavailable.");
  const result = await response.json() as { order: OrderRecord };
  if (!result.order || result.order.id !== order.id) throw new Error("Order not confirmed.");
  return result.order;
}
export async function listOrders(request: Request): Promise<OrderRecord[]> {
  const response = await edgeRequest({ action: "list" }, getCookie(request));
  if (!response.ok) throw new Error("Order database unavailable.");
  return (await response.json() as { orders: OrderRecord[] }).orders;
}
export async function updateOrder(request: Request, id: string, patch: Partial<OrderRecord>): Promise<OrderRecord | null> {
  const response = await edgeRequest({ action: "update", id, patch }, getCookie(request));
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Order database unavailable.");
  return (await response.json() as { order: OrderRecord }).order;
}

function getCookie(request: Request) {
  const entry = request.headers.get("cookie")?.split(";").map(value => value.trim()).find(value => value.startsWith(COOKIE + "="));
  return entry ? entry.slice(COOKIE.length + 1) : "";
}
export async function isAdmin(request: Request) {
  if (!adminReady()) return false;
  const token = getCookie(request);
  if (!token || token.length > 8000) return false;
  const c = config();
  try {
    const response = await fetch(`${c.url}/auth/v1/user`, { headers: { apikey: c.anon, Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (!response.ok) return false;
    const user = await response.json() as { email?: string; id?: string; email_confirmed_at?: string; is_anonymous?: boolean };
    return Boolean(user.id && user.email_confirmed_at && user.is_anonymous !== true && user.email?.toLowerCase() === c.adminEmail);
  } catch { return false; }
}
export async function signIn(email: string, password: string) {
  const c = config();
  if (!adminReady() || email.trim().toLowerCase() !== c.adminEmail) return null;
  const response = await fetch(`${c.url}/auth/v1/token?grant_type=password`, {
    method: "POST", headers: { apikey: c.anon, "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.trim().toLowerCase(), password }), cache: "no-store",
  });
  if (!response.ok) return null;
  const result = await response.json() as { access_token?: string; expires_in?: number; user?: { email?: string; email_confirmed_at?: string; is_anonymous?: boolean } };
  if (!result.access_token || !result.user?.email_confirmed_at || result.user.is_anonymous === true || result.user?.email?.toLowerCase() !== c.adminEmail) return null;
  const maxAge = Math.max(1, Math.min(3600, result.expires_in || 3600));
  return `${COOKIE}=${result.access_token}; Path=/; Max-Age=${maxAge}; Secure; HttpOnly; SameSite=Strict`;
}
export function clearAdminCookie() {
  return `${COOKIE}=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Strict`;
}
