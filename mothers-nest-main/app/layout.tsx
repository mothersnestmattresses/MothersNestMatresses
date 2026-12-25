import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import Script from "next/script";
import { Header, Footer, WhatsAppFloat } from "@/components/site-shell";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
});
const sans = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Mattresses & Custom Sofas in Karimnagar | Mothers Nest",
    template: "%s | Mothers Nest Mattresses",
  },
  description:
    "Explore mattresses, custom sofas and home furniture at Mothers Nest in Karimnagar. Visit our Kithirampur showroom or call +91 77992 19666.",
  metadataBase: new URL("https://mothersnestmattresses.com"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Mattresses & Custom Sofas in Karimnagar | Mothers Nest",
    description: "Explore mattresses, custom sofas and home furniture at our Karimnagar showroom.",
    type: "website",
    url: "https://mothersnestmattresses.com/",
    siteName: "Mothers Nest Mattresses",
    locale: "en_IN",
    images: ["/images/bedroom-hero.png"],
  },
  twitter: { card: "summary_large_image", title: "Mattresses & Custom Sofas in Karimnagar | Mothers Nest", description: "Explore mattresses, custom sofas and home furniture at our Karimnagar showroom.", images: ["/images/bedroom-hero.png"] },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};
export const viewport: Viewport = {
  themeColor: "#102344",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} bg-background`}
    >
      <body className="font-sans">
        <LocalBusinessSchema />
        {process.env.NEXT_PUBLIC_GA4_ID && <GoogleAnalytics id={process.env.NEXT_PUBLIC_GA4_ID} />}
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: "Mothers Nest Mattresses",
    url: "https://mothersnestmattresses.com/",
    telephone: "+91 77992 19666",
    email: "info@mothersnest.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "8-6-298, Kithirampur",
      addressLocality: "Karimnagar",
      addressRegion: "Telangana",
      postalCode: "505001",
      addressCountry: "IN",
    },
    hasMap: "https://maps.app.goo.gl/811VipDsaMKiSqP3A",
    areaServed: { "@type": "City", name: "Karimnagar" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function GoogleAnalytics({ id }: { id: string }) {
  return <>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
    <Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${id}');`}</Script>
  </>;
}
