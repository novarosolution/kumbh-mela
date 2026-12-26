import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";
import "./globals.css";

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nashik Kumbh Mela 2027 | Simhastha, guide, Gangajal and pandit",
    template: `%s | ${site.name}`,
  },
  description:
    "Nashik-Trimbakeshwar Simhastha Kumbh 2027: what the Kumbh is, snan calendar, your own yatra guide, Gangajal, pandit booking and Kumbh kits.",
  keywords: [
    "Nashik Kumbh 2027",
    "Simhastha Kumbh Mela",
    "Nashik Trimbakeshwar Kumbh",
    "Amrit Snan 2027",
    "snan calendar",
    "Gangajal online",
    "pandit booking Nashik",
    "Nashik Kumbh yatra guide",
    "Kumbh kit",
    "Ramtirth",
    "Kushavarta",
    "Trimbakeshwar",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: {
    canonical: site.url,
    languages: { "en-IN": site.url },
  },
  openGraph: {
    title: "Nashik Kumbh Mela 2027 | Simhastha, Amrit Snan, Gangajal and pandit",
    description:
      "Nashik-Trimbakeshwar Simhastha 2027: snan dates, yatra guide, Gangajal, pandit booking and Kumbh kits.",
    locale: site.locale,
    siteName: site.name,
    type: "website",
    url: site.url,
    images: [{ url: "/photos/ramkund.jpg", width: 1600, height: 1200, alt: "Ramkund, Nashik" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nashik Kumbh Mela 2027 | Simhastha, Amrit Snan, Gangajal and pandit",
    description: "Nashik-Trimbakeshwar Simhastha 2027: snan dates, yatra guide, Gangajal, pandit booking and Kumbh kits.",
    images: ["/photos/ramkund.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${devanagari.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                name: site.name,
                alternateName: site.nameEn,
                url: site.url,
                description: site.tagline,
                areaServed: "IN",
                email: site.email,
              },
              {
                "@type": "WebSite",
                name: site.name,
                url: site.url,
                inLanguage: "en-IN",
                description: site.tagline,
              },
            ],
          }}
        />
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
