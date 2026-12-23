import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Seção autoral "Sobre a taróloga" — foge do bloco genérico de biografia.
 * Combina uma carta aberta em 1ª pessoa com a Tríade das 3 cartas da taróloga
 * (A Lua, A Estrela e O Sol) traduzindo os pilares do olhar dela.
 */
export function TarologistManifesto() {
  return (
    <section
      id="sobre"
      className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24"
    >
      {/* Parte 1: Carta aberta em 1ª pessoa */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-[0.24em] text-brand-muted uppercase">
          ✦ {siteConfig.manifesto.eyebrow} ✦
        </p>

        <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-brand-primary sm:text-5xl">
          {siteConfig.manifesto.heading}
        </h2>

        <div className="mt-7 space-y-5 text-base leading-8 text-ink-primary">
          {siteConfig.manifesto.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p className="mt-7 font-display text-2xl italic text-brand-primary">
          — {siteConfig.tarologistName}
        </p>
      </div>

      {/* Divisor fino com emblema */}
      <div
        aria-hidden="true"
        className="my-16 flex items-center justify-center gap-5"
      >
        <span className="h-px flex-1 bg-brand-muted/30" />
        <Image
          src="/theme/celestial-sun.png"
          alt=""
          width={40}
          height={41}
          className="h-9 w-9 object-contain opacity-90"
        />
        <span className="h-px flex-1 bg-brand-muted/30" />
      </div>

      {/* Parte 2: A Tríade das 3 cartas da taróloga (filosofia viva) */}
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-brand-muted uppercase">
          Três cartas do tarot que definem meu olhar
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
        {siteConfig.philosophyTriad.map((pillar) => (
          <article
            key={pillar.card}
            className="flex flex-col items-center text-center"
          >
            <Image
              src={pillar.imagePath}
              alt={`Carta temática ${pillar.card}`}
              width={360}
              height={554}
              className="h-auto w-36 object-contain sm:w-40"
            />

            <p className="mt-5 text-[11px] font-semibold tracking-[0.2em] text-brand-muted uppercase">
              {pillar.card}
            </p>

            <h3 className="mt-1.5 font-display text-2xl font-semibold text-brand-primary">
              {pillar.title}
            </h3>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-secondary">
              {pillar.description}
            </p>
          </article>
        ))}
      </div>

      {/* Cartas-portal editoriais para os rituais da plataforma */}
      <div className="mt-20">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.22em] text-brand-muted uppercase">
            ✦ Rituais da Plataforma ✦
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {/* Carta-portal I: Arcano Anual */}
          <Link
            href="/arcano-anual"
            className="group relative flex flex-col justify-between rounded-3xl border border-brand-primary/45 bg-surface-card p-8 transition-colors hover:border-brand-primary sm:p-9"
          >
            {/* Moldura interna dupla com detalhes nos 4 cantos */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[1.15rem] border border-brand-soft transition-colors group-hover:border-brand-muted/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-4 text-[10px] text-brand-muted/80"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 text-[10px] text-brand-muted/80"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 text-[10px] text-brand-muted/80"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 bottom-4 text-[10px] text-brand-muted/80"
            >
              ✦
            </span>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 border-b border-brand-soft pb-3">
                <span className="font-display text-sm font-semibold tracking-[0.18em] text-brand-primary uppercase">
                  I • Ritual Gratuito
                </span>
                <span className="rounded-full border border-brand-muted/40 bg-brand-soft/50 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-brand-primary uppercase">
                  {siteConfig.campaignYear}
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-medium text-brand-primary sm:text-4xl">
                Arcano Anual
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Calcule pela sua data de nascimento qual dos 22 Arcanos Maiores
                rege o seu ciclo e baixe o card pronto para compartilhar nos
                Stories.
              </p>
            </div>

            <div className="relative z-10 mt-7 flex items-center justify-between border-t border-brand-soft pt-4">
              <span className="text-xs font-semibold tracking-[0.14em] text-brand-primary uppercase">
                Fazer o cálculo agora
              </span>
              <span
                aria-hidden="true"
                className="text-sm text-brand-primary transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </Link>

          {/* Carta-portal II: Carta Diária */}
          <Link
            href="/carta-diaria"
            className="group relative flex flex-col justify-between rounded-3xl border border-brand-muted/45 bg-surface-card p-8 transition-colors hover:border-brand-primary/70 sm:p-9"
          >
            {/* Moldura interna dupla com detalhes nos 4 cantos */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[1.15rem] border border-brand-soft transition-colors group-hover:border-brand-muted/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-4 text-[10px] text-brand-muted/70"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 text-[10px] text-brand-muted/70"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 text-[10px] text-brand-muted/70"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 bottom-4 text-[10px] text-brand-muted/70"
            >
              ✦
            </span>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 border-b border-brand-soft pb-3">
                <span className="font-display text-sm font-semibold tracking-[0.18em] text-brand-primary uppercase">
                  II • Ritual Diário
                </span>
                <span className="rounded-full border border-brand-muted/40 bg-brand-soft/50 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-brand-primary uppercase">
                  Gratuito
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-medium text-brand-primary sm:text-4xl">
                Carta Diária
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Um pequeno ritual de presença para puxar uma carta do leque e
                levar uma reflexão simbólica para o seu dia.
              </p>
            </div>

            <div className="relative z-10 mt-7 flex items-center justify-between border-t border-brand-soft pt-4">
              <span className="text-xs font-semibold tracking-[0.14em] text-brand-primary uppercase">
                Puxar minha carta de hoje
              </span>
              <span
                aria-hidden="true"
                className="text-sm text-brand-primary transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
