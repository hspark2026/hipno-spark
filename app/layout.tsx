import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CartProvider from "../components/CartProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL("https://hipno-spark.vercel.app"),
  alternates: { canonical: "/" },
  title: "HIPNO-SPARK | Handmade Scented Candles & Gifts in India",
  description: "Shop HIPNO-SPARK handmade scented candles in India. Explore hand-poured 300 ML candles for home decor, birthdays, anniversaries and thoughtful gifts.",
  icons: { icon: "/logo.png" },
  openGraph: { title: "HIPNO-SPARK | Handmade & Handcrafted Candles", description: "Find your signature scent. Discover the 300 ML handmade, handcrafted candle collection.", images: ["/product11/lavender-home-decor-aromatic-lavender-scented-candle-1-lfpc300ml-original-imaht9u5t74k7zhx.jpeg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
