import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "600", "800"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | EASY DIGI",
    default: "EASY DIGI - Rumah Besar Ekosistem Produk Digital", 
  },
  description: "EASY DIGI adalah pusat ekosistem produk digital berkinerja tinggi. Infrastruktur ultra-cepat dan SEO-optimized yang dirancang untuk mengelola dan mendistribusikan seluruh produk digital Anda secara terpadu.",
  keywords: ["EASY DIGI", "Produk Digital", "Next.js", "SEO Optimized", "Digital Store", "Ecosystem"],
  openGraph: {
    title: "EASY DIGI - Pusat Ekosistem Produk Digital",
    description: "Pusat manajemen dan distribusi produk digital berkinerja tinggi dengan optimasi mesin pencari mutlak.",
    url: "https://easydigi.web.id",
    siteName: "EASY DIGI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EASY DIGI",
    description: "EASY DIGI - Infrastruktur Web Pusat Produk Digital",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org JSON-LD untuk mempermudah AI merayapi identitas situs
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "EASY DIGI",
    "url": "https://easydigi.web.id",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://easydigi.web.id/?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="id">
      <body className={`${outfit.variable} antialiased`}>
        {/* Injeksi JSON-LD ke Head untuk AI Search Engine bots */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
