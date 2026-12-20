import Navbar from "../components/Navbar";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-b from-[#141109] via-[#080808] to-[#080808]">
        <img 
          src="/logo.png" 
          alt="HIPNO-SPARK Logo" 
          className="w-44 h-auto mx-auto mb-6 rounded-xl shadow-lg shadow-amber-500/10"
        />
        <h1 className="text-4xl md:text-5xl font-bold tracking-widest text-[#F3E5AB]">
          HIPNO-SPARK
        </h1>
        <p className="text-xs tracking-[0.35em] text-[#D4AF37] uppercase mt-2 font-semibold">
          IGNITE YOUR IMPACT
        </p>
        <p className="mt-5 text-lg text-gray-300 max-w-xl mx-auto">
          Luxury Handmade Candles crafted to create warmth, elegance and unforgettable moments.
        </p>
        <a 
          href="#collection" 
          className="inline-block mt-8 px-8 py-3 bg-gradient-to-r from-[#b8860b] via-[#f3e5ab] to-[#d4af37] text-black font-semibold tracking-wider rounded-full hover:opacity-90 transition"
        >
          Shop Collection
        </a>
      </section>

      {/* Featured Products */}
      <section id="collection" className="py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-12 text-[#F3E5AB] tracking-wider">
          Featured Collection
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Product 1 */}
          <div className="bg-[#121212] border border-[#D4AF37]/30 rounded-2xl p-8 text-center hover:border-[#D4AF37] transition">
            <h3 className="text-xl font-bold text-[#D4AF37]">🕯 Vanilla Dream</h3>
            <p className="text-gray-300 mt-2 text-lg">₹699</p>
            <a 
              href="https://wa.me(₹699)"
              target="_blank"
              className="inline-block mt-5 px-6 py-2 bg-[#D4AF37] text-black font-semibold rounded-full hover:bg-[#F3E5AB] transition"
            >
              Buy Now
            </a>
          </div>

          {/* Product 2 */}
          <div className="bg-[#121212] border border-[#D4AF37]/30 rounded-2xl p-8 text-center hover:border-[#D4AF37] transition">
            <h3 className="text-xl font-bold text-[#D4AF37]">🌹 Rose Luxury</h3>
            <p className="text-gray-300 mt-2 text-lg">₹799</p>
            <a 
              href="https://wa.me(₹799)"
              target="_blank"
              className="inline-block mt-5 px-6 py-2 bg-[#D4AF37] text-black font-semibold rounded-full hover:bg-[#F3E5AB] transition"
            >
              Buy Now
            </a>
          </div>

          {/* Product 3 */}
          <div className="bg-[#121212] border border-[#D4AF37]/30 rounded-2xl p-8 text-center hover:border-[#D4AF37] transition">
            <h3 className="text-xl font-bold text-[#D4AF37]">🌊 Ocean Breeze</h3>
            <p className="text-gray-300 mt-2 text-lg">₹899</p>
            <a 
              href="https://wa.me(₹899)"
              target="_blank"
              className="inline-block mt-5 px-6 py-2 bg-[#D4AF37] text-black font-semibold rounded-full hover:bg-[#F3E5AB] transition"
            >
              Buy Now
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-[#0d0d0d] border-y border-[#D4AF37]/15 text-center px-6">
        <h2 className="text-3xl font-semibold text-[#F3E5AB] tracking-wider">About Us</h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-300">
          HIPNO-SPARK is a luxury candle brand focused on handcrafted designs,
          premium fragrance oils, and aesthetic home decor experiences.
        </p>
      </section>

      {/* Contact */}
      <section className="py-20 px-6">
        <Contact />
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 border-t border-[#D4AF37]/20">
        © 2026 HIPNO-SPARK. All rights reserved.
      </footer>
    </main>
  );
}
