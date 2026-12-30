import { createOrder, makeQuote, validateCustomer, fulfillmentStatuses, paymentStatuses, type OrderInput, type OrderRecord } from "./orders.ts";

const publicKey = "sb_publishable_A6ba3us5s_xyKz2H09PhtA_s1CE3lr3";
const adminEmail = "hipnospark@gmail.com";
const url = (Deno.env.get("SUPABASE_URL") || "").replace(/\/$/, "");
function secretKey() {
  try { const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); if (typeof keys.default === "string") return keys.default; } catch {}
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
}
const serviceKey = secretKey();
function respond(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {status, headers: {"Content-Type":"application/json","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}
async function dbRequest(query = "", init: RequestInit = {}) {
  if (!url || !serviceKey) throw new Error("Order database unavailable.");
  const headers = new Headers(init.headers);
  headers.set("apikey", serviceKey);
  headers.set("Content-Type", "application/json");
  if (serviceKey.startsWith("eyJ")) headers.set("Authorization", "Bearer " + serviceKey);
  const res = await fetch(url + "/rest/v1/hipno_orders" + query, {...init, headers});
  if (!res.ok) throw new Error("Order database unavailable.");
  return res;
}
async function adminAuthorized(request: Request) {
  const authorization = request.headers.get("Authorization") || "";
  if (!authorization.startsWith("Bearer ") || authorization.length > 8100) return false;
  try {
    const res = await fetch(url + "/auth/v1/user", {headers: {"apikey":publicKey, "Authorization":authorization}});
    if (!res.ok) return false;
    const u = await res.json();
    return typeof u.id === "string" && u.email?.toLowerCase() === adminEmail &&
      Boolean(u.email_confirmed_at) && u.is_anonymous !== true;
  } catch {return false;}
}
const validId = (id: unknown): id is string => typeof id === "string" && /^HPS-\d{8}-[A-F0-9]{12}$/.test(id);
Deno.serve(async (request: Request) => {
  if (request.method !== "POST") return respond({error:"Method not allowed"}, 405);
  if (request.headers.get("apikey") !== publicKey) return respond({error:"Unauthorized"}, 401);
  let data: Record<string, unknown>;
  try {
    if (Number(request.headers.get("content-length") || 0) > 24000) return respond({error:"Request too large"},413);
    const text = await request.text();
    if (text.length > 24000) return respond({error:"Request too large"},413);
    data = JSON.parse(text);
    if (!data || typeof data !== "object" || Array.isArray(data)) return respond({error:"Invalid request"},400);
  } catch {return respond({error:"Invalid request"},400);}
  if (data.action === "create") {
    if (!validId(data.id)) return respond({error:"Invalid reference"},400);
    let order: OrderRecord;
    try {
      const customer = validateCustomer(data.customer);
      customer.email = customer.email.toLowerCase();
      order = createOrder(data.id, customer, makeQuote(data.items as OrderInput[]));
    } catch {return respond({error:"Invalid cart or customer information"},400);}
    try {
      // Limit repeated submissions from the same email. Orders always require
      // manual stock and payment confirmation; never mark paid automatically.
      const recent = new URLSearchParams({select:"id","customer->>email":"eq."+order.customer.email,created_at:"gte."+new Date(Date.now()-10*60*1000).toISOString(),limit:"6"});
      const matches = await (await dbRequest("?"+recent.toString())).json();
      if (Array.isArray(matches) && matches.length >= 6) return respond({error:"Too many recent order requests. Please contact HIPNO-SPARK."},429);
      await dbRequest("", {method:"POST",body:JSON.stringify(order),headers:{Prefer:"return=minimal"}});
      return respond({order},201);
    } catch {return respond({error:"Order storage unavailable"},503);}
  }
  // Every admin action validates the actual Supabase access token and verified
  // business email. The public project key is never sufficient for access.
  if (data.action !== "list" && data.action !== "update") return respond({error:"Invalid action"},400);
  if (!await adminAuthorized(request)) return respond({error:"Unauthorized"},401);
  try {
    if (data.action === "list") {
      const orders = await (await dbRequest("?select=*&order=created_at.desc&limit=200")).json();
      return respond({orders});
    }
    if (!validId(data.id) || !data.patch || typeof data.patch !== "object") return respond({error:"Invalid reference or update"},400);
    const patch = data.patch as Partial<OrderRecord>;
    if (!patch.fulfillment_status || !fulfillmentStatuses.includes(patch.fulfillment_status) ||
        !patch.payment_status || !paymentStatuses.includes(patch.payment_status)) return respond({error:"Invalid status"},400);
    if (patch.shipping_paise !== null && (!Number.isInteger(patch.shipping_paise) || Number(patch.shipping_paise) < 0 || Number(patch.shipping_paise) > 10000000)) return respond({error:"Invalid delivery charge"},400);
    const reference = typeof patch.payment_reference === "string" ? patch.payment_reference.trim().slice(0,120) : null;
    if (patch.payment_status === "paid" && (!reference || patch.shipping_paise === null)) return respond({error:"Verified payment and shipping required"},400);
    const note = typeof patch.admin_note === "string" ? patch.admin_note.trim().slice(0,1000) : null;
    const saved = await (await dbRequest("?id=eq."+encodeURIComponent(data.id), {method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({fulfillment_status:patch.fulfillment_status,payment_status:patch.payment_status,shipping_paise:patch.shipping_paise,payment_reference:reference,admin_note:note})})).json();
    return Array.isArray(saved) && saved[0] ? respond({order:saved[0]}) : respond({error:"Order not found"},404);
  } catch {return respond({error:"Order management unavailable"},503);}
});
