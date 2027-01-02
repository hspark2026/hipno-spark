"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { emailLink } from "../lib/contact";

export type CartProduct = {
  id: string;
  name: string;
  image: string;
  price: number;
  promotionPercent: number;
};

export type CartLine = CartProduct & { quantity: number };
type CartContextValue = {
  items: CartLine[];
  ready: boolean;
  clear: () => void;
  count: number;
  add: (product: CartProduct, quantity?: number) => void;
  open: () => void;
};
const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "hipno-spark-retail-cart-v1";

export function cartItemId(asin?: string, name = "") {
  if (asin === "B0HTQ77JBD") return "B0HX8JJKZ6";
  return asin || name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-300ml";
}

const money = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(paise / 100);

function lineTotal(item: CartLine, qualifies: boolean) {
  const regular = Math.round(item.price * 100);
  const unit = qualifies ? Math.round(regular * (100 - item.promotionPercent) / 100) : regular;
  return { regular, unit, subtotal: regular * item.quantity, total: unit * item.quantity };
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("CartProvider is required");
  return context;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(stored)) {
        const valid = stored.filter((item): item is CartLine => item && typeof item.id === "string" && typeof item.name === "string" && typeof item.image === "string" && Number.isFinite(item.price) && item.price > 0 && [2, 5, 10].includes(item.promotionPercent) && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 999);
        setItems(valid);
      }
    } catch { /* A disabled storage setting must not stop shopping. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* Cart still works during this visit. */ }
  }, [items, ready]);
  function add(product: CartProduct, quantity = 1) {
    const amount = Math.max(1, Math.min(999, Math.round(quantity)));
    setItems(current => {
      const existing = current.find(item => item.id === product.id);
      return existing
        ? current.map(item => item.id === product.id ? { ...product, quantity: Math.min(999, item.quantity + amount) } : item)
        : [...current, { ...product, quantity: amount }];
    });
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "add_to_cart", { currency: "INR", value: product.price * amount, items: [{ item_id: product.id, item_name: product.name, price: product.price, quantity: amount }] });
    setOpened(true);
  }
  function change(id: string, delta: number) {
    setItems(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, Math.min(999, item.quantity + delta)) } : item));
  }
  function remove(id: string) {
    setItems(current => current.filter(item => item.id !== id));
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <CartContext.Provider value={{ items, ready, clear: () => setItems([]), count, add, open: () => setOpened(true) }}>
      {children}
      {opened && <CartDrawer items={items} onClose={() => setOpened(false)} change={change} remove={remove} />}
    </CartContext.Provider>
  );
}

function CartDrawer({ items, onClose, change, remove }: { items: CartLine[]; onClose: () => void; change: (id: string, delta: number) => void; remove: (id: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifies = count >= 2;
  const subtotal = items.reduce((sum, item) => sum + lineTotal(item, qualifies).subtotal, 0);
  const total = items.reduce((sum, item) => sum + lineTotal(item, qualifies).total, 0);
  const message = [
    "Hello HIPNO-SPARK!",
    "I would like to place a website cart order:",
    ...items.flatMap((item, index) => {
      const price = lineTotal(item, qualifies);
      return ["", `${index + 1}. ${item.name} — 300 ML`, `Quantity: ${item.quantity}`, `Price per candle: ${money(price.unit)}`, ...(qualifies ? [`Promotion: ${item.promotionPercent}% off`] : []), `Line total: ${money(price.total)}`];
    }),
    "",
    `Subtotal: ${money(subtotal)}`,
    `Promotion saving: ${money(subtotal - total)}`,
    ...(qualifies ? ["Multi-buy offer applied: any 2+ eligible 300 ML candles"] : []),
    `Product total: ${money(total)}`,
    "Delivery city:",
    "Please confirm stock, delivery charges and payment details.",
  ].join("\n");

  return (
    <dialog ref={ref} className="cart-drawer" aria-label="Shopping cart" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) ref.current?.close(); }}>
      <div className="cart-shell">
        <header className="cart-header"><div><p className="eyebrow">Your selection</p><h2 className="display-heading">Cart <span>({count})</span></h2></div><button type="button" className="cart-close" aria-label="Close cart" onClick={() => ref.current?.close()}>×</button></header>
        {items.length ? <>
          <div className="cart-items">
            {items.map(item => {
              const price = lineTotal(item, qualifies);
              return (
                <article className="cart-line" key={item.id}>
                  <div className="cart-thumbnail">{item.image && <img src={item.image} alt={item.name} />}</div>
                  <div className="cart-line-info">
                    <h3>{item.name}</h3><p className="cart-size">300 ML · {money(price.unit)} each</p>
                    <p className="cart-line-offer">{qualifies ? `${item.promotionPercent}% offer applied` : `Add another 300 ML candle to save ${item.promotionPercent}%`}</p>
                    <div className="cart-line-controls">
                      <div className="quantity-stepper"><button type="button" disabled={item.quantity <= 1} aria-label={`Decrease ${item.name} in cart`} onClick={() => change(item.id, -1)}>−</button><output aria-label={`${item.name} cart quantity`}>{item.quantity}</output><button type="button" disabled={item.quantity >= 999} aria-label={`Increase ${item.name} in cart`} onClick={() => change(item.id, 1)}>+</button></div>
                      <button className="cart-remove" type="button" onClick={() => remove(item.id)} aria-label={`Remove ${item.name} from cart`}>Remove</button>
                    </div>
                  </div>
                  <div className="cart-line-price"><strong>{money(price.total)}</strong>{price.subtotal !== price.total && <s>{money(price.subtotal)}</s>}</div>
                </article>
              );
            })}
          </div>
          <footer className="cart-summary">
            <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
            <div><span>Promotion savings</span><strong className="cart-saving">−{money(subtotal - total)}</strong></div>
            <div className="cart-grand-total"><span>Product total</span><strong aria-live="polite">{money(total)}</strong></div>
            <p>Delivery charges and stock are confirmed by email. Mix & match: buy any 2 or more 300 ML candles. Each candle receives its assigned discount.</p>
            <a href="/checkout" onClick={() => (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "begin_checkout", { currency: "INR", value: total / 100, items: items.map(item => ({ item_id: item.id, item_name: item.name, price: lineTotal(item, qualifies).unit / 100, quantity: item.quantity })) })} className="button button-primary full-width">Proceed to checkout <span aria-hidden="true">→</span></a><a href={emailLink("HIPNO-SPARK | Website cart order", message)} className="text-link cart-email-link">Or email cart order ↗</a>
            <button type="button" className="button button-outline full-width" onClick={() => ref.current?.close()}>Continue shopping</button>
          </footer>
        </> : <div className="cart-empty"><p className="display-heading">Your cart is empty.</p><p>Choose a fragrance that feels like you.</p><a href="/#collection" className="button button-primary" onClick={() => ref.current?.close()}>Explore candles →</a></div>}
      </div>
    </dialog>
  );
}
