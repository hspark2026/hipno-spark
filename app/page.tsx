"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";
import PromotionOrder from "../components/PromotionOrder";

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

function ProductCard({ product }: { product: Product }) {
  const [activeImg, setActiveImg] = useState(product.images[0]);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const businessMessage = [
    "Hello HIPNO-SPARK!",
    "I am interested in a business order:",
    `${product.name} — ${product.capacityMl} ML`,
    `Business price: ₹${product.businessPrice} per candle`,
    "Please confirm business order eligibility, quantity and delivery.",
  ].join("\n");

  return (
    <article className="min-w-0 bg-[#121212] border border-[#D4AF37]/30 rounded-2xl overflow-hidden flex flex-col hover:border-[#D4AF37] transition-all duration-300 shadow-xl shadow-black/40">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
        <img
          src={activeImg}
          alt={product.name}
          className="w-full h-full object-contain"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-full">
          {discount}% OFF
        </span>
        <span className="absolute bottom-3 right-3 bg-black/80 text-[#F3E5AB] text-xs font-semibold px-3 py-1 rounded-full border border-[#D4AF37]/30">
          {product.capacityMl} ML
        </span>
      </div>

      <div className="flex gap-2 px-4 pt-4 justify-center flex-wrap">
        {product.images.map((img, idx) => (
          <button
            key={img}
            type="button"
            onClick={() => setActiveImg(img)}
            aria-label={idx === 0 ? `View ${product.name} front image` : `View ${product.name} image ${idx + 1}`}
            aria-pressed={activeImg === img}
            className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition ${
              activeImg === img
                ? "border-[#D4AF37] scale-105"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <img
              src={img}
              alt={`${product.name} view ${idx + 1}`}
              className="w-full h-full object-contain bg-black"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      <div className="p-5 text-left flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[#F3E5AB]">{product.name}</h3>
        <p className="text-xs text-[#D4AF37] uppercase tracking-wider mt-1">
          {product.subtitle}
        </p>
        <p className="mt-3 text-sm text-gray-300 leading-relaxed">
          {product.description}
        </p>

        <ul className="mt-4 space-y-2">
          {product.features.map((feature) => (
            <li key={feature} className="text-xs text-gray-300 flex gap-2">
              <span className="text-[#D4AF37]">✦</span>
              {feature}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm text-gray-400">{product.wax}{product.weight ? ` · ${product.weight}` : ""}</p>

        <div className="flex items-center gap-3 mt-3 flex-wrap">
          <span className="text-2xl font-bold text-[#F3E5AB]">
            ₹{product.price}
          </span>
          <span className="text-sm text-gray-500 line-through">
            ₹{product.mrp}
          </span>
          <span className="text-xs text-green-400 font-semibold">
            Save {discount}%
          </span>
        </div>

        <div className="mt-4 rounded-lg border border-[#D4AF37]/25 bg-black/25 px-3 py-3">
          <p className="text-xs text-[#D4AF37]">Business price</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-lg font-semibold text-[#F3E5AB]">₹{product.businessPrice}</span>
            <span className="text-xs text-gray-400 line-through">₹{product.businessMrp}</span>
            <span className="text-xs text-gray-400">Business MRP</span>
          </div>
        </div>
        <div className="mt-auto pt-4 space-y-2">
          <PromotionOrder
            productName={product.name}
            price={product.price}
            promotionPercent={product.promotionPercent}
            details={[`Size: ${product.capacityMl} ML`, ...(product.weight ? [`Weight: ${product.weight}`] : []), `Wax: ${product.wax}`]}
          />
          <a href={whatsappLink(businessMessage)} target="_blank" rel="noopener noreferrer" className="block w-full rounded-xl border border-[#D4AF37]/40 py-2.5 text-center text-sm font-semibold text-[#F3E5AB] hover:border-[#D4AF37]">
            Business enquiry
          </a>
          {product.asin && (
            <a href={`https://www.amazon.in/dp/${product.asin}`} target="_blank" rel="noopener noreferrer" className="block w-full rounded-xl border border-white/15 py-2.5 text-center text-sm text-gray-200 hover:border-[#D4AF37] hover:text-[#F3E5AB]">
              View on Amazon
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const corporateMessage =
    "Hello HIPNO-SPARK! I am interested in corporate gifting, bulk candle orders and customised branding. Please share your catalogue and quotation.";

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <Navbar />

      <section className="relative py-20 sm:py-28 px-5 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto">
          <p className="text-[#D4AF37] tracking-[0.35em] text-xs sm:text-sm uppercase mb-5">
            Luxury Home Fragrance Collection
          </p>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#F3E5AB] leading-tight">
            HIPNO-SPARK
          </h1>
          <p className="text-xl sm:text-2xl text-white mt-4 font-light">
            Ignite Your Impact
          </p>
          <p className="max-w-2xl mx-auto text-gray-400 mt-6 leading-relaxed">
            Discover handcrafted scented candles created to bring warmth,
            elegance and beautiful fragrance into your spaces.
          </p>
          <a
            href="#collection"
            className="inline-block mt-9 px-8 py-3 bg-[#D4AF37] text-black font-bold rounded-full hover:bg-[#F3E5AB] transition"
          >
            Explore Collection
          </a>
        </div>
      </section>

      <section id="collection" className="w-full max-w-7xl mx-auto px-3 sm:px-5 py-12 scroll-mt-20">
        <div className="text-center mb-12">
          <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase">
            Discover Your Signature Fragrance
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F3E5AB] mt-3">
            300 ML Candle Collection
          </h2>
          <p className="text-gray-400 text-sm mt-4">
            Retail ₹420 per candle; eligible business orders ₹399. Website promotion: buy 2 or more of the same fragrance to unlock 2%, 5% or 10% off, depending on the fragrance.
          </p>
          <a href="/amazon-catalogue#300ml" className="inline-block mt-4 text-sm text-[#E8D18A] underline underline-offset-4">Browse the Amazon catalogue</a>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-5" />
        </div>

        <div className="grid min-w-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-7">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="py-16 px-5 bg-[#111111] border-y border-[#D4AF37]/20 text-center">
        <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase">
          Corporate & Bulk Orders
        </p>
        <h2 className="text-3xl font-serif text-[#F3E5AB] mt-4">
          Make Every Gift Memorable
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mt-4">
          Enquire about corporate gifting, bulk candle orders and customised
          branding for your business.
        </p>
        <a
          href={whatsappLink(corporateMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-7 px-8 py-3 bg-[#D4AF37] text-black font-bold rounded-full hover:bg-[#F3E5AB] transition"
        >
          Corporate Enquiry on WhatsApp
        </a>
      </section>

      <Contact />

      <footer className="bg-black border-t border-[#D4AF37]/20 py-8 px-5 text-center">
        <h3 className="text-xl font-serif font-bold text-[#F3E5AB]">
          HIPNO-SPARK
        </h3>
        <p className="text-[#D4AF37] text-xs tracking-widest mt-2">
          IGNITE YOUR IMPACT
        </p>
        <p className="text-gray-500 text-xs mt-5">
          Dehradun, Uttarakhand, India
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 text-sm mt-3 inline-block hover:text-[#D4AF37]"
        >
          WhatsApp: +91 85350 35135
        </a>
        <p className="text-gray-600 text-xs mt-5">
          © {new Date().getFullYear()} HIPNO-SPARK. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
