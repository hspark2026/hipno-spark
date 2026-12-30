"use client";

import { useState } from "react";

type PromotionOrderProps = {
  productName: string;
  price: number;
  promotionPercent: number;
  details?: string[];
};

const money = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: paise % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 }).format(paise / 100);

export default function PromotionOrder({ productName, price, promotionPercent, details = [] }: PromotionOrderProps) {
  const [quantity, setQuantity] = useState(1);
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
    qualifies ? `Website promotion: ${promotionPercent}% off (minimum 2 of this fragrance)` : "Website promotion: not applied (minimum 2 candles)",
    `Price per candle: ${money(unitPaise)}`,
    `Product total: ${money(totalPaise)}`,
    "Delivery city:",
    "Please confirm availability, delivery charges and order details.",
  ].join("\n");
  const orderUrl = `https://wa.me/918535035135?text=${encodeURIComponent(message)}`;

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-3 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#D4AF37] px-2.5 py-1 text-xs font-bold text-black">BUY 2+ · {promotionPercent}% OFF</span>
          <span className="font-semibold text-[#F3E5AB]">{money(offerUnitPaise)} each</span>
        </div>
        <p className="mt-2 text-xs text-neutral-300">Same fragrance · website orders only · not combined with business pricing.</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-sm text-neutral-200">Quantity</span>
          <div className="flex items-center overflow-hidden rounded-lg border border-white/20">
            <button type="button" onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity === 1} aria-label={`Decrease ${productName} quantity`} className="h-10 w-10 text-lg text-white hover:bg-white/10 disabled:opacity-35">−</button>
            <output aria-label={`${productName} order quantity`} className="min-w-10 px-2 text-center font-bold tabular-nums text-white">{quantity}</output>
            <button type="button" onClick={() => setQuantity(q => Math.min(999, q + 1))} disabled={quantity === 999} aria-label={`Increase ${productName} quantity`} className="h-10 w-10 text-lg text-white hover:bg-white/10 disabled:opacity-35">+</button>
          </div>
        </div>
        <div className="mt-3 border-t border-white/10 pt-3" aria-live="polite">
          <div className="flex items-center justify-between gap-2">
            <span className="text-neutral-300">Product total</span>
            <span className="text-xl font-bold text-[#F3E5AB]">{money(totalPaise)}</span>
          </div>
          <p className="mt-1 text-xs text-neutral-300">{qualifies ? `Promotion applied · You save ${money(savedPaise)}` : "Add one more candle to unlock the offer."}</p>
          <p className="mt-1 text-xs text-neutral-400">Delivery charges confirmed on WhatsApp.</p>
        </div>
      </div>
      <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="block w-full rounded-xl bg-[#D4AF37] py-3 text-center font-bold text-black transition hover:bg-[#F3E5AB]">Order on WhatsApp</a>
    </div>
  );
}
