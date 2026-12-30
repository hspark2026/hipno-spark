"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import PromotionOrder from "../components/PromotionOrder";
import { useCart, cartItemId } from "../components/CartProvider";

const WHATSAPP_NUMBER = "918535035135";

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

interface Product {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  features: string[];
  wax: string;
  weight?: string;
  capacityMl: number;
  mrp: number;
  price: number;
  businessMrp: number;
  businessPrice: number;
  promotionPercent: number;
  asin?: string;
  images: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: "Fresh Oud",
    subtitle: "Royal Woody & Floral Soy Candle",
    description:
      "Rich, warm woody oudh notes paired with a handcrafted floral bloom for a royal ambiance.",
    features: [
      "100% Pure Eco-Friendly Soya Wax",
      "Smoke-Free & Clean Cotton Wick",
      "Long-Lasting Royal Oudh Aroma",
    ],
    wax: "100% Soya Wax",
    weight: "472g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HTQ4CZMM",
    promotionPercent: 2,
    images: [
      "/product1/image_afa2eb50.jpg",
      "/product1/713mmXHyunL._SL1254_.jpg",
      "/product1/71-svu938AL._SL1448_.jpg",
      "/product1/image_73d2b0d0.jpg",
    ],
  },
  {
    id: 2,
    name: "Vanilla",
    subtitle: "Warm & Creamy Luxury Candle",
    description:
      "Sweet, comforting Madagascar vanilla bean aroma for a cozy living space.",
    features: [
      "100% Natural Soya Wax Blend",
      "Soothing & Comforting Scent",
      "Hand-Poured Aesthetic Jar",
    ],
    wax: "100% Soya Wax",
    weight: "452g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    promotionPercent: 2,
    images: [
      "/product2/image_910b16a9.jpg",
      "/product2/image_762b8de1.jpg",
      "/product2/image_c628bac1.jpg",
      "/product2/image_60e66252.jpg",
    ],
  },
  {
    id: 3,
    name: "Orange Zest",
    subtitle: "Zesty Citrus & Uplifting Candle",
    description:
      "Bursting with sweet orange zest to refresh your mood and energize your workspace.",
    features: [
      "Pure Soya Wax with Citrus Oils",
      "Uplifting Orange Aroma",
      "Clean & Even Burn",
    ],
    wax: "100% Soya Wax",
    weight: "472g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HPG1ZW9W",
    promotionPercent: 5,
    images: [
      "/Product3/cimage_fb029c9c.jpg",
      "/Product3/image_SL1024_.jpg",
      "/Product3/cimage_aaa64426.jpg",
      "/Product3/image_8b7f712e.jpg",
    ],
  },
  {
    id: 4,
    name: "Orange (Signature 495g)",
    subtitle: "Extra-Large Citrus Edition",
    description:
      "Our heavy citrus masterpiece crafted with vibrant orange fragrance.",
    features: [
      "Extra-Heavy 495g Candle",
      "Hand-Poured Soya Wax",
      "Ideal for Gifting",
    ],
    wax: "Soya Wax and Gel Wax",
    weight: "495g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HX8CP23S",
    promotionPercent: 2,
    images: [
      "/Product4/image_7cefb797.jpg",
      "/Product4/image_80e524a7.jpg",
      "/Product4/image_1545b2c8.jpg",
    ],
  },
  {
    id: 5,
    name: "Jasmine",
    subtitle: "Ivory Flower & Mogra Bloom Candle",
    description:
      "Delicate night-blooming jasmine fragrance sculpted into an elegant ivory floral centerpiece.",
    features: [
      "Intricate Hand-Sculpted Flower",
      "Pure Soya Wax Formula",
      "Traditional Floral Scent",
    ],
    wax: "100% Soya Wax",
    weight: "362g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HTQF2NMD",
    promotionPercent: 5,
    images: [
      "/Product5/image_82d2e440.jpg",
      "/Product5/Ivory Flower Candle on Marble Coaster.png",
      "/Product5/Jasmine Glow Luxury Candle Advertisement.png",
      "/Product5/image_cac0eae0.jpg",
    ],
  },
  {
    id: 6,
    name: "Lemongrass",
    subtitle: "Crisp Herbal & Spa Refresh Candle",
    description:
      "Fresh lemongrass fragrance brings a relaxing spa atmosphere to your home.",
    features: [
      "Fresh Herbal Aroma",
      "Pure Eco Soya Wax",
      "Perfect for Meditation & Spa",
    ],
    wax: "100% Soya Wax",
    weight: "472g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HV3NLV12",
    promotionPercent: 10,
    images: [
      "/Product6/image_8cabdbbd.jpg",
      "/Product6/image_6356404a.jpg",
      "/Product6/image_8c604f92.jpg",
      "/Product6/image_2dc65687.jpg",
    ],
  },
  {
    id: 7,
    name: "Ylang Ylang",
    subtitle: "Exotic Tropical Floral Candle",
    description:
      "Sweet exotic ylang-ylang blossoms for peaceful and relaxing evenings.",
    features: [
      "Aromatherapy Inspired Blend",
      "Natural Soya Wax",
      "Slow & Even Burn",
    ],
    wax: "100% Soya Wax",
    weight: "452g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HPBF26T2",
    promotionPercent: 5,
    images: [
      "/product7/image_14aff99e.jpg",
      "/product7/image_aafedd5a.jpg",
      "/product7/image_e6fbb7d1.jpg",
      "/product7/image_b9d3da96.jpg",
    ],
  },
  {
    id: 8,
    name: "Cold Coffee",
    subtitle: "Artisan Café Layered Wax Candle",
    description:
      "A chilled café cold coffee inspired candle with dual-layer Soya and Gel wax.",
    features: [
      "Dual-Layer Soya & Gel Wax",
      "Rich Coffee Bean Aroma",
      "Designer Glass Piece",
    ],
    wax: "Soya Wax & Gel Wax",
    weight: "510g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HPFXT3P4",
    promotionPercent: 10,
    images: [
      "/product8/image_abb6c3dd.jpg",
      "/product8/image_coffee_topbottom.jpg",
      "/product8/image_d5ac9743.jpg",
      "/product8/image_f532ac78.jpg",
    ],
  },
  {
    id: 9,
    name: "Ice-Berg",
    subtitle: "Crystal Cool Aquatic Gel & Soy Candle",
    description:
      "Crisp glacial breeze meets crystal-clear gel and creamy soy wax for cool freshness.",
    features: [
      "Crystal Gel & Soya Wax Fusion",
      "Cool & Refreshing Notes",
      "Luxury Home Decor Piece",
    ],
    wax: "Soya Wax & Gel Wax",
    weight: "510g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HW6DJF6R",
    promotionPercent: 10,
    images: [
      "/product9/image_2fa4184a.jpg",
      "/product9/iceberg-home-decor-atlantic-iceberg-fragrance-candle-1-hs-original-imahtmamyqptnmyd.jpeg",
      "/product9/iceberg-home-decor-atlantic-iceberg-fragrance-candle-1-hs-original-imahtmakj2ggjvph.jpeg",
      "/product9/image_7b94fd71.jpg",
    ],
  },
  {
    id: 10,
    name: "Ocean Breeze",
    subtitle: "Coastal Seashell & Ocean Pearls Candle",
    description:
      "Evokes a serene seaside escape with ocean mist fragrance and shimmering ocean pearls.",
    features: [
      "Embedded with Ocean Pearls",
      "Fresh Coastal Marine Fragrance",
      "Artisan Beach-Theme Jar",
    ],
    wax: "Soya Wax with Ocean Pearls",
    weight: "510g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HTTCGP3M",
    promotionPercent: 5,
    images: [
      "/product10/ocean-breeze-home-decor-ocean-breeze-scented-soy-wax-candle-in-original-imahtzpvaz3ahzym.jpeg",
      "/product10/ocean-breeze-home-decor-ocean-breeze-scented-soy-wax-candle-in-original-imahtznkh9zzz6yx.jpeg",
      "/product10/image_7e43c17b.jpg",
      "/product10/image_8db21a33.jpg",
    ],
  },
  {
    id: 11,
    name: "Lavender",
    subtitle: "Calming French Lavender Soy Candle",
    description:
      "Soothing lavender fields captured in hand-poured soy wax to calm the mind and relax.",
    features: [
      "Promotes Deep Calm & Relaxation",
      "100% Pure Eco-Friendly Soya Wax",
      "Clean, Long-Lasting Floral Throw",
    ],
    wax: "100% Soya Wax",
    weight: "472g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HFJ3G4FH",
    promotionPercent: 10,
    images: [
      "/product11/lavender-home-decor-aromatic-lavender-scented-candle-1-lfpc300ml-original-imaht9u5t74k7zhx.jpeg",
      "/product11/lavender-home-decor-aromatic-lavender-scented-candle-1-lfpc300ml-original-imaht9u5ehbajghv.jpeg",
      "/product11/image_9426f158.jpg",
      "/product11/image_caf23a82.jpg",
    ],
  },
  {
    id: 12,
    name: "Rose",
    subtitle: "Velvet Red Rose Romantic Soy Candle",
    description:
      "Velvety damask rose petals infused into pure soy wax for romantic evenings and gifting.",
    features: [
      "Rich Velvet Rose Petals Aroma",
      "100% Natural Hand-Poured Soy Wax",
      "Luxury Gift-Ready Presentation",
    ],
    wax: "100% Soya Wax",
    weight: "472g",
    capacityMl: 300,
    mrp: 1150,
    price: 420,
    businessMrp: 999,
    businessPrice: 399,
    asin: "B0HFJCC4W1",
    promotionPercent: 5,
    images: [
      "/product12/rose-home-decor-rose-fragrance-premium-scented-soy-wax-candle-1-original-imaht9vtswujhgsy.jpeg",
      "/product12/rose-home-decor-rose-fragrance-premium-scented-soy-wax-candle-1-original-imaht9vtycrxhggm.jpeg",
      "/product12/image_2bc05f0a.jpg",
      "/product12/image_52c1dc3a.jpg",
    ],
  },
  {
    "id": 13,
    "name": "Atlantic Ice",
    "subtitle": "Blue Ice-Inspired Soy & Gel Candle",
    "description": "A blue ice-inspired decorative candle with a crisp, refreshing Atlantic Ice fragrance.",
    "features": [
      "Soy & Gel Wax",
      "Blue Ice-Inspired Glass Jar",
      "Decorative Home Fragrance"
    ],
    "wax": "Soya Wax & Gel Wax",
    "capacityMl": 300,
    "mrp": 1150,
    "price": 420,
    "businessMrp": 999,
    "businessPrice": 399,
    "asin": "B0HX8JJKZ6",
    promotionPercent: 2,
    "images": [
      "/product9/image_2fa4184a.jpg",
      "/product9/iceberg-home-decor-atlantic-iceberg-fragrance-candle-1-hs-original-imahtmamyqptnmyd.jpeg",
      "/product9/iceberg-home-decor-atlantic-iceberg-fragrance-candle-1-hs-original-imahtmakj2ggjvph.jpeg",
      "/product9/image_7b94fd71.jpg",
    ]
  },
  {
    "id": 14,
    "name": "Ylang Sunflower",
    "subtitle": "Sunflower-Inspired Floral Jar Candle",
    "description": "A Ylang scented glass jar candle with a sunflower-inspired wax design for home decor and gifting.",
    "features": [
      "Sunflower-Inspired Wax Design",
      "Ylang Fragrance",
      "Decorative Glass Jar"
    ],
    "wax": "Soya Wax",
    "capacityMl": 300,
    "mrp": 1150,
    "price": 420,
    "businessMrp": 999,
    "businessPrice": 399,
    "asin": "B0HG76X57Z",
    promotionPercent: 5,
    "images": [
      "/product7/image_14aff99e.jpg",
      "/product7/image_aafedd5a.jpg",
      "/product7/image_e6fbb7d1.jpg",
      "/product7/image_b9d3da96.jpg",
    ]
  },
];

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
        <p className="product-note">{product.subtitle}</p>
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
          <p className="eyebrow">{familyFor(product)} / {product.capacityMl} ML</p>
          <h2 className="display-heading detail-title">{product.name}</h2>
          <p className="detail-subtitle">{product.subtitle}</p>
          <div className="card-price detail-price"><strong>{rupees(product.price)}</strong><s>{rupees(product.mrp)}</s></div>
          <p className="detail-description">{product.description}</p>
          <dl className="detail-spec"><div><dt>Wax</dt><dd>{product.wax}</dd></div><div><dt>Capacity</dt><dd>{product.capacityMl} ML</dd></div>{product.weight && <div><dt>Weight</dt><dd>{product.weight}</dd></div>}</dl>
          <PromotionOrder productName={product.name} price={product.price} promotionPercent={product.promotionPercent} cartProduct={cartProductFor(product)} onCartAdded={() => ref.current?.close()} details={[`Size: ${product.capacityMl} ML`, ...(product.weight ? [`Weight: ${product.weight}`] : []), `Wax: ${product.wax}`]} />
          <div className="detail-business">
            <div><p className="eyebrow">Business orders</p><p><strong>{rupees(product.businessPrice)}</strong> <s>{rupees(product.businessMrp)}</s></p></div>
            <a href={whatsappLink(businessMessage)} target="_blank" rel="noopener noreferrer" className="text-link">Enquire <span aria-hidden="true">↗</span></a>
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
          <p className="eyebrow">Handcrafted home fragrance · India</p>
          <h1 className="display-heading" id="hero-title">Make the<br className="desktop-break" /> everyday <em>glow.</em></h1>
          <p>Beautifully scented, hand-poured candles made for quiet moments, thoughtful gifts and the spaces you love.</p>
          <div className="hero-actions"><a href="#collection" className="button button-primary">Shop the collection <span aria-hidden="true">→</span></a><a href="#about" className="text-link">Discover our story</a></div>
          <div className="hero-price-note">300 ML collection <span>·</span> ₹420 per candle</div>
        </div>
        <div className="hero-visual">
          <img src={lavender.images[0]} alt="HIPNO-SPARK Lavender flower candle glowing among lavender sprigs" fetchPriority="high" />
          <button className="hero-caption" onClick={() => setSelected(lavender)} type="button"><span><small>Discover the scent</small><strong>Lavender</strong></span><span aria-hidden="true">↗</span></button>
        </div>
      </section>
      <section className="brand-strip" aria-label="Our collection at a glance">
        <div>Hand-poured candles</div><div>14 signature fragrances</div><div>Thoughtful gifting</div>
      </section>
      <section className="collection-section content-width" id="collection">
        <div className="section-intro"><div><p className="eyebrow">The 300 ML collection</p><h2 className="display-heading">Find your signature scent.</h2></div><p>From blooming florals to refreshing coastal notes and comforting café aromas. Choose a fragrance that feels like you.</p></div>
        <div className="collection-toolbar">
          <div className="filter-list" aria-label="Filter fragrances">{families.map(value => <button type="button" key={value} aria-pressed={family === value} className={family === value ? "filter active" : "filter"} onClick={() => setFamily(value)}>{value}</button>)}</div>
          <label className="search-field"><span aria-hidden="true">⌕</span><input type="search" placeholder="Find a fragrance" aria-label="Search fragrances" value={search} onChange={event => setSearch(event.target.value)} /></label>
        </div>
        <div className="collection-summary"><p aria-live="polite">{shown.length} fragrance{shown.length === 1 ? "" : "s"}</p><p>Website offer · Buy 2+ of one fragrance</p></div>
        {shown.length > 0 ? <div className="product-grid">{shown.map(product => <ProductCard key={product.id} product={product} onOpen={() => setSelected(product)} />)}</div> : <div className="empty-state"><p>No fragrance matches your search.</p><button className="button button-outline" onClick={() => { setFamily("All fragrances"); setSearch(""); }} type="button">Reset filters</button></div>}
        <div className="collection-end"><a className="text-link" href="/amazon-catalogue">Browse the full Amazon catalogue <span aria-hidden="true">↗</span></a></div>
      </section>
      <section id="about" className="editorial">
        <div className="editorial-photo"><img src="/product1/image_73d2b0d0.jpg" alt="HIPNO-SPARK handcrafted candle in a warm home setting" loading="lazy" /></div>
        <div className="editorial-copy"><p className="eyebrow">An atmosphere of your own</p><h2 className="display-heading">A little ritual.<br />A lasting feeling.</h2><p>HIPNO-SPARK brings sculpted wax details, expressive fragrances and the simple beauty of candlelight together. Our collection is crafted to complement both everyday living and meaningful occasions.</p><a href="#collection" className="button button-outline">Explore fragrances <span aria-hidden="true">→</span></a></div>
      </section>
      <section className="gift-section content-width" id="gifting">
        <div><p className="eyebrow">For celebrations &amp; businesses</p><h2 className="display-heading">Gifting, made personal.</h2><p>Discover candles for weddings, celebrations, corporate gifting and customised branding. Tell us what you have in mind.</p><a href={whatsappLink(corporateMessage)} target="_blank" rel="noopener noreferrer" className="button button-primary">Enquire about gifting <span aria-hidden="true">↗</span></a></div>
        <img src="/product12/rose-home-decor-rose-fragrance-premium-scented-soy-wax-candle-1-original-imaht9vtswujhgsy.jpeg" alt="Rose candle with a warm, golden glow" loading="lazy" />
      </section>
      <footer className="site-footer" id="contact">
        <div className="footer-grid content-width">
          <div><img src="/logo.png" className="footer-logo" alt="HIPNO-SPARK original brand logo" loading="lazy" /><a href="/" className="footer-wordmark">HIPNO-SPARK</a><p className="footer-tagline">Ignite your impact.</p><p>Handcrafted candles · Dehradun, India</p></div>
          <div><h3>Explore</h3><a href="#collection">300 ML collection</a><a href="/amazon-catalogue">Amazon catalogue</a><a href="#about">Our story</a></div>
          <div><h3>Get in touch</h3><a href={whatsappLink("Hello HIPNO-SPARK! I would like to enquire about your candles.")} target="_blank" rel="noopener noreferrer">WhatsApp us ↗</a><a href={whatsappLink(corporateMessage)} target="_blank" rel="noopener noreferrer">Business &amp; gifting ↗</a><a href="tel:+918535035135">+91 85350 35135</a></div>
        </div>
        <div className="footer-bottom content-width"><span>© {new Date().getFullYear()} HIPNO-SPARK</span><span>Made for meaningful moments.</span></div>
      </footer>
      {selected && <ProductDetail key={selected.id} product={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
