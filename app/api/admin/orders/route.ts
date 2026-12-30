import { adminReady, isAdmin, json, listOrders, readJson, sameOrigin, updateOrder } from "../../../../lib/order-server";
import { fulfillmentStatuses, paymentStatuses, type OrderRecord } from "../../../../lib/orders";

export async function GET(request: Request) {
  if (!adminReady()) return json({ error: "Admin database setup is not complete." }, 503);
  if (!await isAdmin(request)) return json({ error: "Sign in to view orders." }, 401);
  try { return json({ orders: await listOrders(request) }); }
  catch { return json({ error: "Could not load orders." }, 503); }
}
export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
  if (!adminReady() || !await isAdmin(request)) return json({ error: "Please sign in." }, 401);
  try {
    const data = await readJson(request, 6000) as { id?: string; fulfillment_status?: OrderRecord["fulfillment_status"]; payment_status?: OrderRecord["payment_status"]; shipping_paise?: number | null; payment_reference?: string | null; admin_note?: string | null };
    if (typeof data.id !== "string" || !/^HPS-\d{8}-[A-F0-9]{12}$/.test(data.id)) return json({ error: "Invalid order reference." }, 400);
    if (!data.fulfillment_status || !fulfillmentStatuses.includes(data.fulfillment_status) || !data.payment_status || !paymentStatuses.includes(data.payment_status)) return json({ error: "Choose valid order and payment statuses." }, 400);
    if (data.shipping_paise !== null && (!Number.isInteger(data.shipping_paise) || (data.shipping_paise as number) < 0 || (data.shipping_paise as number) > 10000000)) return json({ error: "Enter a valid delivery charge or leave it pending." }, 400);
    const reference = typeof data.payment_reference === "string" ? data.payment_reference.trim().slice(0, 120) : null;
    if (data.payment_status === "paid" && (!reference || data.shipping_paise === null)) return json({ error: "Confirm delivery charges and enter the verified payment reference before marking paid." }, 400);
    const note = typeof data.admin_note === "string" ? data.admin_note.trim().slice(0, 1000) : null;
    const order = await updateOrder(request, data.id, { fulfillment_status: data.fulfillment_status, payment_status: data.payment_status, shipping_paise: data.shipping_paise, payment_reference: reference, admin_note: note });
    return order ? json({ order }) : json({ error: "Order not found." }, 404);
  } catch { return json({ error: "Unable to update the order." }, 503); }
}
