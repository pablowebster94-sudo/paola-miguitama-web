import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollToTop from "@/components/ScrollToTop";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#21483F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "asesoría de muebles Ecuador",
    "decoración de interiores Ecuador",
    "diseño de interiores Cuenca",
    "muebles a medida Ecuador",
    "Paola Miguitama",
    "decoración para ecuatorianos en Estados Unidos",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    image: `${site.url}/images/about-paola.png`,
    url: site.url,
    telephone: site.phoneDisplay,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cuenca",
      addressRegion: "Azuay",
      addressCountry: "EC",
    },
    areaServed: ["Ecuador", "Estados Unidos"],
    priceRange: "$$",
    sameAs: [site.instagram, site.facebook],
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Asesoría de salas" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Asesoría de comedores" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Asesoría de dormitorios" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Decoración de interiores" } },
    ],
  };

  return (
    <html lang="es-EC" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <WhatsAppFloat />
        <ScrollToTop />
      </body>
    </html>
  );
}
