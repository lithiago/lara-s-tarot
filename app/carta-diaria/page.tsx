import type { Metadata } from "next";
import { DailyCardExperience } from "@/components/DailyCardExperience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

const pageTitle = "Carta Diária de Tarot Grátis";
const pageDescription = `Escolha intuitivamente uma carta do leque e receba gratuitamente a mensagem simbólica do seu dia no Tarot Rider-Waite-Smith em ${siteConfig.brandName}.`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/carta-diaria",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/carta-diaria",
    siteName: siteConfig.brandName,
    title: `${pageTitle} | ${siteConfig.brandName}`,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${siteConfig.brandName}`,
    description: pageDescription,
  },
};

export default function CartaDiariaPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: pageTitle,
      description: pageDescription,
      url: absoluteUrl("/carta-diaria"),
      inLanguage: "pt-BR",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Carta Diária",
          item: absoluteUrl("/carta-diaria"),
        },
      ],
    },
  ];

  return (
    <>
      <Header />
      <JsonLd data={jsonLd} />
      <DailyCardExperience />
      <Footer />
    </>
  );
}
