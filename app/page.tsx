"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";

interface Product {
  id: number;
  name: string;
  subtitle: string;
  wax: string;
  weight: string;
  mrp: number;
  price: number;
  images: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: "Fresh Oudh",
    subtitle: "Floral Soy Candle",
    wax: "100% Soya Wax",
    weight: "472g",
    mrp: 1150,
    price: 450,
    images: [
      "/product1/71-svu938AL._SL1448_.jpg",
      "/product1/713mmXHyunL._SL1254_.jpg",
      "/product1/image_73d2b0d0.jpg",
      "/product1/image_afa2eb50.jpg",
    ],
  },
  {
    id: 2,
    name: "Vanilla",
    subtitle: "Luxury Scented Candle",
    wax: "100% Soya Wax",
    weight: "452g",
    mrp: 1150,
    price: 450,
    images: [
      "/product2/image_60e66252.jpg",
      "/product2/image_762b8de1.jpg",
      "/product2/image_910b16a9.jpg",
      "/product2/image_c628bac1.jpg",
    ],
  },
  {
    id: 3,
    name: "Orange",
    subtitle: "Citrus Scented Candle",
    wax: "100% Soya Wax",
    weight: "472g",
    mrp: 1150,
    price: 450,
    images: [
      "/Product3/51pEz7ld3NL._SL1024_.jpg",
      "/Product3/image_8b7f712e.jpg",
      "/Product3/image_aaa64425.jpg",
      "/Product3/image_fb029c9c.jpg",
    ],
  },
  {
    id: 4,
    name: "Orange (Large)",
    subtitle: "Signature Citrus Edition",
    wax: "100% Soya Wax",
    weight: "495g",
    mrp: 1150,
    price: 450,
    images: [
      "/Product4/image_1545b2c8.jpg",
      "/Product4/image_7cefb797.jpg",
      "/Product4/image_cf5bd64c.jpg",
    ],
  },
  {
    id: 5,
    name: "Jasmine",
    subtitle: "Ivory Flower Candle",
    wax: "100% Soya Wax",
    weight: "362g",
    mrp: 950,
    price: 399,
    images: [
      "/Product5/Ivory Flower Candle on Marble Coaster.png",
      "/Product5/Jasmine Glow Luxury Candle Advertisement.png",
      "/Product5/image_82d2e440.jpg",
      "/Product5/image_cac0eae0.jpg",
    ],
  },
  {
    id: 6,
    name: "Lemongrass",
    subtitle: "Refreshing Herbal Candle",
    wax: "100% Soya Wax",
    weight: "472g",
    mrp: 1150,
    price: 450,
    images: [
      "/Product6/image_2dc65687.jpg",
      "/Product6/image_6356404a.jpg",
      "/Product6/image_8c604f92.jpg",
      "/Product6/image_8cabdbbd.jpg",
    ],
  },
  {
    id: 7,
    name: "Ylang Ylang",
    subtitle: "Exotic Floral Candle",
    wax: "100% Soya Wax",
    weight: "452g",
    mrp: 1150,
    price: 450,
    images: [
      "/product7/image_14aff99e.jpg",
      "/product7/image_aafedd5a.jpg",
      "/product7/image_b9d3da96.jpg",
      "/product7/image_e6fbb7d1.jpg",
    ],
  },
  {
    id: 8,
    name: "Cold Coffee",
    subtitle: "Artisan Café Edition",
    wax: "Soya Wax & Gel Wax",
    weight: "510g",
    mrp: 1450,
    price: 550,
    images: [
      "/product8/51xGQLuMdCL._SL1200_.jpg",
      "/product8/image_abb6c3dd.jpg",
      "/product8/image_d5ac9743.jpg",
      "/product8/image_f532ac78.jpg",
    ],
  },
  {
    id: 9,
    name: "Ice Berg",
    subtitle: "Cool Aquatic Edition",
    wax: "Soya Wax & Gel Wax",
    weight: "510g",
    mrp: 1450,
    price: 550,
    images: [
      "/product9/image_2fa4184a.jpg",
      "/product9/image_7b94fd71.jpg",
    ],
  },
  {
    id: 10,
    name: "Ocean Breeze",
    subtitle: "With Ocean Pearls",
    wax: "Soya Wax & Ocean Pearls",
    weight: "510g",
    mrp: 1450,
    price: 550,
    images: [
      "/product10/image_7e43c17b.jpg",
      "/product10/image_8db21a33.jpg",
    ],
  },
  {
    id: 11,
    name: "Lavender",
    subtitle: "Calming Aroma Candle",
    wax: "100% Soya Wax",
    weight: "472g",
    mrp: 1150,
    price: 450,
    images: [
      "/product11/image_9426f158.jpg",
      "/product11/image_caf23a82.jpg",
    ],
  },
  {
    id: 12,
    name: "Rose",
    subtitle: "Romantic Floral Candle",
    wax: "100% Soya Wax",
    weight: "472g",
    mrp: 1150,
    price: 450,
    images: [
      "/product12/image_2bc05f0a.jpg",
      "/product12/image_52c1dc3a.jpg",
    ],
  },
];

