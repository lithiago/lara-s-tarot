"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getArcanoById, type Arcano } from "@/data/arcanos";
import { getCoupleArcanoContent } from "@/data/arcano-casal";
import { getPersonalArcanoContent } from "@/data/arcano-pessoal";
import type { ArcanoMode } from "@/lib/arcano";
import { automationHooks } from "@/lib/automation-hooks";
import {
  ArcanoCalculator,
  type CalculatorSubmitPayload,
} from "@/components/ArcanoCalculator";
import {
  ArcanoResult,
  type CoupleBreakdown,
} from "@/components/ArcanoResult";
import { HeroCardFan } from "@/components/HeroCardFan";

interface RevealedState {
  key: string;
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
}

const MODE_COPY: Record<
  ArcanoMode,
  { eyebrow: string; title: string; subtitle: string }
> = {
  anual: {
    eyebrow: `Ritual do Arcano Anual • ${siteConfig.campaignYear}`,
    title: "Qual carta guia o seu próximo ciclo?",
    subtitle:
      "A cada virada de ano, um dos 22 Arcanos Maiores se aproxima para espelhar seus temas, aprendizados e caminhos.",
  },
  pessoal: {
    eyebrow: "Arcano de Nascimento",
    title: "Qual carta acompanha a sua essência?",
    subtitle:
      "A partir da sua data de nascimento completa, descubra o Arcano Maior que espelha sua assinatura simbólica de vida.",
  },
  casal: {
    eyebrow: "Sinastria Simbólica",
    title: "Qual carta rege o encontro de vocês?",
    subtitle:
      "Some os Arcanos Pessoais das duas datas de nascimento para revelar a energia central e os aprendizados da parceria.",
  },
};

export function TarotExperience() {
  const [mode, setMode] = useState<ArcanoMode>("anual");
  const [revealed, setRevealed] = useState<RevealedState | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  function handleModeChange(nextMode: ArcanoMode) {
    setMode(nextMode);
    setRevealed(null);
  }

  function handleCalculated(payload: CalculatorSubmitPayload) {
    setIsDrawing(true);

    window.setTimeout(() => {
      let nextState: RevealedState;

      if (payload.mode === "anual") {
        const arcano = getArcanoById(payload.calculation.arcanoId);
        nextState = {
          key: `anual-${payload.calculation.formattedDate}-${arcano.id}`,
          mode: "anual",
          arcano,
          description: arcano.description,
          advice: arcano.advice,
          storySummary: arcano.storySummary,
          calculationLabel: `Soma do seu ciclo (${payload.calculation.formattedDate})`,
          calculationExpression: payload.calculation.expression,
          year: payload.year,
          visitorName: payload.visitorName,
        };
      } else if (payload.mode === "pessoal") {
        const arcano = getArcanoById(payload.calculation.arcanoId);
        const content = getPersonalArcanoContent(arcano.id);
        nextState = {
          key: `pessoal-${payload.calculation.formattedDate}-${arcano.id}`,
          mode: "pessoal",
          arcano,
          description: content.description,
          advice: content.advice,
          storySummary: content.storySummary,
          calculationLabel: `Soma do nascimento (${payload.calculation.formattedDate})`,
          calculationExpression: payload.calculation.expression,
          visitorName: payload.visitorName,
        };
      } else {
        const arcano = getArcanoById(payload.calculation.arcanoId);
        const content = getCoupleArcanoContent(arcano.id);
        const p1Arcano = getArcanoById(payload.calculation.person1.arcanoId);
        const p2Arcano = getArcanoById(payload.calculation.person2.arcanoId);

        nextState = {
          key: `casal-${payload.calculation.person1.formattedDate}-${payload.calculation.person2.formattedDate}-${arcano.id}`,
          mode: "casal",
          arcano,
          description: content.description,
          advice: content.advice,
          storySummary: content.storySummary,
          calculationLabel: "Soma dos Arcanos Pessoais",
          calculationExpression: payload.calculation.expression,
          visitorName: payload.visitorName,
          partnerName: payload.partnerName,
          coupleBreakdown: {
            person1Label: payload.visitorName ?? "1ª pessoa",
            person1Arcano: p1Arcano,
            person2Label: payload.partnerName ?? "2ª pessoa",
            person2Arcano: p2Arcano,
          },
        };
      }

      setRevealed(nextState);
      setIsDrawing(false);

      automationHooks.onArcanoCalculated({
        arcano: nextState.arcano,
        year: nextState.year ?? siteConfig.campaignYear,
        visitorName: nextState.visitorName,
      });

      requestAnimationFrame(() => {
        document
          .getElementById("resultado-arcano")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, 600);
  }

  function handleReset() {
    setRevealed(null);
    document
      .getElementById("ritual")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const copy = MODE_COPY[mode];

  return (
    <main id="topo" className="bg-celestial-field flex-1">
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-16 sm:px-8 sm:pt-16">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/theme/celestial-sun.png"
            alt="Emblema Sol e Lua"
            width={76}
            height={78}
            priority
            className="h-16 w-16 object-contain sm:h-18 sm:w-18"
          />

          <p className="mt-4 text-xs font-medium tracking-[0.26em] text-brand-muted uppercase">
            {copy.eyebrow}
          </p>

          <h1 className="mt-3 max-w-3xl font-display text-5xl font-medium leading-[1.05] tracking-tight text-brand-primary sm:text-6xl md:text-7xl">
            {copy.title}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
            {copy.subtitle}
          </p>
        </div>

        {/* As 3 cartas da taróloga livres no espaço */}
        <div className="mt-10 sm:mt-12">
          <HeroCardFan />
        </div>

        {/* Formulário com botões de modo (Anual, Pessoal, Casal) */}
        <div className="mt-10 sm:mt-12">
          <ArcanoCalculator
            mode={mode}
            onModeChange={handleModeChange}
            onCalculated={handleCalculated}
            isDrawing={isDrawing}
          />
        </div>

        {/* Pausa ritualística durante a abertura da carta */}
        {isDrawing ? (
          <div
            role="status"
            className="mx-auto mt-12 flex flex-col items-center gap-3 py-8 text-center"
          >
            <Image
              src="/theme/celestial-sun.png"
              alt=""
              width={56}
              height={58}
              className="animate-slow-spin h-14 w-14 object-contain"
            />
            <p className="font-display text-2xl italic text-brand-primary">
              Alinhando a energia da sua carta...
            </p>
          </div>
        ) : null}

        {/* Revelação aberta */}
        {!isDrawing && revealed ? (
          <ArcanoResult
            key={revealed.key}
            mode={revealed.mode}
            arcano={revealed.arcano}
            description={revealed.description}
            advice={revealed.advice}
            storySummary={revealed.storySummary}
            calculationLabel={revealed.calculationLabel}
            calculationExpression={revealed.calculationExpression}
            year={revealed.year}
            visitorName={revealed.visitorName}
            partnerName={revealed.partnerName}
            coupleBreakdown={revealed.coupleBreakdown}
            onReset={handleReset}
          />
        ) : null}
      </section>
    </main>
  );
}
