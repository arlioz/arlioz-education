import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { fr, SITE_URL } from "@/content/fr";
import "./globals.css";

// L'axe opsz resserre les grandes tailles, comme sur arlioz.be.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  display: "swap",
});
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin", "latin-ext"], display: "swap" });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: "500", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: fr.meta.title,
  description: fr.meta.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_BE",
    siteName: "Arlioz Education",
    title: fr.meta.title,
    description: fr.meta.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: fr.meta.title, description: fr.meta.description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Arlioz Education",
  url: SITE_URL,
  description: fr.meta.description,
  parentOrganization: { "@type": "Organization", name: "Arlioz", url: "https://arlioz.be" },
  areaServed: "BE",
  availableLanguage: ["fr", "en", "nl"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${instrument.variable} ${instrumentSerif.variable} ${jetbrains.variable}`}
    >
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