function ProductCard({ product }: { product: Product }) {
  const [activeImg, setActiveImg] = useState(product.images[0]);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const whatsappText = encodeURIComponent(
    `Hi HIPNO-SPARK! I want to order:\n*Product:* ${product.name} (${product.weight})\n*Wax:* ${product.wax}\n*Price:* ₹${product.price}/-`
  );

  return (
    <div className="bg-[#121212] border border-[#D4AF37]/30 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#D4AF37] transition shadow-lg shadow-black/60">
      <div>
        {/* Main Image */}
        <div className="relative bg-black h-72 w-full overflow-hidden">
          <img
            src={activeImg}
            alt={product.name}
            className="w-full h-full object-cover transition duration-300"
          />
          <span className="absolute top-3 left-3 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-full">
            {discount}% OFF
          </span>
        </div>

        {/* Thumbnails */}
        {product.images.length > 1 && (
          <div className="flex gap-2 px-4 pt-3 justify-center">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(img)}
                className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition ${
                  activeImg === img
                    ? "border-[#D4AF37] scale-105"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Details */}
        <div className="p-5 text-left">
          <h3 className="text-xl font-bold text-[#F3E5AB]">{product.name}</h3>
          <p className="text-xs text-[#D4AF37] uppercase tracking-wider mt-0.5">
            {product.subtitle}
          </p>

          <div className="mt-3 space-y-1 text-xs text-gray-300">
            <p>
              <span className="text-gray-500">Wax:</span> {product.wax}
            </p>
            <p>
              <span className="text-gray-500">Net Weight:</span> {product.weight}
            </p>
          </div>
        </div>
      </div>

      {/* Price & Buy Button */}
      <div className="px-5 pb-5 pt-2">
        <div className="flex items-baseline gap-3 mb-4">
          <span className="text-2xl font-bold text-[#D4AF37]">₹{product.price}/-</span>
          <span className="text-sm text-gray-500 line-through">MRP ₹{product.mrp}</span>
        </div>

        <a
          href={`https://wa.me{whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center py-3 bg-gradient-to-r from-[#b8860b] via-[#f3e5ab] to-[#d4af37] text-black font-bold text-sm tracking-wider uppercase rounded-xl hover:opacity-90 transition"
        >
          Order on WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-16 px-6 bg-gradient-to-b from-[#141109] via-[#080808] to-[#080808]">
        <img
          src="/logo.png"
          alt="HIPNO-SPARK Logo"
          className="w-40 h-auto mx-auto mb-5 rounded-xl shadow-lg shadow-amber-500/10"
        />
        <h1 className="text-4xl md:text-5xl font-bold tracking-widest text-[#F3E5AB]">
          HIPNO-SPARK
        </h1>
        <p className="text-xs tracking-[0.35em] text-[#D4AF37] uppercase mt-2 font-semibold">
          IGNITE YOUR IMPACT
        </p>
        <p className="mt-4 text-lg text-gray-300 max-w-xl mx-auto">
          Luxury Handmade Soy & Gel Wax Candles crafted to create warmth, elegance and unforgettable moments.
        </p>
        <a
          href="#collection"
          className="inline-block mt-7 px-8 py-3 bg-gradient-to-r from-[#b8860b] via-[#f3e5ab] to-[#d4af37] text-black font-semibold tracking-wider rounded-full hover:opacity-90 transition"
        >
          Explore 12 Fragrances
        </a>
      </section>

      {/* Full 12-Product Catalog */}
      <section id="collection" className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-3 text-[#F3E5AB] tracking-wider">
          Exclusive Candle Collection
        </h2>
        <p className="text-center text-gray-400 text-sm mb-12">
          Tap thumbnails to preview angles • Direct WhatsApp ordering available
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-[#0d0d0d] border-y border-[#D4AF37]/15 text-center px-6">
        <h2 className="text-3xl font-semibold text-[#F3E5AB] tracking-wider">About Us</h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-300">
          HIPNO-SPARK is a luxury candle brand focused on handcrafted designs,
          100% pure soy & gel wax creations, premium fragrance oils, and aesthetic home decor experiences.
        </p>
      </section>

      {/* Contact */}
      <section className="py-20 px-6">
        <Contact />
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 border-t border-[#D4AF37]/20">
        © 2026 HIPNO-SPARK. All rights reserved. | Ignite Your Impact
      </footer>
    </main>
  );
}
