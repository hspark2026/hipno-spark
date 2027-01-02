"use client";

import { useState, type FormEvent } from "react";
import Navbar from "../../components/Navbar";
import OrderBill from "../../components/OrderBill";
import { useCart } from "../../components/CartProvider";
import { currency, makeQuote, orderEmail, type OrderRecord, type Quote } from "../../lib/orders";
import { emailLink } from "../../lib/contact";

export default function CheckoutPage() {
  const cart = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ order: OrderRecord; stored: boolean; message?: string } | null>(null);
  let quote: Quote | null = null;
  let cartError = "";
  if (cart.items.length) {
    try { quote = makeQuote(cart.items.map(({ id, quantity }) => ({ id, quantity }))); }
    catch (err) { cartError = err instanceof Error ? err.message : "Please check your cart."; }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || !quote) return;
    const form = new FormData(event.currentTarget);
    const customer = Object.fromEntries(["name", "email", "phone", "address", "city", "state", "pincode"].map(key => [key, String(form.get(key) || "")]));
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: cart.items.map(({ id, quantity }) => ({ id, quantity })), customer, website: form.get("website") || "" }) });
      const data = await response.json();
      if (data.order) {
        const stored = response.status === 201 && data.stored === true;
        setResult({ order: data.order, stored, message: data.message });
        if (stored) {
          // A saved request is not a paid purchase.
          const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
          analytics.gtag?.("event", "order_request", { currency: "INR", transaction_id: data.order.id });
          cart.clear();
          window.history.replaceState(null, "", "/checkout?status=order-received");
        }
      } else setError(data.error || "Could not prepare your order. Please try again.");
    } catch { setError("Could not connect. Your cart has been kept. Please try again."); }
    finally { setLoading(false); }
  }

  return (
    <main className="storefront">
      <Navbar />
      <div className="content-width checkout-page">
        <header className="checkout-heading no-print"><p className="eyebrow">HIPNO-SPARK · Order request</p><h1 className="display-heading">{result ? (result.stored ? "Order request confirmed." : "Your order draft.") : "Checkout."}</h1><p>Direct UPI payment is available after HIPNO-SPARK confirms stock and the final total including delivery.</p></header>
        {result ? <div className="checkout-result">
          <div className="order-feedback no-print"><h2>{result.stored ? "Order request received" : "Your draft is ready to send"}</h2><p>{result.stored ? "Your request has been saved. Payment is pending; delivery and payment details will be confirmed by the seller." : result.message || "Your request has not been submitted online. Send the email draft to place your request."}</p><a className="button button-primary" href={emailLink(`HIPNO-SPARK | Order request ${result.order.id}`, orderEmail(result.order))}>Email {result.stored ? "order details" : "order request"} ↗</a><a className="button button-outline" href="/#collection">Continue shopping</a></div>
          {result.stored && <section className="order-feedback no-print"><h2>Direct UPI payment</h2><p>Wait for HIPNO-SPARK to confirm the final amount including delivery before paying. UPI ID: <strong>7456908809@kotakbank</strong>. Verify the recipient name Rajan Tomar in your UPI app.</p><p>After payment, email your order ID and UPI transaction reference. Payment is pending until the seller verifies receipt in the bank account.</p><a className="button button-outline" href={emailLink(`HIPNO-SPARK | Payment reference ${result.order.id}`, `Order ID: ${result.order.id}\nUPI transaction reference: \nAmount paid: \n`)}>Send payment reference</a></section>}
          <OrderBill order={result.order} />
        </div> : !cart.ready ? <p className="checkout-empty">Loading your cart…</p> : !quote ? <div className="checkout-empty"><h2>{cartError || "Your cart is empty."}</h2><a href="/#collection" className="button button-primary">Shop candles</a></div> : <div className="checkout-grid">
          <form onSubmit={submit} className="checkout-form no-print">
            <h2>Delivery information</h2>
            <p className="form-note">Your contact and delivery details are used only to confirm and fulfil your order request.</p>
            <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
            <label>Mobile number<input name="phone" type="tel" autoComplete="tel" required minLength={10} maxLength={16} placeholder="10-digit Indian mobile number" /></label>
            <label>Delivery address<textarea name="address" autoComplete="street-address" required minLength={8} maxLength={350} rows={3} /></label>
            <div className="checkout-fields"><label>City<input name="city" autoComplete="address-level2" minLength={2} maxLength={100} required /></label><label>State<input name="state" autoComplete="address-level1" required minLength={2} maxLength={100} /></label></div>
            <label>PIN code<input name="pincode" autoComplete="postal-code" inputMode="numeric" required pattern="[1-9][0-9]{5}" maxLength={6} /></label>
            <div className="checkout-trap" aria-hidden="true"><label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <p className="form-note">Submit your order request first. Pay by UPI only after the seller confirms the final amount.</p>
            {error && <p role="alert" className="form-error">{error}</p>}
            <button className="button button-primary full-width" disabled={loading} type="submit">{loading ? "Preparing order…" : "Prepare order & bill"} <span aria-hidden="true">→</span></button>
          </form>
          <aside className="checkout-summary no-print"><h2>Order summary ({quote.count})</h2>
            {quote.lines.map(line => <div className="checkout-line" key={line.id}><img src={line.image} alt="" /><div><strong>{line.name}</strong><p>300 ML · Qty {line.quantity}</p>{line.promotion_percent > 0 && <p>{line.promotion_percent}% offer applied</p>}</div><strong>{currency(line.line_total_paise)}</strong></div>)}
            <div className="quote-totals"><div><span>Subtotal</span><strong>{currency(quote.subtotal_paise)}</strong></div><div><span>Promotion savings</span><strong>−{currency(quote.discount_paise)}</strong></div><div><span>Delivery</span><span>To be confirmed</span></div><div className="bill-grand"><span>Product total</span><strong>{currency(quote.total_paise)}</strong></div></div>
            <button className="button button-outline full-width" onClick={cart.open}>Edit cart</button>
          </aside>
        </div>}
      </div>
    </main>
  );
}
