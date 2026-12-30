import { products } from "../data/candle-products";

export const currency = (paise: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(paise / 100);

export const fulfillmentStatuses = ["new", "confirmed", "packed", "shipped", "delivered", "cancelled"] as const;
export const paymentStatuses = ["pending", "paid", "refunded"] as const;
export type FulfillmentStatus = typeof fulfillmentStatuses[number];
export type PaymentStatus = typeof paymentStatuses[number];
export type Customer = { name: string; email: string; phone: string; address: string; city: string; state: string; pincode: string };
export type QuoteLine = { id: string; name: string; image: string; quantity: number; regular_paise: number; unit_paise: number; promotion_percent: number; line_total_paise: number };
export type Quote = { lines: QuoteLine[]; count: number; subtotal_paise: number; discount_paise: number; total_paise: number };
export type OrderRecord = Quote & {
  id: string;
  created_at: string;
  customer: Customer;
  shipping_paise: number | null;
  fulfillment_status: FulfillmentStatus;
  payment_status: PaymentStatus;
  payment_reference: string | null;
  admin_note: string | null;
};
export type OrderInput = { id: string; quantity: number };

function canonicalId(asin?: string, name = "") {
  if (asin === "B0HTQ77JBD") return "B0HX8JJKZ6";
  return asin || name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-300ml";
}

const catalogue = new Map(products.map(product => [canonicalId(product.asin, product.name), product]));
export function makeQuote(input: OrderInput[]): Quote {
  if (!Array.isArray(input) || input.length < 1 || input.length > 30) throw new Error("Select at least one eligible 300 ML candle.");
  const qtyById = new Map<string, number>();
  for (const line of input) {
    if (!line || typeof line.id !== "string" || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 999) throw new Error("Please check your quantities.");
    const id = canonicalId(line.id);
    if (!catalogue.has(id)) throw new Error("An item is not in the 300 ML collection. Refresh your cart.");
    qtyById.set(id, (qtyById.get(id) ?? 0) + line.quantity);
  }
  const count = [...qtyById.values()].reduce((sum, quantity) => sum + quantity, 0);
  if (count > 999) throw new Error("For bulk orders of more than 999 candles, contact us by email.");
  const lines: QuoteLine[] = [...qtyById].map(([id, quantity]) => {
    const product = catalogue.get(id)!;
    const regular_paise = Math.round(product.price * 100);
    const promotion_percent = count >= 2 ? product.promotionPercent : 0;
    const unit_paise = Math.round(regular_paise * (100 - promotion_percent) / 100);
    return { id, name: product.name, image: product.images[0], quantity, regular_paise, unit_paise, promotion_percent, line_total_paise: unit_paise * quantity };
  });
  const subtotal_paise = lines.reduce((sum, line) => sum + line.regular_paise * line.quantity, 0);
  const total_paise = lines.reduce((sum, line) => sum + line.line_total_paise, 0);
  return { lines, count, subtotal_paise, discount_paise: subtotal_paise - total_paise, total_paise };
}

export function validateCustomer(value: unknown): Customer {
  if (!value || typeof value !== "object") throw new Error("Enter your delivery details.");
  const data = value as Record<string, unknown>;
  function field(name: string, min: number, max: number) {
    const text = typeof data[name] === "string" ? (data[name] as string).trim() : "";
    if (text.length < min || text.length > max) throw new Error(`Please enter a valid ${name}.`);
    return text;
  }
  const name = field("name", 2, 100);
  const email = field("email", 5, 160);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");
  const phone = field("phone", 10, 16);
  if (!/^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(phone.replace(/\s|-/g, ""))) throw new Error("Enter a valid Indian mobile number.");
  const address = field("address", 8, 350);
  const city = field("city", 2, 100);
  const state = field("state", 2, 100);
  const pincode = field("pincode", 6, 6);
  if (!/^[1-9]\d{5}$/.test(pincode)) throw new Error("Enter a valid 6-digit PIN code.");
  return { name, email, phone, address, city, state, pincode };
}

export function createOrder(id: string, customer: Customer, quote: Quote): OrderRecord {
  return { ...quote, id, created_at: new Date().toISOString(), customer, shipping_paise: null, fulfillment_status: "new", payment_status: "pending", payment_reference: null, admin_note: null };
}

export function orderEmail(order: OrderRecord) {
  return [
    "Hello HIPNO-SPARK!", "I would like to request this order.", `Reference: ${order.id}`, "",
    ...order.lines.map(line => `${line.name} · 300 ML | Qty ${line.quantity} | ${currency(line.unit_paise)} each | ${line.promotion_percent}% offer | ${currency(line.line_total_paise)}`),
    "", `Subtotal: ${currency(order.subtotal_paise)}`, `Promotion saving: ${currency(order.discount_paise)}`, `Product total: ${currency(order.total_paise)}`,
    "Delivery fees: To be confirmed", "", "Delivery details:", order.customer.name, order.customer.email, order.customer.phone, order.customer.address, `${order.customer.city}, ${order.customer.state} - ${order.customer.pincode}`,
    "", "Payment is pending. Please confirm stock, shipping and payment instructions.",
  ].join("\n");
}
