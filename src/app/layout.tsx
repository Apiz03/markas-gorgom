import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { brandConfig } from "@/types/brand";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://markas-gorgom.vercel.app"),
  title: {
    default: `${brandConfig.name} - ${brandConfig.tagline}`,
    template: `%s | ${brandConfig.name}`,
  },
  description: brandConfig.description,
  keywords: [
    "kopi",
    "kedai kopi",
    "cafe",
    "nongkrong",
    "Situ Gintung",
    "Cireundeu",
    "Ciputat",
    "Tangerang Selatan",
    "UMKM",
    "GoFood",
    "GrabFood",
    "mahasiswa",
  ],
  authors: [{ name: brandConfig.name }],
  creator: brandConfig.name,
  publisher: brandConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://markas-gorgom.vercel.app",
    siteName: brandConfig.name,
    title: `${brandConfig.name} - ${brandConfig.tagline}`,
    description: brandConfig.description,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: brandConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandConfig.name} - ${brandConfig.tagline}`,
    description: brandConfig.description,
    images: ["/images/og-image.jpg"],
  },
  verification: {
    google: "CMTIB4P9o6PdBgNMWwanMJ5_xpdB01jp_fWxPEIYpFA",
  },
};

export const viewport: Viewport = {
  themeColor: brandConfig.colors.background,
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://markas-gorgom.vercel.app/#website",
        url: "https://markas-gorgom.vercel.app",
        name: "Markas Gorgom",
        alternateName: "Markas Gorgom - Kopi Santai, Harga Sahabat",
        description: brandConfig.description,
        inLanguage: "id-ID",
        publisher: {
          "@type": "Organization",
          "@id": "https://markas-gorgom.vercel.app/#organization",
          name: "Markas Gorgom",
          url: "https://markas-gorgom.vercel.app",
          logo: {
            "@type": "ImageObject",
            url: "https://markas-gorgom.vercel.app/images/logo/robotgorgom.jpg",
          },
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://markas-gorgom.vercel.app/#business",
        name: "Markas Gorgom",
        description: brandConfig.description,
        url: "https://markas-gorgom.vercel.app",
        telephone: "+6287781023717",
        image: "https://markas-gorgom.vercel.app/images/logo/robotgorgom.jpg",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Kali Situgintung Barat",
          addressLocality: "Cireundeu, Ciputat Timur",
          addressRegion: "Tangerang Selatan",
          postalCode: "15419",
          addressCountry: "ID",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "11:00",
            closes: "00:00",
          },
        ],
        servesCuisine: "Kopi & Cemilan",
        priceRange: "Rp",
      },
    ],
  };

  return (
    <html lang="id" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-bg-cream text-text-dark font-sans antialiased">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
