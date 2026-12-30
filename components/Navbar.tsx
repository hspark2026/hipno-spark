"use client";

import { useCart } from "./CartProvider";
import { INSTAGRAM_URL } from "../lib/contact";

export default function Navbar() {
  const { count, open } = useCart();
  return (
    <header className="site-header">
      <aside className="promotion-banner" aria-label="300 ML multi-buy promotion">
        <div className="promotion-banner-inner content-width">
          <div className="promotion-banner-visual" aria-hidden="true">
            <img src="/product1/image_afa2eb50.jpg" alt="" />
            <img src="/product11/lavender-home-decor-aromatic-lavender-scented-candle-1-lfpc300ml-original-imaht9u5t74k7zhx.jpeg" alt="" />
          </div>
          <div className="promotion-banner-copy">
            <p className="promotion-banner-kicker">300 ML collection · Buy 2 or more</p>
            <p className="promotion-banner-title">2% · 5% · 10% <em>OFF</em></p>
            <p className="promotion-banner-note">Mix & match any 2+ 300 ML candles · discount varies by scent · website orders only</p>
          </div>
          <a className="promotion-banner-cta" href="/#collection">Shop the offer <span aria-hidden="true">→</span></a>
        </div>
      </aside>
      <nav className="site-nav content-width" aria-label="Main navigation">
        <a href="/" className="brand-wordmark" aria-label="HIPNO-SPARK home">HIPNO-SPARK<span>HANDMADE CANDLES</span></a>
        <div className="nav-links"><a href="/#collection">Collection</a><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow HIPNO-SPARK on Instagram">Instagram <span aria-hidden="true">↗</span></a><a href="/#about">Our story</a><a href="/#gifting">Gifting</a><a href="/amazon-catalogue">Catalogue</a><a className="mobile-contact" href="/#contact">Contact</a></div>
        <div className="nav-actions"><a className="nav-contact" href="/#contact">Contact <span aria-hidden="true">↗</span></a><button type="button" onClick={open} className="cart-trigger" aria-label={`Open cart, ${count} items`}>Cart <span>{count}</span></button></div>
      </nav>
    </header>
  );
}
