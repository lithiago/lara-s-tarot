import Link from "next/link";
import { ARCANOS_ANUAIS } from "@/data/arcanos";
import { getArcanoPath } from "@/lib/seo";

export function ArcanosDirectory() {
  return (
    <section
      id="guia-arcanos"
      aria-labelledby="guia-arcanos-heading"
      className="mx-auto max-w-5xl border-t border-brand-muted/30 px-6 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-[0.24em] text-brand-muted uppercase">
          ✦ Biblioteca Simbólica ✦
        </p>
        <h2
          id="guia-arcanos-heading"
          className="mt-3 font-display text-4xl font-medium tracking-tight text-brand-primary sm:text-5xl"
        >
          Guia dos 22 Arcanos Maiores
        </h2>
        <p className="mt-3 text-sm leading-7 text-ink-secondary sm:text-base">
          Explore o significado completo de cada carta do baralho clássico
          Rider-Waite-Smith como Arcano Anual, Pessoal, de Casal e Carta Diária.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {ARCANOS_ANUAIS.map((arcano) => (
          <li key={arcano.id}>
            <Link
              href={getArcanoPath(arcano)}
              className="group flex h-full flex-col justify-between rounded-xl border border-brand-muted/30 bg-surface-card/70 p-5 transition-all hover:-translate-y-0.5 hover:border-brand-primary/55 hover:bg-surface-card"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-muted uppercase">
                  Arcano {arcano.roman}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-brand-primary group-hover:underline">
                  {arcano.name}
                </h3>
                <p className="mt-1.5 text-xs text-ink-secondary">
                  {arcano.keywords.join(" • ")}
                </p>
              </div>

              <span className="mt-4 text-[11px] font-semibold tracking-[0.14em] text-brand-primary/85 uppercase transition-colors group-hover:text-brand-primary">
                Ler significado completo →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
