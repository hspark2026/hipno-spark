"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import OrderBill from "../../components/OrderBill";
import { currency, fulfillmentStatuses, paymentStatuses, type OrderRecord } from "../../lib/orders";

const pretty = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
export default function AdminPage() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/orders", { cache: "no-store" });
      const data = await response.json();
      if (response.ok) {
        const next = data.orders as OrderRecord[];
        setOrders(next); setSignedIn(true);
        setSelected(current => current && next.some(order => order.id === current) ? current : next[0]?.id || null);
      } else {
        setSignedIn(false); setOrders([]); setSelected(null);
        if (response.status !== 401) setError(data.error || "Admin unavailable.");
      }
    } catch { setError("Unable to connect to the admin service."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: data.get("email"), password: data.get("password") }) });
      const result = await response.json();
      if (response.ok) await refresh();
      else setError(result.error || "Unable to sign in.");
    } catch { setError("Unable to connect to the admin login service."); }
    finally { setLoading(false); }
  }
  async function logout() {
    try { await fetch("/api/admin/session", { method: "DELETE" }); }
    finally { setSignedIn(false); setOrders([]); setSelected(null); setError(""); }
  }
  const active = orders.find(order => order.id === selected);
  const filtered = orders.filter(order => [order.id, order.customer.name, order.customer.email, order.fulfillment_status, order.payment_status].some(value => value.toLowerCase().includes(search.trim().toLowerCase())));
  const paidTotal = orders.filter(order => order.payment_status === "paid").reduce((sum, order) => sum + order.total_paise + (order.shipping_paise ?? 0), 0);

  return (
    <main className="admin-page">
      <header className="admin-top no-print"><a className="brand-wordmark" href="/">HIPNO-SPARK<span>ORDER ADMINISTRATION</span></a><a className="text-link" href="/">View storefront ↗</a>{signedIn && <button onClick={logout} type="button" className="button button-outline">Sign out</button>}</header>
      {!signedIn ? <div className="admin-login">
        <p className="eyebrow">Private administration</p><h1 className="display-heading">Sign in.</h1><p>Authorised administrator only. Order and customer details are protected behind login.</p>
        <form onSubmit={login} className="checkout-form">
          <label>Admin email<input name="email" type="email" autoComplete="username" required /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={200} /></label>
          {error && <p role="alert" className="form-error">{error}</p>}
          <button type="submit" className="button button-primary full-width" disabled={loading}>{loading ? "Checking…" : "Sign in"}</button>
        </form>
      </div> : <div className="admin-content content-width">
        <header className="admin-heading no-print"><div><p className="eyebrow">Order management</p><h1 className="display-heading">Orders.</h1><p>Payment is manual until a gateway is connected. Mark paid only after confirming the receipt.</p></div><button type="button" onClick={refresh} className="button button-outline" disabled={loading}>Refresh orders</button></header>
        <div className="admin-stats no-print"><div><span>Recent orders</span><strong>{orders.length}</strong></div><div><span>Awaiting payment</span><strong>{orders.filter(order => order.payment_status === "pending" && order.fulfillment_status !== "cancelled").length}</strong></div><div><span>Recorded paid total</span><strong>{currency(paidTotal)}</strong></div></div>
        {error && <p className="form-error no-print" role="alert">{error}</p>}
        <div className="admin-order-grid">
          <section className="admin-list no-print"><h2>Recent orders</h2><label className="search-field"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search orders" placeholder="Order ID, name, status" value={search} onChange={event => setSearch(event.target.value)} /></label>
            {filtered.length === 0 && <p className="form-note">No matching orders.</p>}
            {filtered.map(order => <button key={order.id} type="button" className={order.id === selected ? "admin-order-row active" : "admin-order-row"} onClick={() => setSelected(order.id)}><span><strong>{order.customer.name}</strong><small>{order.id}</small><small>{pretty(order.fulfillment_status)} · {pretty(order.payment_status)}</small></span><strong>{currency(order.total_paise)}</strong></button>)}
            <p className="form-note">Showing up to 200 most recent orders.</p>
          </section>
          <section className="admin-detail">{active ? <OrderEditor key={active.id} order={active} onSave={updated => setOrders(current => current.map(order => order.id === updated.id ? updated : order))} /> : <div className="checkout-empty no-print">Select an order to view its details.</div>}</section>
        </div>
      </div>}
    </main>
  );
}

function OrderEditor({ order, onSave }: { order: OrderRecord; onSave: (order: OrderRecord) => void }) {
  const [status, setStatus] = useState(order.fulfillment_status);
  const [payment, setPayment] = useState(order.payment_status);
  const [shipping, setShipping] = useState(order.shipping_paise === null ? "" : String(order.shipping_paise / 100));
  const [reference, setReference] = useState(order.payment_reference || "");
  const [note, setNote] = useState(order.admin_note || "");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [failed, setFailed] = useState(false);
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setFeedback(""); setFailed(false);
    try {
      const response = await fetch("/api/admin/orders", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: order.id, fulfillment_status: status, payment_status: payment, shipping_paise: shipping.trim() ? Math.round(Number(shipping) * 100) : null, payment_reference: reference, admin_note: note }) });
      const result = await response.json();
      if (response.ok && result.order) { onSave(result.order); setFeedback("Changes saved."); }
      else { setFailed(true); setFeedback(result.error || "Unable to save changes."); }
    } catch { setFailed(true); setFeedback("Unable to connect."); }
    finally { setBusy(false); }
  }
  return <div className="admin-detail-content">
    <form className="checkout-form no-print" onSubmit={save}>
      <h2>Manage {order.id}</h2>
      <div className="checkout-fields"><label>Fulfilment status<select value={status} onChange={event => setStatus(event.target.value as OrderRecord["fulfillment_status"])}>{fulfillmentStatuses.map(value => <option key={value} value={value}>{pretty(value)}</option>)}</select></label><label>Payment status<select value={payment} onChange={event => setPayment(event.target.value as OrderRecord["payment_status"])}>{paymentStatuses.map(value => <option key={value} value={value}>{pretty(value)}</option>)}</select></label></div>
      <div className="checkout-fields"><label>Delivery charge (₹)<input type="number" min="0" max="100000" step="0.01" value={shipping} onChange={event => setShipping(event.target.value)} placeholder="Leave blank if pending" /></label><label>Verified payment reference<input value={reference} onChange={event => setReference(event.target.value)} maxLength={120} placeholder="Required for paid status" /></label></div>
      <label>Internal note<textarea rows={2} maxLength={1000} value={note} onChange={event => setNote(event.target.value)} /></label>
      <p className="form-note">Paid and refunded statuses are manual records, not bank or gateway verification. Delivery charges must be confirmed before marking paid.</p>
      {feedback && <p role={failed ? "alert" : "status"} className={failed ? "form-error" : "form-success"}>{feedback}</p>}
      <button className="button button-primary full-width" type="submit" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
    </form>
    <OrderBill order={order} />
  </div>;
}
