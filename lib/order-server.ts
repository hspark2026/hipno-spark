import type { OrderRecord } from "./orders";

const COOKIE = "hipno_admin_session";
const config = () => ({
  url: (process.env.SUPABASE_URL || "").replace(/\/$/, ""),
  service: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  anon: process.env.SUPABASE_ANON_KEY || "",
  adminEmail: (process.env.ADMIN_EMAIL || "").trim().toLowerCase(),
});
export function databaseReady() { const c = config(); return Boolean(c.url && c.service); }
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
async function dbRequest(query = "", init: RequestInit = {}) {
  const c = config();
  if (!databaseReady()) throw new Error("Order database not configured.");
  const headers: Record<string, string> = { apikey: c.service, "Content-Type": "application/json" };
  if (c.service.startsWith("eyJ")) headers.Authorization = `Bearer ${c.service}`;
  const merged = new Headers(headers);
  new Headers(init.headers).forEach((value, key) => merged.set(key, value));
  const response = await fetch(`${c.url}/rest/v1/hipno_orders${query}`, { ...init, headers: merged, cache: "no-store" });
  if (!response.ok) throw new Error("Order database unavailable.");
  return response;
}
export async function insertOrder(order: OrderRecord) {
  await dbRequest("", { method: "POST", body: JSON.stringify(order), headers: { Prefer: "return=minimal" } });
}
export async function listOrders(): Promise<OrderRecord[]> {
  const response = await dbRequest("?select=*&order=created_at.desc&limit=200");
  return await response.json() as OrderRecord[];
}
export async function updateOrder(id: string, patch: Partial<OrderRecord>): Promise<OrderRecord | null> {
  const response = await dbRequest(`?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(patch), headers: { Prefer: "return=representation" } });
  const result = await response.json() as OrderRecord[];
  return result[0] || null;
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
    const user = await response.json() as { email?: string; id?: string };
    return Boolean(user.id && user.email?.toLowerCase() === c.adminEmail);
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
  const result = await response.json() as { access_token?: string; expires_in?: number; user?: { email?: string } };
  if (!result.access_token || result.user?.email?.toLowerCase() !== c.adminEmail) return null;
  const maxAge = Math.max(1, Math.min(3600, result.expires_in || 3600));
  return `${COOKIE}=${result.access_token}; Path=/; Max-Age=${maxAge}; Secure; HttpOnly; SameSite=Strict`;
}
export function clearAdminCookie() {
  return `${COOKIE}=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Strict`;
}
