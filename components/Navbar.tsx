"use client";

import { useCart } from "./CartProvider";

export default function Navbar() {
  const { count, open } = useCart();
  return (
    <header className="site-header">
      <div className="announcement">Buy 2 or more of the same 300 ML fragrance &amp; enjoy up to 10% off <a href="/#collection">Shop offer →</a></div>
      <nav className="site-nav content-width" aria-label="Main navigation">
        <a href="/" className="brand-wordmark" aria-label="HIPNO-SPARK home">HIPNO-SPARK<span>HANDCRAFTED CANDLES</span></a>
        <div className="nav-links"><a href="/#collection">Collection</a><a href="/#about">Our story</a><a href="/#gifting">Gifting</a><a href="/amazon-catalogue">Catalogue</a><a className="mobile-contact" href="/#contact">Contact</a></div>
        <div className="nav-actions"><a className="nav-contact" href="/#contact">Contact <span aria-hidden="true">↗</span></a><button type="button" onClick={open} className="cart-trigger" aria-label={`Open cart, ${count} items`}>Cart <span>{count}</span></button></div>
      </nav>
    </header>
  );
}
