import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { RwsCardFrame } from "@/components/RwsCardFrame";
import { siteConfig } from "@/config/site";
import { ARCANOS_ANUAIS } from "@/data/arcanos";
import { getCoupleArcanoContent } from "@/data/arcano-casal";
import { getPersonalArcanoContent } from "@/data/arcano-pessoal";
import { getDailyMessageByArcanoId } from "@/data/carta-diaria";
import {
  absoluteUrl,
  getAdjacentArcanos,
  getArcanoBySlug,
  getArcanoPath,
  getArcanoSlug,
  getWhatsappUrl,
} from "@/lib/seo";

type ArcanoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ARCANOS_ANUAIS.map((arcano) => ({
    slug: getArcanoSlug(arcano),
  }));
}

export async function generateMetadata({
  params,
}: ArcanoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const arcano = getArcanoBySlug(slug);

  if (!arcano) {
    return {
      title: "Arcano não encontrado",
    };
  }

  const path = getArcanoPath(arcano);
  const title = `${arcano.name} (Arcano ${arcano.roman}) no Tarot: Significado Completo`;
  const description = `Descubra o significado da carta ${arcano.name} (${arcano.roman}) no Tarot Rider-Waite-Smith: Arcano Anual ${siteConfig.campaignYear}, Arcano Pessoal, Arcano de Casal e Carta Diária. ${arcano.storySummary}`;

  return {
    title,
    description,
    keywords: [
      `${arcano.name.toLowerCase()} tarot`,
      `significado ${arcano.name.toLowerCase()}`,
      `${arcano.name.toLowerCase()} arcano anual`,
      `${arcano.name.toLowerCase()} arcano pessoal`,
      `${arcano.name.toLowerCase()} arcano de casal`,
      `${arcano.name.toLowerCase()} carta do dia`,
      ...arcano.keywords.map((keyword) => keyword.toLowerCase()),
      "arcanos maiores",
      "tarot rider waite smith",
    ],
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: path,
      siteName: siteConfig.brandName,
      title: `${title} | ${siteConfig.brandName}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.brandName}`,
      description,
    },
  };
}

