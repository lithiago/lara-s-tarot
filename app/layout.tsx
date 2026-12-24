import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { InAppBrowserRedirect } from "@/components/InAppBrowserRedirect";
import { siteConfig } from "@/config/site";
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

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brandName} | Tarot & Baralho Cigano`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: `${siteConfig.tagline}. Descubra sua Carta Diária, calcule seus Arcanos (Anual, Pessoal e de Casal) e conheça as leituras de Tarot e Baralho Cigano com ${siteConfig.tarologistName}.`,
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
