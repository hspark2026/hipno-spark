import { randomUUID } from "node:crypto";
import { createOrder, makeQuote, validateCustomer, type OrderInput } from "../../../lib/orders";
import { databaseReady, insertOrder, json, readJson, sameOrigin } from "../../../lib/order-server";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
  try {
    const data = await readJson(request) as { items?: OrderInput[]; customer?: unknown; website?: string };
    if (!data || data.website) return json({ error: "Invalid request." }, 400);
    const quote = makeQuote(data.items || []);
    const customer = validateCustomer(data.customer);
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const id = `HPS-${date}-${randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase()}`;
    const order = createOrder(id, customer, quote);
    if (databaseReady()) {
      try {
        const saved = await insertOrder(order);
        return json({ stored: true, order: saved }, 201);
      } catch {
        return json({ stored: false, order, message: "Order not saved online. Please send your order request by email." }, 503);
      }
    }
    return json({ stored: false, order, message: "Online order storage is not active yet. Please send this order request by email." }, 503);
  } catch (error) {
    return json({ error: error instanceof Error && error.message !== "Unexpected end of JSON input" ? error.message : "Please check your order details." }, 400);
  }
}
