import type { Metadata } from "next";
import { ArcanosDirectory } from "@/components/ArcanosDirectory";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { TarotExperience } from "@/components/TarotExperience";
import { siteConfig } from "@/config/site";
import { ARCANOS_ANUAIS } from "@/data/arcanos";
import { absoluteUrl, getArcanoPath } from "@/lib/seo";

const pageTitle = `Calculadora de Arcanos (${siteConfig.campaignYear}, Pessoal e de Casal)`;
const pageDescription = `Calcule gratuitamente seu Arcano Anual de ${siteConfig.campaignYear}, Arcano Pessoal e Arcano de Casal no baralho clássico Rider-Waite-Smith, baixe o card para Stories e consulte o guia completo dos 22 Arcanos Maiores.`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/arcanos",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/arcanos",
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

const ARCANOS_FAQ: readonly FaqItem[] = [
  {
    question: `Como funciona o cálculo do Arcano Anual de ${siteConfig.campaignYear}?`,
    answer: `O Arcano Anual é calculado somando o dia e o mês do seu nascimento com os dígitos do ano desejado (como ${siteConfig.campaignYear}). Quando o resultado ultrapassa 22, somam-se novamente os dígitos até chegar a um número entre 1 e 22, correspondente a um dos Arcanos Maiores do Tarot.`,
  },
  {
    question: "Qual é a diferença entre Arcano Pessoal e Arcano Anual?",
    answer:
      "O Arcano Pessoal (ou Arcano de Nascimento) é calculado com sua data completa de nascimento e representa sua essência e assinatura simbólica ao longo da vida. Já o Arcano Anual muda a cada ano e mostra os temas, aprendizados e movimentos principais daquele ciclo específico.",
  },
  {
    question: "Como é calculado o Arcano de Casal?",
    answer:
      "O Arcano de Casal soma os Arcanos Pessoais das duas pessoas (reduzindo o resultado caso passe de 22). Ele revela a energia simbólica central do vínculo, as afinidades naturais e os principais pontos de amadurecimento da parceria.",
  },
  {
    question: "Qual baralho de Tarot é utilizado nos significados?",
    answer:
      "Utilizamos a numeração e as gravuras clássicas do baralho Rider-Waite-Smith (1909), em que o Arcano VIII é A Força, o Arcano XI é A Justiça e o Arcano 22 (0) representa O Louco.",
  },
];

export default function ArcanoAnualPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: pageTitle,
      description: pageDescription,
      url: absoluteUrl("/arcanos"),
      inLanguage: "pt-BR",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: ARCANOS_ANUAIS.length,
        itemListElement: ARCANOS_ANUAIS.map((arcano, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${arcano.roman} — ${arcano.name}`,
          url: absoluteUrl(getArcanoPath(arcano)),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ARCANOS_FAQ.map((item) => ({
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
          name: "Arcanos",
          item: absoluteUrl("/arcanos"),
        },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-celestial-field flex-1">
        <JsonLd data={jsonLd} />
        <TarotExperience />
        <ArcanosDirectory />
        <FaqSection
          heading="Perguntas sobre os Arcanos"
          subtitle="Entenda rapidamente como funcionam os cálculos e o simbolismo dos 22 Arcanos Maiores."
          items={ARCANOS_FAQ}
        />
      </main>
      <Footer />
    </>
  );
}
