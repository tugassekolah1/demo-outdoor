import type { Metadata } from "next";

import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

import { CartProvider } from "@/context/CartContext";

/**
 * Tipografi situs (lihat DESIGN.md): Fraunces untuk judul, Plus Jakarta
 * Sans untuk teks. Keduanya dimuat lewat next/font/google, dan kalau font
 * gagal dimuat, tumpukan fallback di globals.css yang dipakai.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700", "900"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Landfield Outdoor Pekuncen | Sewa Alat Outdoor",
  description:
    "Rental peralatan outdoor di Pekuncen: sewa tenda, carrier, sleeping bag, dan perlengkapan mendaki lainnya.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`h-full antialiased ${fraunces.variable} ${jakarta.variable}`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
