import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomeHero } from "@/components/HomeHero";
import { HomeReadingsInvite } from "@/components/HomeReadingsInvite";
import { JsonLd } from "@/components/JsonLd";
import { TarologistManifesto } from "@/components/TarologistManifesto";
import { siteConfig } from "@/config/site";
import { absoluteUrl, getWhatsappUrl } from "@/lib/seo";

const homeTitle = `${siteConfig.brandName} | Tarot & Baralho Cigano Online`;
const homeDescription = `${siteConfig.tagline}. Tire sua Carta Diária gratuita, calcule seus Arcanos (${siteConfig.campaignYear}, Pessoal e de Casal) e agende leituras individuais de Tarot e Baralho Cigano com ${siteConfig.tarologistName}.`;

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.brandName,
    title: homeTitle,
    description: homeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
};

export default function HomePage() {
  const siteUrl = absoluteUrl("/");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.brandName,
      url: siteUrl,
      description: homeDescription,
      inLanguage: "pt-BR",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteConfig.tarologistName,
      jobTitle: "Taróloga e Cartomante",
      description: siteConfig.bio,
      url: siteUrl,
      sameAs: [siteConfig.instagramUrl],
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: siteConfig.brandName,
      description: siteConfig.bio,
      url: siteUrl,
      image: absoluteUrl("/theme/celestial-sun.png"),
      areaServed: {
        "@type": "Country",
        name: "Brasil",
      },
      sameAs: [siteConfig.instagramUrl],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        url: getWhatsappUrl(),
        availableLanguage: "Portuguese",
      },
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-celestial-field flex-1">
        <JsonLd data={jsonLd} />
        <HomeHero />
        <TarologistManifesto />
        <HomeReadingsInvite />
      </main>
      <Footer />
    </>
  );
}
