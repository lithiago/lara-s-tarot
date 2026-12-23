"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import {
  ORACLE_LABELS,
  SERVICE_THEME_META,
  SERVICE_THEME_ORDER,
  TAROT_SERVICES,
  type OracleCategory,
} from "@/data/services";
import type { ArcanoEventContext } from "@/lib/automation-hooks";
import {
  resolveServiceHref,
  trackServiceSelection,
} from "@/lib/service-actions";

type FilterOption = "all" | OracleCategory;

const FILTERS: { value: FilterOption; label: string }[] = [
  { value: "all", label: "Todas" },
  { value: "both", label: ORACLE_LABELS.both },
  { value: "tarot", label: ORACLE_LABELS.tarot },
  { value: "baralho-cigano", label: ORACLE_LABELS["baralho-cigano"] },
];

interface ServiceShowcaseProps {
  arcanoContext?: ArcanoEventContext;
}

export function ServiceShowcase({ arcanoContext }: ServiceShowcaseProps) {
  const [selectedOracle, setSelectedOracle] = useState<FilterOption>("all");

  const visibleServices =
    selectedOracle === "all"
      ? TAROT_SERVICES
      : TAROT_SERVICES.filter((service) => service.oracle === selectedOracle);

  // Agrupa os serviços filtrados por tema, mantendo apenas os temas com itens
  const groupedThemes = SERVICE_THEME_ORDER.map((themeKey) => ({
    themeKey,
    meta: SERVICE_THEME_META[themeKey],
    services: visibleServices.filter((service) => service.theme === themeKey),
  })).filter((group) => group.services.length > 0);

  return (
    <section id="servicos" className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        {/* Abertura íntima com as cartas espalhadas */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Image
            src="/theme/spread-cards.png"
            alt="Leque de cartas abertas sobre a mesa"
            width={280}
            height={199}
            priority
            className="h-auto w-52 object-contain sm:w-64"
          />

          <p className="mt-5 text-xs font-medium tracking-[0.24em] text-brand-muted uppercase">
            ✦ Tarot & Baralho Cigano • {siteConfig.tarologistName} ✦
          </p>

          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-brand-primary sm:text-5xl md:text-6xl">
            Leituras sobre a mesa
          </h1>

          {/* Citação breve — detalhes pertinentes ficam para a conversa no WhatsApp */}
          <blockquote className="mt-5 max-w-xl border-y border-brand-muted/30 py-4 font-display text-lg italic leading-relaxed text-ink-primary sm:text-xl">
            “Seja pela profundidade simbólica do Tarot, pela clareza prática do
            Baralho Cigano ou pela união dos dois baralhos, os detalhes e
            formatos combinamos diretamente no WhatsApp.”
          </blockquote>

          {arcanoContext ? (
            <p className="mt-5 font-display text-base italic text-brand-primary">
              Ao escolher uma leitura abaixo, sua conversa já começa levando o
              seu Arcano de {arcanoContext.year} ({arcanoContext.arcano.name}).
            </p>
          ) : null}

          {/* Filtro por baralho com contagem discreta */}
          <div
            role="tablist"
            aria-label="Filtrar leituras por baralho"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isSelected = selectedOracle === filter.value;
              const count =
                filter.value === "all"
                  ? TAROT_SERVICES.length
                  : TAROT_SERVICES.filter((s) => s.oracle === filter.value)
                      .length;

              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedOracle(filter.value)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                    isSelected
                      ? "bg-brand-primary text-surface-card"
                      : "border border-brand-muted/50 bg-surface-card/75 text-ink-secondary hover:border-brand-primary hover:text-brand-primary"
                  }`}
                >
                  {filter.label}{" "}
                  <span
                    className={
                      isSelected ? "opacity-80" : "text-brand-muted opacity-90"
                    }
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Capítulos por tema — fácil de escanear mesmo com 18+ serviços */}
        <div className="mt-14 space-y-16">
          {groupedThemes.map(({ themeKey, meta, services }) => (
            <div key={themeKey}>
              <header className="flex flex-col items-start justify-between gap-2 border-b border-brand-muted/35 pb-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-display text-sm italic text-brand-muted">
                    Capítulo {meta.numeral}
                  </p>
                  <h2 className="font-display text-3xl font-medium tracking-tight text-brand-primary sm:text-4xl">
                    {meta.title}
                  </h2>
                </div>
                <p className="max-w-sm text-xs leading-relaxed text-ink-secondary sm:text-right">
                  {meta.subtitle}
                </p>
              </header>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {services.map((service) => {
                  const href = resolveServiceHref(service, arcanoContext);
                  return (
                    <article
                      key={service.id}
                      className="flex flex-col justify-between rounded-2xl border border-brand-muted/40 bg-surface-card p-6 transition-colors hover:border-brand-primary/65"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase ${
                              service.oracle === "both"
                                ? "border border-brand-primary/35 bg-brand-soft/65 text-brand-primary"
                                : "border border-brand-muted/40 bg-surface-page text-ink-secondary"
                            }`}
                          >
                            {ORACLE_LABELS[service.oracle]}
                          </span>

                          {service.priceLabel ? (
                            <span className="text-[11px] font-medium text-brand-muted">
                              {service.priceLabel}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-3.5 font-display text-2xl font-semibold leading-snug text-brand-primary">
                          {service.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-soft pt-4">
                        {service.format ? (
                          <p className="text-xs italic text-ink-secondary/85">
                            {service.format}
                          </p>
                        ) : (
                          <span />
                        )}

                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackServiceSelection(service, arcanoContext)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-brand-primary uppercase underline decoration-brand-muted/70 underline-offset-4 transition-colors hover:decoration-brand-primary"
                        >
                          <span>{service.ctaLabel ?? "Conversar"}</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
