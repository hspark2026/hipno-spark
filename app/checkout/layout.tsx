import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "HIPNO-SPARK | Checkout", robots: { index: false, follow: false }, referrer: "no-referrer" };
export default function CheckoutLayout({ children }: { children: ReactNode }) { return children; }
