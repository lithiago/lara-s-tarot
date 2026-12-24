import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { InAppBrowserRedirect } from "@/components/InAppBrowserRedirect";
import { siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();
const defaultTitle = `${siteConfig.brandName} | Tarot & Baralho Cigano`;
const defaultDescription = `${siteConfig.tagline}. Descubra sua Carta Diária, calcule seus Arcanos (Anual, Pessoal e de Casal) e conheça as leituras de Tarot e Baralho Cigano com ${siteConfig.tarologistName}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: defaultDescription,
  applicationName: siteConfig.brandName,
  authors: [{ name: siteConfig.tarologistName, url: siteConfig.instagramUrl }],
  creator: siteConfig.tarologistName,
  publisher: siteConfig.brandName,
  keywords: [
    "tarot online",
    "baralho cigano online",
    "arcano anual",
    `arcano anual ${siteConfig.campaignYear}`,
    "arcano pessoal",
    "arcano de casal",
    "carta do dia tarot",
    "leitura de tarot online",
    "arcanos maiores",
    "tarot rider waite smith",
    siteConfig.brandName,
    siteConfig.tarologistName,
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.brandName,
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: process.env.NEXT_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface-page text-ink-primary font-sans selection:bg-brand-soft selection:text-brand-primary">
        {children}
        <InAppBrowserRedirect />
        <Analytics />
      </body>
    </html>
  );
}
