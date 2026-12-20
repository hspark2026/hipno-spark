"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";

interface Product {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  features: string[];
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
    subtitle: "Royal Woody & Floral Soy Candle",
    description:
      "Rich, warm, and deeply grounding woody oudh notes paired with a handcrafted floral bloom for a royal ambiance.",
    features: [
      "100% Pure Eco-Friendly Soya Wax",
      "Smoke-Free & Clean Cotton Wick",
      "Long-Lasting Royal Oudh Aroma",
    ],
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
    subtitle: "Warm & Creamy Luxury Candle",
    description:
      "Sweet, comforting Madagascar vanilla bean aroma that fills your bedroom or living space with cozy warmth.",
    features: [
      "100% Natural Soya Wax Blend",
      "Soothing & Stress-Relieving Scent",
      "Hand-Poured Aesthetic Jar",
    ],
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
    subtitle: "Zesty Citrus & Uplifting Candle",
    description:
      "Bursting with sun-ripened sweet orange zest to instantly refresh your mood and energize your workspace.",
    features: [
      "Pure Soya Wax with Citrus Oils",
      "Uplifting & Mood-Boosting Aroma",
      "Clean, Even & Soot-Free Burn",
    ],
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
    name: "Orange (Signature 495g)",
    subtitle: "Extra-Large Citrus Edition",
    description:
      "Our heavy 495g citrus masterpiece crafted for extended burn hours with vibrant, crisp orange fragrance.",
    features: [
      "Extra-Heavy 495g Long Burn",
      "100% Hand-Poured Soya Wax",
      "Ideal for Gifting & Living Rooms",
    ],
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
    subtitle: "Ivory Flower & Mogra Bloom Candle",
    description:
      "Delicate, intoxicating night-blooming jasmine fragrance sculpted into an elegant ivory floral centerpiece.",
    features: [
      "Intricate Hand-Sculpted Flower",
      "100% Pure Soya Wax Formula",
      "Calming Traditional Floral Scent",
    ],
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
    subtitle: "Crisp Herbal & Spa Refresh Candle",
    description:
      "Freshly crushed lemongrass leaves with subtle herbal notes to bring a luxury spa vibe right into your home.",
    features: [
      "Natural Air-Purifying Aroma",
      "100% Pure Eco Soya Wax",
      "Perfect for Meditation & Spa",
    ],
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
    subtitle: "Exotic Tropical Floral Candle",
    description:
      "Sweet, exotic ylang-ylang blossoms blended to promote deep relaxation, harmony, and peaceful evenings.",
    features: [
      "Aromatherapy Relaxation Blend",
      "100% Natural Soya Wax",
      "Slow, Even & Smokeless Burn",
    ],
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
    subtitle: "Artisan Café Layered Wax Candle",
    description:
      "Looks and smells just like a chilled café cold coffee—crafted with dual-layer Soya & Gel wax for coffee lovers.",
    features: [
      "Dual-Layer Soya & Gel Wax Art",
      "Rich Roasted Coffee Bean Aroma",
      "510g Designer Glass Statement Piece",
    ],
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
    subtitle: "Crystal Cool Aquatic Gel & Soy Candle",
    description:
      "Crisp glacial breeze meets crystal-clear gel and creamy soy wax for a stunning visual glow and cool freshness.",
    features: [
      "Crystal Gel & Soya Wax Fusion",
      "Cool, Crisp & Refreshing Notes",
      "510g Luxury Home Decor Piece",
    ],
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
    subtitle: "Coastal Seashell & Ocean Pearls Candle",
    description:
      "Evokes a serene seaside escape with salty ocean mist fragrance, handcrafted seashells, and shimmering ocean pearls.",
    features: [
      "Embedded with Ocean Pearls",
      "Fresh Coastal Marine Fragrance",
      "510g Artisan Beach-Theme Jar",
    ],
    wax: "Soya Wax with Ocean Pearls",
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
    subtitle: "Calming French Lavender Soy Candle",
    description:
      "Pure, soothing lavender fields captured in hand-poured soy wax to calm the mind and improve sleep quality.",
    features: [
      "Promotes Deep Sleep & Calm",
      "100% Pure Eco-Friendly Soya Wax",
      "Clean, Long-Lasting Floral Throw",
    ],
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
    subtitle: "Velvet Red Rose Romantic Soy Candle",
    description:
      "Lush, velvety damask rose petals infused into pure soy wax—crafted for romantic evenings and special celebrations.",
    features: [
      "Rich Velvet Rose Petals Aroma",
      "100% Natural Hand-Poured Soy Wax",
      "Luxury Gift-Ready Presentation",
    ],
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
  const whatsappUrl = `https://wa.me{whatsappText}`;

  return (
    <div className="bg-[#121212] border border-[#D4AF37]/30 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#D4AF37] transition shadow-lg shadow-black/60">
      <div>
        <div className="relative bg-black h-72 w-full overflow-hidden">
          <img
            src={activeImg}
            alt={product.name}
            className="w-full h-full object-cover transition duration-300"
          />
          <span className="absolute top-3 left-3 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-full">
            {discount}% OFF
          </span>
          <span className="absolute bottom-3 right-3 bg-black/80 text-[#F3E5AB] text-xs font-semibold px-3 py-1 rounded-full border border-[#D4AF37]/30">
            {product.weight}
          </span>
        </div>

        {product.images.length > 1 && (
          <div className="flex gap-2 px-4 pt-3 justify-center">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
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

        <div className="p-5 text-left">
          <h3 className="text-xl font-bold text-[#F3E5AB]">{product.name}</h3>
          <p className="text-xs text-[#D4AF37] uppercase tracking-wider mt-0.5">
            {product.subtitle}
          </p>

          <p className="mt-3 text-xs text-gray-300 leading-relaxed">
            {product.description}
          </p>