export default async function ArcanoDetailPage({ params }: ArcanoPageProps) {
  const { slug } = await params;
  const arcano = getArcanoBySlug(slug);

  if (!arcano) {
    notFound();
  }

  const personal = getPersonalArcanoContent(arcano.id);
  const couple = getCoupleArcanoContent(arcano.id);
  const daily = getDailyMessageByArcanoId(arcano.id);
  const { previous, next } = getAdjacentArcanos(arcano.id);

  const pageUrl = absoluteUrl(getArcanoPath(arcano));
  const whatsappHref = getWhatsappUrl(
    `Olá, ${siteConfig.tarologistName}! Vi a página do Arcano ${arcano.roman} (${arcano.name}) no site ${siteConfig.brandName} e gostaria de saber mais sobre uma leitura individual.`
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${arcano.name} (Arcano ${arcano.roman}) no Tarot: Significado Completo`,
      description: arcano.storySummary,
      image: [absoluteUrl(arcano.imagePath)],
      inLanguage: "pt-BR",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      author: {
        "@type": "Person",
        name: siteConfig.tarologistName,
        url: siteConfig.instagramUrl,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.brandName,
        url: absoluteUrl("/"),
      },
      keywords: [
        arcano.name,
        `Arcano ${arcano.roman}`,
        "Tarot Rider-Waite-Smith",
        ...arcano.keywords,
      ].join(", "),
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
        {
          "@type": "ListItem",
          position: 3,
          name: `${arcano.roman} — ${arcano.name}`,
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-celestial-field flex-1">
        <JsonLd data={jsonLd} />

        <article className="mx-auto max-w-5xl px-6 pt-10 pb-20 sm:px-8 sm:pt-14">
          {/* Breadcrumb editorial */}
          <nav
            aria-label="Navegação estrutural"
            className="mb-10 flex flex-wrap items-center gap-2 text-xs tracking-[0.12em] text-ink-secondary uppercase"
          >
            <Link
              href="/"
              className="transition-colors hover:text-brand-primary"
            >
              Início
            </Link>
            <span aria-hidden="true" className="text-brand-muted">
              /
            </span>
            <Link
              href="/arcanos"
              className="transition-colors hover:text-brand-primary"
            >
              Arcanos
            </Link>
            <span aria-hidden="true" className="text-brand-muted">
              /
            </span>
            <span className="font-medium text-brand-primary">
              {arcano.roman} — {arcano.name}
            </span>
          </nav>

          {/* Abertura com a carta clássica */}
          <header className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,300px)_1fr] md:gap-14">
            <RwsCardFrame arcano={arcano} priority />

            <div className="flex flex-col space-y-5 text-center md:text-left">
              <p className="text-xs font-medium tracking-[0.24em] text-brand-muted uppercase">
                ✦ Arcano Maior {arcano.roman} • Rider-Waite-Smith ✦
              </p>

              <h1 className="font-display text-5xl font-medium leading-[1.04] tracking-tight text-brand-primary sm:text-6xl">
                {arcano.name} no Tarot
              </h1>

              <p className="font-display text-xl italic text-brand-muted">
                {arcano.keywords.join("  ✦  ")}
              </p>

              <p className="text-base leading-8 text-ink-primary">
                {arcano.storySummary} Conheça abaixo como a energia de{" "}
                <strong className="font-semibold text-brand-primary">
                  {arcano.name}
                </strong>{" "}
                se manifesta como Arcano Anual ({siteConfig.campaignYear}),
                Arcano Pessoal, Arcano de Casal e Carta Diária.
              </p>

              <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:flex-wrap md:justify-start">
                <Link
                  href="/arcanos"
                  className="inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-xs font-semibold tracking-[0.16em] text-surface-card uppercase transition-opacity hover:opacity-90"
                >
                  Calcular meus Arcanos
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-brand-primary/45 bg-surface-card/75 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-brand-primary uppercase transition-colors hover:border-brand-primary hover:bg-surface-card"
                >
                  Agendar leitura individual
                </a>
              </div>
            </div>
          </header>

          {/* Camadas de significado */}
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Arcano Anual */}
            <section className="rounded-2xl border border-brand-muted/30 bg-surface-card/75 p-7 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-muted uppercase">
                Ciclo do Ano • {siteConfig.campaignYear}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-brand-primary">
                {arcano.name} como Arcano Anual
              </h2>
              <p className="mt-4 text-sm leading-7 text-ink-primary sm:text-base sm:leading-8">
                {arcano.description}
              </p>
              <blockquote className="mt-5 border-l-2 border-brand-primary/50 pl-4">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-brand-muted uppercase">
                  Palavra para o ano
                </p>
                <p className="mt-1 font-display text-lg leading-relaxed italic text-ink-primary">
                  “{arcano.advice}”
                </p>
              </blockquote>
            </section>

            {/* Arcano Pessoal */}
            <section className="rounded-2xl border border-brand-muted/30 bg-surface-card/75 p-7 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-muted uppercase">
                Essência de Nascimento
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-brand-primary">
                {arcano.name} como Arcano Pessoal
              </h2>
              <p className="mt-4 text-sm leading-7 text-ink-primary sm:text-base sm:leading-8">
                {personal.description}
              </p>
              <blockquote className="mt-5 border-l-2 border-brand-primary/50 pl-4">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-brand-muted uppercase">
                  Chave da essência
                </p>
                <p className="mt-1 font-display text-lg leading-relaxed italic text-ink-primary">
                  “{personal.advice}”
                </p>
              </blockquote>
            </section>

            {/* Arcano de Casal */}
            <section className="rounded-2xl border border-brand-muted/30 bg-surface-card/75 p-7 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-muted uppercase">
                Sinastria &amp; Vínculos
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-brand-primary">
                {arcano.name} como Arcano de Casal
              </h2>
              <p className="mt-4 text-sm leading-7 text-ink-primary sm:text-base sm:leading-8">
                {couple.description}
              </p>
              <blockquote className="mt-5 border-l-2 border-brand-primary/50 pl-4">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-brand-muted uppercase">
                  Palavra para o casal
                </p>
                <p className="mt-1 font-display text-lg leading-relaxed italic text-ink-primary">
                  “{couple.advice}”
                </p>
              </blockquote>
            </section>

            {/* Carta Diária */}
            <section className="flex flex-col justify-between rounded-2xl border border-brand-muted/30 bg-surface-card/75 p-7 sm:p-8">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-muted uppercase">
                  Energia do Cotidiano
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-brand-primary">
                  {arcano.name} na Carta Diária
                </h2>
                <p className="mt-2 font-display text-lg italic text-brand-muted">
                  Tema do dia: {daily.dailyTheme}
                </p>
                <p className="mt-4 text-sm leading-7 text-ink-primary sm:text-base sm:leading-8">
                  {daily.dailyMessage}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-muted/20">
                <Link
                  href="/carta-diaria"
                  className="text-xs font-semibold tracking-[0.16em] text-brand-primary uppercase underline decoration-brand-muted/70 underline-offset-4 transition-colors hover:decoration-brand-primary"
                >
                  Tirar sua Carta Diária gratuita →
                </Link>
              </div>
            </section>
          </div>

          {/* Convite para aprofundamento individual */}
          <section className="mt-14 rounded-2xl border border-brand-primary/25 bg-surface-veil/75 px-7 py-9 text-center sm:px-10">
            <p className="text-xs font-medium tracking-[0.22em] text-brand-muted uppercase">
              ✦ Leitura Individual Online ✦
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-brand-primary sm:text-4xl">
              Quer aprofundar {arcano.name} no seu momento atual?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-ink-secondary sm:text-base">
              O significado geral do Arcano abre o caminho, mas uma tiragem
              individual de Tarot ou Baralho Cigano com{" "}
              {siteConfig.tarologistName} traduz exatamente como essa energia
              dialoga com suas escolhas, relacionamentos e projetos.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/leituras"
                className="inline-flex items-center justify-center rounded-full bg-brand-primary px-7 py-3 text-xs font-semibold tracking-[0.16em] text-surface-card uppercase transition-opacity hover:opacity-90"
              >
                Conhecer todas as leituras
              </Link>
              <Link
                href="/arcanos#guia-arcanos"
                className="text-xs font-semibold tracking-[0.14em] text-brand-primary uppercase underline decoration-brand-muted/70 underline-offset-4 transition-colors hover:decoration-brand-primary"
              >
                Ver todos os 22 Arcanos Maiores
              </Link>
            </div>
          </section>

          {/* Navegação anterior / próximo Arcano */}
          <nav
            aria-label="Navegar entre os Arcanos Maiores"
            className="mt-12 grid grid-cols-1 gap-4 border-t border-brand-muted/30 pt-8 sm:grid-cols-2"
          >
            <Link
              href={getArcanoPath(previous)}
              className="group rounded-xl border border-brand-muted/30 bg-surface-card/65 p-5 transition-colors hover:border-brand-primary/60 hover:bg-surface-card"
            >
              <span className="text-[11px] font-medium tracking-[0.2em] text-brand-muted uppercase">
                ← Arcano anterior
              </span>
              <p className="mt-1 font-display text-2xl font-medium text-brand-primary group-hover:underline">
                {previous.roman} — {previous.name}
              </p>
            </Link>

            <Link
              href={getArcanoPath(next)}
              className="group rounded-xl border border-brand-muted/30 bg-surface-card/65 p-5 text-left transition-colors hover:border-brand-primary/60 hover:bg-surface-card sm:text-right"
            >
              <span className="text-[11px] font-medium tracking-[0.2em] text-brand-muted uppercase">
                Próximo Arcano →
              </span>
              <p className="mt-1 font-display text-2xl font-medium text-brand-primary group-hover:underline">
                {next.roman} — {next.name}
              </p>
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
