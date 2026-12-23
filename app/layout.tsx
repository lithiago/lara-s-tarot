import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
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
  title: `Arcano Anual ${siteConfig.campaignYear} | ${siteConfig.brandName}`,
  description: `Descubra gratuitamente seu Arcano Anual de ${siteConfig.campaignYear} no baralho clássico Rider-Waite-Smith e conheça as leituras de ${siteConfig.tarologistName}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface-page text-ink-primary font-sans selection:bg-brand-soft selection:text-brand-primary">
        {children}
      </body>
    </html>
  );
}
