import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { site } from "@/content/site";
import "./globals.css";

// Variable font: one file covers the 400/500/600 weights the design uses.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Taskkeeper | Outsourced Sales & Support for UK Businesses",
    template: "%s | Taskkeeper",
  },
  description:
    "Lead generation, appointment setting, customer support and virtual assistants for UK businesses. Working UK hours, at a fraction of the cost of hiring.",
  // Pages set only title, description and alternates.canonical; og/twitter title, description
  // and url follow from those, and the image comes from app/opengraph-image.tsx.
  openGraph: { siteName: site.name, locale: "en_GB", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script below adds the "js" class before React hydrates.
    <html lang="en-GB" className={`${geist.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Hides [data-rv] elements until revealed, only when JavaScript runs. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        {/* Phone, address and social profiles are added here once they exist (no placeholders). */}
        <JsonLd
          data={{
            "@type": "Organization",
            "@id": `${site.url}/#organization`,
            name: site.name,
            url: site.url,
            logo: `${site.url}/logo.svg`,
            slogan: site.tagline,
            description: site.summary,
            email: site.email,
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              email: site.email,
              areaServed: "GB",
              availableLanguage: "English",
            },
          }}
        />
      </body>
    </html>
  );
}
