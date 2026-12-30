"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import PromotionOrder from "../components/PromotionOrder";
import { useCart, cartItemId } from "../components/CartProvider";
import { CONTACT_EMAIL, INSTAGRAM_URL, emailLink } from "../lib/contact";

import { products, type Product } from "../data/candle-products";


type ScentFamily = "All fragrances" | "Floral" | "Fresh & citrus" | "Warm & gourmand";
const families: ScentFamily[] = ["All fragrances", "Floral", "Fresh & citrus", "Warm & gourmand"];

function familyFor(product: Product): Exclude<ScentFamily, "All fragrances"> {
  if ([1, 2, 8].includes(product.id)) return "Warm & gourmand";
  if ([3, 4, 6, 9, 10, 13].includes(product.id)) return "Fresh & citrus";
  return "Floral";
}

const cartProductFor = (product: Product) => ({ id: cartItemId(product.asin, product.name), name: product.name, image: product.images[0], price: product.price, promotionPercent: product.promotionPercent });

const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;

function Gallery({ product, compact = false }: { product: Product; compact?: boolean }) {
  const [active, setActive] = useState(0);
  return (
    <div className={compact ? "product-gallery compact-gallery" : "product-gallery"}>
      <div className="product-media">
        <img src={product.images[active]} alt={`${product.name} ${active === 0 ? "front view" : "view " + (active + 1)}`} loading="lazy" />
        <span className="image-count">{active + 1} / {product.images.length}</span>
      </div>
      <div className="gallery-thumbs" aria-label={`${product.name} image gallery`}>
        {product.images.map((src, index) => (
          <button key={src} type="button" aria-pressed={active === index} aria-label={`View ${product.name} ${index === 0 ? "front image" : "image " + (index + 1)}`} onClick={() => setActive(index)} className={active === index ? "gallery-thumb is-active" : "gallery-thumb"}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product, onOpen }: { product: Product; onOpen: () => void }) {
  const cart = useCart();
  return (
    <article className="product-card">
      <Gallery product={product} compact />
      <div className="product-card-content">
        <div className="product-meta"><span>{familyFor(product)}</span><span>{product.capacityMl} ML</span></div>
        <h3><button type="button" onClick={onOpen}>{product.name}</button></h3>
        <p className="product-note">Handmade · {product.subtitle}</p>
        <div className="card-price"><strong>{rupees(product.price)}</strong><s>{rupees(product.mrp)}</s></div>
        <div className="card-benefits"><p className="offer-line">Buy 2+ &amp; save {product.promotionPercent}%</p><span>Business {rupees(product.businessPrice)}</span></div>
        <div className="card-actions"><button type="button" className="button button-primary" onClick={() => cart.add(cartProductFor(product))} aria-label={`Add ${product.name} to cart`}>Add to Cart <span aria-hidden="true">+</span></button><button type="button" className="button button-outline" onClick={onOpen}>Details <span aria-hidden="true">→</span></button></div>
      </div>
    </article>
  );
}

function ProductDetail({ product, onClose }: { product: Product; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  const businessMessage = [
    "Hello HIPNO-SPARK!",
    "I am interested in a business order:",
    `${product.name} — ${product.capacityMl} ML`,
    `Business price: ₹${product.businessPrice} per candle`,
    "Please confirm business order eligibility, quantity and delivery.",
  ].join("\n");

  return (
    <dialog ref={ref} className="product-dialog" aria-label={`${product.name} product details`} onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) ref.current?.close(); }}>
      <div className="dialog-topbar"><button className="dialog-close" type="button" onClick={() => ref.current?.close()} aria-label="Close product details">×</button></div>
      <div className="detail-wrapper">
        <div className="detail-photo"><Gallery product={product} /></div>
        <div className="detail-info">
          <p className="eyebrow">Handmade · {familyFor(product)} / {product.capacityMl} ML</p>
          <h2 className="display-heading detail-title">{product.name}</h2>
          <p className="detail-subtitle">{product.subtitle}</p>
          <div className="card-price detail-price"><strong>{rupees(product.price)}</strong><s>{rupees(product.mrp)}</s></div>
          <p className="detail-description">{product.description}</p>
          <dl className="detail-spec"><div><dt>Wax</dt><dd>{product.wax}</dd></div><div><dt>Capacity</dt><dd>{product.capacityMl} ML</dd></div>{product.weight && <div><dt>Weight</dt><dd>{product.weight}</dd></div>}</dl>
          <PromotionOrder productName={product.name} price={product.price} promotionPercent={product.promotionPercent} cartProduct={cartProductFor(product)} onCartAdded={() => ref.current?.close()} details={[`Size: ${product.capacityMl} ML`, ...(product.weight ? [`Weight: ${product.weight}`] : []), `Wax: ${product.wax}`]} />
          <div className="detail-business">
            <div><p className="eyebrow">Business orders</p><p><strong>{rupees(product.businessPrice)}</strong> <s>{rupees(product.businessMrp)}</s></p></div>
            <a href={emailLink(`HIPNO-SPARK | Business order: ${product.name}`, businessMessage)} className="text-link">Enquire <span aria-hidden="true">↗</span></a>
          </div>
          {product.asin && <a href={`https://www.amazon.in/dp/${product.asin}`} target="_blank" rel="noopener noreferrer" className="button button-outline full-width">View on Amazon <span aria-hidden="true">↗</span></a>}
          <details className="care-details"><summary>Product features</summary><ul>{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul></details>
          <details className="care-details"><summary>Candle care &amp; delivery</summary><p>Burn on a stable, heat-resistant surface, away from children, pets and flammable materials. Never leave a burning candle unattended. Confirm delivery charges and availability when ordering.</p></details>
        </div>
      </div>
    </dialog>
  );
}

export default function Home() {
  const [family, setFamily] = useState<ScentFamily>("All fragrances");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const shown = products.filter(product => (family === "All fragrances" || familyFor(product) === family) && [product.name, product.subtitle, product.description].some(value => value.toLowerCase().includes(search.trim().toLowerCase())));
  const lavender = products.find(product => product.id === 11)!;
  const corporateMessage = "Hello HIPNO-SPARK! I am interested in corporate gifting, bulk candle orders and customised branding. Please share your catalogue and quotation.";

  return (
    <main className="storefront">
      <Navbar />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Handmade &amp; handcrafted candles · India</p>
          <h1 className="display-heading" id="hero-title">Make the<br className="desktop-break" /> everyday <em>glow.</em></h1>
          <p>Handmade, hand-poured scented candles crafted for quiet moments, thoughtful gifts and the spaces you love.</p>
          <div className="hero-actions"><a href="#collection" className="button button-primary">Shop the collection <span aria-hidden="true">→</span></a><a href="#about" className="text-link">Discover our story</a></div>
          <div className="hero-price-note">300 ML collection <span>·</span> ₹420 per candle</div>
        </div>
        <div className="hero-visual">
          <img src={lavender.images[0]} alt="HIPNO-SPARK Lavender flower candle glowing among lavender sprigs" fetchPriority="high" />
          <button className="hero-caption" onClick={() => setSelected(lavender)} type="button"><span><small>Discover the scent</small><strong>Lavender</strong></span><span aria-hidden="true">↗</span></button>
        </div>
      </section>
      <section className="brand-strip" aria-label="Our collection at a glance">
        <div>Handmade &amp; hand-poured</div><div>14 signature fragrances</div><div>Thoughtful gifting</div>
      </section>
      <section className="collection-section content-width" id="collection">
        <div className="section-intro"><div><p className="eyebrow">The handmade 300 ML collection</p><h2 className="display-heading">Find your signature scent.</h2></div><p>Discover our handmade candles, from blooming florals and refreshing coastal notes to comforting café aromas.</p></div>
        <div className="collection-toolbar">
          <div className="filter-list" aria-label="Filter fragrances">{families.map(value => <button type="button" key={value} aria-pressed={family === value} className={family === value ? "filter active" : "filter"} onClick={() => setFamily(value)}>{value}</button>)}</div>
          <label className="search-field"><span aria-hidden="true">⌕</span><input type="search" placeholder="Find a fragrance" aria-label="Search fragrances" value={search} onChange={event => setSearch(event.target.value)} /></label>
        </div>
        <div className="collection-summary"><p aria-live="polite">{shown.length} fragrance{shown.length === 1 ? "" : "s"}</p><p>Website offer · Mix & match any 2+ candles</p></div>
        {shown.length > 0 ? <div className="product-grid">{shown.map(product => <ProductCard key={product.id} product={product} onOpen={() => setSelected(product)} />)}</div> : <div className="empty-state"><p>No fragrance matches your search.</p><button className="button button-outline" onClick={() => { setFamily("All fragrances"); setSearch(""); }} type="button">Reset filters</button></div>}
        <div className="collection-end"><a className="text-link" href="/amazon-catalogue">Browse the full Amazon catalogue <span aria-hidden="true">↗</span></a></div>
      </section>
      <section id="about" className="editorial">
        <div className="editorial-photo"><img src="/product1/image_73d2b0d0.jpg" alt="HIPNO-SPARK handcrafted candle in a warm home setting" loading="lazy" /></div>
        <div className="editorial-copy"><p className="eyebrow">The art of handmade candle making</p><h2 className="display-heading">A little ritual.<br />A lasting feeling.</h2><p>At HIPNO-SPARK, candle making is a handicraft. Our handmade, hand-poured candles bring expressive fragrances, sculpted wax details and the simple beauty of candlelight together. Crafted in Dehradun, India, for everyday living and meaningful occasions.</p><a href="#collection" className="button button-outline">Explore fragrances <span aria-hidden="true">→</span></a></div>
      </section>
      <section className="gift-section content-width" id="gifting">
        <div><p className="eyebrow">For celebrations &amp; businesses</p><h2 className="display-heading">Gifting, made personal.</h2><p>Discover handmade candles for weddings, celebrations, corporate gifting and customised branding. Tell us what you have in mind.</p><a href={emailLink("HIPNO-SPARK | Corporate gifting enquiry", corporateMessage)} className="button button-primary">Email gifting enquiry <span aria-hidden="true">↗</span></a></div>
        <img src="/product12/rose-home-decor-rose-fragrance-premium-scented-soy-wax-candle-1-original-imaht9vtswujhgsy.jpeg" alt="Rose candle with a warm, golden glow" loading="lazy" />
      </section>
      <footer className="site-footer" id="contact">
        <div className="footer-grid content-width">
          <div><img src="/logo.png" className="footer-logo" alt="HIPNO-SPARK original brand logo" loading="lazy" /><a href="/" className="footer-wordmark">HIPNO-SPARK</a><p className="footer-tagline">Ignite your impact.</p><p>Handmade &amp; handcrafted candles · Dehradun, India</p></div>
          <div><h3>Explore</h3><a href="#collection">300 ML collection</a><a href="/amazon-catalogue">Amazon catalogue</a><a href="#about">Our story</a></div>
          <div><h3>Get in touch</h3><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @hipnospark ↗</a><a href={emailLink("HIPNO-SPARK | Candle enquiry", "Hello HIPNO-SPARK! I would like to enquire about your candles.")}>{CONTACT_EMAIL} ↗</a><a href={emailLink("HIPNO-SPARK | Corporate gifting enquiry", corporateMessage)}>Business &amp; gifting ↗</a></div>
        </div>
        <div className="footer-bottom content-width"><span>© {new Date().getFullYear()} HIPNO-SPARK</span><span>Made for meaningful moments.</span></div>
      </footer>
      {selected && <ProductDetail key={selected.id} product={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
