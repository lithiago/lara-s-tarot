import Image from "next/image";
import Link from "next/link";
import type { Arcano } from "@/data/arcanos";
import type { ArcanoMode } from "@/lib/arcano";
import { getArcanoPath } from "@/lib/seo";
import { RwsCardFrame } from "@/components/RwsCardFrame";
import { StoryShareButton } from "@/components/StoryShareButton";

export interface CoupleBreakdown {
  person1Label: string;
  person1Arcano: Arcano;
  person2Label: string;
  person2Arcano: Arcano;
}

interface ArcanoResultProps {
  mode: ArcanoMode;
  arcano: Arcano;
  description: string;
  advice: string;
  storySummary: string;
  calculationLabel: string;
  calculationExpression: string;
  year?: number;
  visitorName?: string;
  partnerName?: string;
  coupleBreakdown?: CoupleBreakdown;
  onReset: () => void;
}

export function ArcanoResult({
  mode,
  arcano,
  description,
  advice,
  storySummary,
  calculationLabel,
  calculationExpression,
  year,
  visitorName,
  partnerName,
  coupleBreakdown,
  onReset,
}: ArcanoResultProps) {
  const eyebrow =
    mode === "pessoal"
      ? visitorName
        ? `O Arcano Pessoal de ${visitorName}`
        : "O Arcano que acompanha a sua essência"
      : mode === "casal"
        ? visitorName && partnerName
          ? `Arcano de Casal • ${visitorName} & ${partnerName}`
          : "A carta que rege este encontro"
        : visitorName
          ? `A carta que caminha com ${visitorName} em ${year}`
          : `A carta que caminha com você em ${year}`;

  const adviceHeading =
    mode === "pessoal"
      ? "Chave da sua essência"
      : mode === "casal"
        ? "Palavra para o casal"
        : "Palavra para o seu ano";

  return (
    <section
      id="resultado-arcano"
      aria-live="polite"
      className="animate-card-reveal mx-auto mt-14 w-full max-w-5xl pt-6 pb-8"
    >
      {/* Abertura poética da revelação */}
      <div className="mb-10 flex flex-col items-center text-center">
        <Image
          src="/theme/celestial-sun.png"
          alt=""
          width={56}
          height={58}
          className="h-12 w-12 object-contain"
        />
        <p className="mt-3 text-xs font-medium tracking-[0.24em] text-brand-muted uppercase">
          {eyebrow}
        </p>
      </div>

      {/* Leitura em página aberta */}
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,300px)_1fr] md:gap-14">
        <RwsCardFrame arcano={arcano} priority />

        <div className="flex flex-col space-y-6 text-center md:text-left">
          <div className="space-y-2">
            <h2 className="font-display text-5xl font-medium tracking-tight text-brand-primary sm:text-6xl">
              {arcano.name}
            </h2>
            <p className="font-display text-lg italic text-brand-muted">
              Arcano {arcano.roman} • {arcano.keywords.join("  ✦  ")}
            </p>
          </div>

          <p className="text-base leading-8 text-ink-primary">{description}</p>

          {/* Conselho em estilo citação editorial */}
          <blockquote className="border-l-2 border-brand-primary/55 pl-5 text-left">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-brand-muted uppercase">
              {adviceHeading}
            </p>
            <p className="mt-1.5 font-display text-xl leading-relaxed italic text-ink-primary">
              “{advice}”
            </p>
          </blockquote>

          {/* Resumo dos dois Arcanos individuais no modo Casal */}
          {coupleBreakdown ? (
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-ink-secondary md:justify-start">
              <span>
                <strong className="font-semibold text-brand-primary">
                  {coupleBreakdown.person1Label}:
                </strong>{" "}
                {coupleBreakdown.person1Arcano.roman} —{" "}
                {coupleBreakdown.person1Arcano.name}
              </span>
              <span aria-hidden="true" className="text-brand-muted">
                +
              </span>
              <span>
                <strong className="font-semibold text-brand-primary">
                  {coupleBreakdown.person2Label}:
                </strong>{" "}
                {coupleBreakdown.person2Arcano.roman} —{" "}
                {coupleBreakdown.person2Arcano.name}
              </span>
            </div>
          ) : null}

          {/* Passo a passo discreto do cálculo */}
          <p className="text-xs text-ink-secondary/80">
            {calculationLabel}:{" "}
            <span className="font-medium text-ink-secondary">
              {calculationExpression}
            </span>
          </p>

          {/* Ações */}
          <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row sm:flex-wrap md:items-center md:justify-start">
            <StoryShareButton
              arcano={arcano}
              mode={mode}
              year={year}
              visitorName={visitorName}
              partnerName={partnerName}
              summaryOverride={storySummary}
            />

            <Link
              href={getArcanoPath(arcano)}
              className="text-sm font-medium text-brand-primary underline decoration-brand-muted/70 underline-offset-4 transition-colors hover:decoration-brand-primary"
            >
              Ver guia completo de {arcano.name} →
            </Link>

            <Link
              href="/leituras"
              className="text-sm font-medium text-brand-primary underline decoration-brand-muted/70 underline-offset-4 transition-colors hover:decoration-brand-primary"
            >
              Aprofundar esta leitura com a taróloga →
            </Link>

            <button
              type="button"
              onClick={onReset}
              className="cursor-pointer text-xs text-ink-secondary transition-colors hover:text-brand-primary"
            >
              Fazer novo cálculo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
