import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Convite editorial no rodapé da página de Início direcionando para
 * a página dedicada de Leituras (/leituras), mantendo o Início leve e poético.
 */
export function HomeReadingsInvite() {
  return (
    <section className="border-t border-brand-muted/30 bg-brand-soft/45 py-20 sm:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 text-center sm:px-8">
        <Image
          src="/theme/spread-cards.png"
          alt="Cartas abertas em leque sobre a mesa"
          width={280}
          height={199}
          className="h-auto w-52 object-contain sm:w-64"
        />

        <p className="mt-5 text-xs font-medium tracking-[0.24em] text-brand-muted uppercase">
          ✦ Tarot & Baralho Cigano ✦
        </p>

        <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-brand-primary sm:text-5xl">
          Quando quiser abrir a mesa com calma
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-ink-secondary sm:text-base">
          {siteConfig.bio}
        </p>

        <div className="mt-8">
          <Link
            href="/leituras"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-surface-card uppercase transition-colors hover:bg-brand-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
          >
            <span>Conhecer todas as leituras</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
