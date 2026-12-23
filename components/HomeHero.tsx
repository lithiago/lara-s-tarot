import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Abertura da página de Início:
 * - hero.png (baralho empilhado em lavanda) compõe a atmosfera de fundo.
 * - As cartas temáticas (A Lua e O Sol) + Sol-Lua abraçam o conteúdo pelas laterais/cantos,
 *   criando uma cena viva de altar sem caixas artificiais nem sombreamento pesado.
 */
export function HomeHero() {
  return (
    <section
      id="topo"
      className="relative isolate flex min-h-[78vh] w-full items-center justify-center overflow-hidden border-b border-brand-muted/25 px-6 py-16 sm:px-8 sm:py-24"
    >
      {/* Fundo atmosférico com hero.png (baralho empilhado lavanda) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src="/theme/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        {/* Véu tonal suave para integrar hero.png à paleta e garantir leitura nítida */}
        <div className="absolute inset-0 bg-gradient-to-b from-surface-page/70 via-brand-soft/35 to-surface-page/90" />
      </div>

      {/* Carta lateral esquerda (A Lua) abraçando o espaço no desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-10 -z-10 hidden w-48 -translate-y-1/2 -rotate-12 opacity-90 lg:block xl:left-4 xl:w-56"
      >
        <div className="animate-float-slow">
          <Image
            src="/theme/moon-card.png"
            alt=""
            width={363}
            height={556}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      {/* Carta lateral direita (O Sol) abraçando o espaço no desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-10 -z-10 hidden w-48 -translate-y-1/2 rotate-12 opacity-90 lg:block xl:right-4 xl:w-56"
      >
        <div className="animate-float-delayed">
          <Image
            src="/theme/sun-card.png"
            alt=""
            width={354}
            height={556}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      {/* Conteúdo central de acolhimento */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        <Image
          src="/theme/celestial-sun.png"
          alt="Emblema Sol e Lua"
          width={86}
          height={88}
          priority
          className="h-18 w-18 object-contain sm:h-22 sm:w-22"
        />

        <p className="mt-5 text-xs font-semibold tracking-[0.26em] text-brand-primary/80 uppercase">
          ✦ {siteConfig.brandName} • {siteConfig.tarologistName} ✦
        </p>

        <h1 className="mt-4 font-display text-5xl font-medium leading-[1.06] tracking-tight text-brand-primary sm:text-6xl md:text-7xl">
          Um lugar de pausa para escutar o que as cartas revelam
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-primary/90 sm:text-lg">
          {siteConfig.tagline}. Comece pelo ritual gratuito do seu Arcano Anual
          de {siteConfig.campaignYear} ou sente-se à mesa para uma leitura
          individual.
        </p>

        {/* Caminhos principais */}
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <Link
            href="/arcano-anual"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-surface-card uppercase transition-colors hover:bg-brand-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
          >
            <span aria-hidden="true">✦</span>
            <span>Descobrir meu Arcano Anual</span>
          </Link>

          <Link
            href="/leituras"
            className="text-xs font-semibold tracking-[0.14em] text-brand-primary uppercase underline decoration-brand-primary/50 underline-offset-6 transition-colors hover:decoration-brand-primary"
          >
            Ver Leituras →
          </Link>
        </div>

        {/* Assinatura visual mobile das cartas laterais (sem poluir a leitura) */}
        <div
          aria-hidden="true"
          className="mt-12 flex items-end justify-center gap-4 lg:hidden"
        >
          <Image
            src="/theme/moon-card.png"
            alt=""
            width={363}
            height={556}
            className="h-auto w-20 -rotate-8 object-contain opacity-90"
          />
          <Image
            src="/theme/star-card.png"
            alt=""
            width={356}
            height={552}
            className="h-auto w-24 -translate-y-2 object-contain"
          />
          <Image
            src="/theme/sun-card.png"
            alt=""
            width={354}
            height={556}
            className="h-auto w-20 rotate-8 object-contain opacity-90"
          />
        </div>
      </div>
    </section>
  );
}
