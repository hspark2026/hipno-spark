"use client";

import { currency, type OrderRecord } from "../lib/orders";
import { CONTACT_EMAIL } from "../lib/contact";

export default function OrderBill({ order }: { order: OrderRecord }) {
  return (
    <section className="bill-sheet print-area" aria-label="Pro forma bill">
      <header className="bill-header"><div><p className="bill-brand">HIPNO-SPARK</p><p>Handcrafted candles · Dehradun, India</p><p>{CONTACT_EMAIL}</p></div><div><h2>Pro forma bill</h2><p>Reference: {order.id}</p><p>{new Date(order.created_at).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</p></div></header>
      <p className="bill-notice">Order summary only · Not a GST tax invoice or payment receipt.</p>
      <div className="bill-customer"><p className="eyebrow">Delivery details</p><strong>{order.customer.name}</strong><p>{order.customer.address}, {order.customer.city}, {order.customer.state} – {order.customer.pincode}</p><p>{order.customer.email} · {order.customer.phone}</p></div>
      <div className="bill-table-wrap"><table className="bill-table"><thead><tr><th>Candle / 300 ML</th><th>Qty</th><th>Rate</th><th>Offer</th><th>Amount</th></tr></thead><tbody>{order.lines.map(line => <tr key={line.id}><td>{line.name}</td><td>{line.quantity}</td><td>{currency(line.unit_paise)}</td><td>{line.promotion_percent}%</td><td>{currency(line.line_total_paise)}</td></tr>)}</tbody></table></div>
      <div className="bill-totals"><div><span>Subtotal</span><strong>{currency(order.subtotal_paise)}</strong></div><div><span>Promotion savings</span><strong>−{currency(order.discount_paise)}</strong></div><div><span>Product total</span><strong>{currency(order.total_paise)}</strong></div><div><span>Delivery</span><strong>{order.shipping_paise === null ? "Pending confirmation" : currency(order.shipping_paise)}</strong></div><div className="bill-grand"><span>{order.shipping_paise === null ? "Product total (delivery extra)" : "Total order amount"}</span><strong>{currency(order.total_paise + (order.shipping_paise ?? 0))}</strong></div></div>
      <div className="bill-payment"><strong>Payment status: {order.payment_status === "paid" ? "Marked paid by seller" : order.payment_status === "refunded" ? "Marked refunded by seller" : "Pending"}</strong><p>{order.payment_reference ? `Seller payment reference: ${order.payment_reference}` : "Online payment is not connected. Confirm payment and shipping directly with HIPNO-SPARK."}</p></div>
      <button type="button" className="button button-outline no-print full-width" onClick={() => window.print()}>Print / Save bill as PDF</button>
    </section>
  );
}
