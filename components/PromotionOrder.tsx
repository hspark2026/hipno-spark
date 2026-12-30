"use client";

import { useState } from "react";
import { useCart, type CartProduct } from "./CartProvider";
import { emailLink } from "../lib/contact";

type PromotionOrderProps = {
  productName: string;
  price: number;
  promotionPercent: number;
  details?: string[];
  cartProduct?: CartProduct;
  onCartAdded?: () => void;
};

const money = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: paise % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 }).format(paise / 100);

export default function PromotionOrder({ productName, price, promotionPercent, details = [], cartProduct, onCartAdded }: PromotionOrderProps) {
  const [quantity, setQuantity] = useState(1);
  const cart = useCart();
  const basePaise = Math.round(price * 100);
  const minimumQuantity = 2;
  const qualifies = quantity >= minimumQuantity;
  const offerUnitPaise = Math.round(basePaise * (100 - promotionPercent) / 100);
  const unitPaise = qualifies ? offerUnitPaise : basePaise;
  const totalPaise = unitPaise * quantity;
  const savedPaise = (basePaise - unitPaise) * quantity;
  const message = [
    "Hello HIPNO-SPARK!",
    "I want to order:",
    `Product: ${productName}`,
    ...details,
    `Quantity: ${quantity}`,
    `Regular price: ${money(basePaise)} per candle`,
    qualifies ? `Website promotion: ${promotionPercent}% off (minimum 2 candles in order)` : "Website promotion: not applied (minimum 2 candles)",
    `Price per candle: ${money(unitPaise)}`,
    `Product total: ${money(totalPaise)}`,
    "Delivery city:",
    "Please confirm availability, delivery charges and order details.",
  ].join("\n");
  const orderUrl = emailLink(`HIPNO-SPARK | Candle order: ${productName}`, message);

  return (
    <div className="promotion-order">
      <div className="promotion-box">
        <div className="promotion-heading"><span>Buy 2+ · {promotionPercent}% off</span><strong>{money(offerUnitPaise)} each</strong></div>
        <p className="promotion-terms">Mix & match any 2+ eligible 300 ML candles in your cart. Website orders only · not combined with business pricing.</p>
        <div className="quantity-row">
          <span>Quantity</span>
          <div className="quantity-stepper">
            <button type="button" onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity === 1} aria-label={`Decrease ${productName} quantity`}>−</button>
            <output aria-label={`${productName} order quantity`}>{quantity}</output>
            <button type="button" onClick={() => setQuantity(q => Math.min(999, q + 1))} disabled={quantity === 999} aria-label={`Increase ${productName} quantity`}>+</button>
          </div>
        </div>
        <div className="order-total" aria-live="polite"><div><span>Product total</span><strong>{money(totalPaise)}</strong></div><p>{qualifies ? `Promotion applied · You save ${money(savedPaise)}` : cartProduct && cart.count >= 1 ? "Add to cart to unlock the offer with your other candle(s)." : "Add another 300 ML candle to your cart or increase the quantity to unlock the offer."}</p></div>
      </div>
      {cartProduct && <button type="button" className="button button-primary full-width" onClick={() => { onCartAdded?.(); cart.add(cartProduct, quantity); }}>Add to Cart <span aria-hidden="true">+</span></button>}
      <a href={orderUrl} className={cartProduct ? "button button-outline full-width" : "button button-primary full-width"}>Order by email <span aria-hidden="true">↗</span></a>
      <p className="delivery-note">Availability and delivery charges confirmed by email.</p>
    </div>
  );
}
