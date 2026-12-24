import type { Metadata } from "next";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { siteConfig } from "@/config/site";
import { ORACLE_LABELS, TAROT_SERVICES } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

const pageTitle = "Leituras Online de Tarot & Baralho Cigano";
const pageDescription = `Conheça as leituras individuais online de Tarot e Baralho Cigano com ${siteConfig.tarologistName}: amor, carreira, ciclos e decisões, com envio de áudio e fotos pelo WhatsApp.`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/leituras",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/leituras",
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

const LEITURAS_FAQ: readonly FaqItem[] = [
  {
    question: "Como funciona a leitura online de Tarot e Baralho Cigano?",
    answer: `As leituras com ${siteConfig.tarologistName} são 100% online para todo o Brasil. Você escolhe a tiragem desejada, conversa diretamente pelo WhatsApp para combinar os detalhes e recebe fotos das cartas abertas junto com áudios explicativos detalhados para ouvir no seu tempo.`,
  },
  {
    question: "Qual a diferença entre Tarot e Baralho Cigano na consulta?",
    answer:
      "O Tarot oferece um olhar simbólico profundo sobre emoções, processos internos, ciclos e escolhas. O Baralho Cigano traz respostas mais diretas, práticas e cotidianas. Em muitas tiragens, ambos podem ser usados conforme a sua pergunta.",
  },
  {
    question: "Preciso estar online ao vivo na hora da tiragem?",
    answer:
      "Não é obrigatório. A maioria das leituras é entregue em formato de áudio e fotos pelo WhatsApp, permitindo que você escute com calma e revisite a mensagem sempre que precisar.",
  },
  {
    question: "Como faço para saber valores e agendar minha leitura?",
    answer:
      "Basta clicar no botão de WhatsApp na leitura que mais faz sentido para o seu momento. A mensagem já vai preenchida com o nome da tiragem para facilitar o atendimento.",
  },
];

export default function LeiturasPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Leituras de Tarot e Baralho Cigano — ${siteConfig.brandName}`,
      description: pageDescription,
      url: absoluteUrl("/leituras"),
      provider: {
        "@type": "Person",
        name: siteConfig.tarologistName,
        url: siteConfig.instagramUrl,
      },
      areaServed: {
        "@type": "Country",
        name: "Brasil",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Catálogo de Leituras",
        itemListElement: TAROT_SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            serviceType: ORACLE_LABELS[service.oracle],
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LEITURAS_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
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
          name: "Leituras",
          item: absoluteUrl("/leituras"),
        },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-celestial-field flex-1">
        <JsonLd data={jsonLd} />
        <ServiceShowcase />
        <FaqSection
          heading="Como funcionam as leituras"
          subtitle="Tire suas principais dúvidas antes de combinar sua tiragem pelo WhatsApp."
          items={LEITURAS_FAQ}
        />
      </main>
      <Footer />
    </>
  );
}
