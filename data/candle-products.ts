export interface Product {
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

export const products: Product[] = [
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
