import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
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
    default: "Mothers Nest Mattresses | The Art of Comfort",
    template: "%s | Mothers Nest Mattresses",
  },
  description:
    "Discover thoughtfully chosen mattresses, custom sofas and furniture at Mothers Nest Mattresses in Karimnagar.",
  openGraph: {
    title: "Mothers Nest Mattresses | The Art of Comfort",
    description: "Comfort that feels like home, in Karimnagar.",
    type: "website",
    images: ["/images/bedroom-hero.png"],
  },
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
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
