"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { getArcanoById } from "@/data/arcanos";
import { getDailyMessageByArcanoId } from "@/data/carta-diaria";
import {
  drawShuffledDeck,
  formatBrazilianDate,
  loadTodayDailyCard,
  saveTodayDailyCard,
  type StoredDailyCard,
} from "@/lib/daily-card";
import { getArcanoPath } from "@/lib/seo";
import { RwsCardFrame } from "@/components/RwsCardFrame";
import { StoryShareButton } from "@/components/StoryShareButton";

/** Inclinação e elevação suave em arco para o leque de 7 cartas no desktop. */
const FAN_TRANSFORMS = [
  "md:-rotate-12 md:translate-y-7",
  "md:-rotate-8 md:translate-y-3",
  "md:-rotate-4 md:translate-y-1",
  "md:rotate-0 md:translate-y-0",
  "md:rotate-4 md:translate-y-1",
  "md:rotate-8 md:translate-y-3",
  "md:rotate-12 md:translate-y-7",
] as const;

const subscribeNoop = () => () => {};

export function DailyCardExperience() {
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const [pickedCard, setPickedCard] = useState<StoredDailyCard | null>(null);
  const [shuffledDeck, setShuffledDeck] = useState<number[] | null>(null);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);

  const todayLabel = hydrated ? formatBrazilianDate() : "";
  const storedCard = pickedCard ?? (hydrated ? loadTodayDailyCard() : null);

  function handleShuffle() {
    if (isShuffling || isRevealing) return;
    setIsShuffling(true);
    window.setTimeout(() => {
      setShuffledDeck(drawShuffledDeck(7));
      setShuffleKey((prev) => prev + 1);
      setIsShuffling(false);
    }, 380);
  }

  function handlePickCard(slotIndex: number) {
    if (isShuffling || isRevealing) return;
    const deck = shuffledDeck ?? drawShuffledDeck(7);
    const chosenArcanoId = deck[slotIndex] ?? 1;
    setIsRevealing(true);

    window.setTimeout(() => {
      const saved = saveTodayDailyCard(chosenArcanoId, slotIndex);
      setPickedCard(saved);
      setIsRevealing(false);
    }, 550);
  }

  const revealedArcano = storedCard ? getArcanoById(storedCard.arcanoId) : null;
  const revealedDaily = storedCard
    ? getDailyMessageByArcanoId(storedCard.arcanoId)
    : null;

  return (
    <main className="bg-celestial-field flex-1">
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-20 sm:px-8 sm:pt-16">
        {/* Cabeçalho do ritual */}
        <div className="flex flex-col items-center text-center">
          <Image
            src="/theme/celestial-sun.png"
            alt="Emblema Sol e Lua"
            width={68}
            height={70}
            priority
            className="h-14 w-14 object-contain sm:h-16 sm:w-16"
          />

          <p className="mt-4 text-xs font-medium tracking-[0.24em] text-brand-muted uppercase">
            {todayLabel ? `✦ ${todayLabel} ✦` : "✦ Ritual de Presença ✦"}
          </p>

          <h1 className="mt-3 font-display text-5xl font-medium leading-[1.06] tracking-tight text-brand-primary sm:text-6xl">
            Carta Diária
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
            {revealedArcano
              ? "Esta é a energia que acompanha o seu dia hoje. Amanhã, após a meia-noite, o baralho se abre novamente para você."
              : "Respire fundo, pense no seu dia e escolha intuitivamente uma carta do leque abaixo."}
          </p>
        </div>

        {/* Estado de carregamento inicial (evita flash antes de checar localStorage) */}
        {!hydrated ? (
          <div className="mx-auto mt-14 flex justify-center py-12">
            <Image
              src="/theme/celestial-sun.png"
              alt=""
              width={44}
              height={45}
              className="animate-slow-spin h-11 w-11 object-contain opacity-80"
            />
          </div>
        ) : null}

        {/* Pausa ritualística ao escolher a carta */}
        {hydrated && isRevealing ? (
          <div
            role="status"
            className="mx-auto mt-14 flex flex-col items-center gap-3 py-12 text-center"
          >
            <Image
              src="/theme/celestial-sun.png"
              alt=""
              width={56}
              height={58}
              className="animate-slow-spin h-14 w-14 object-contain"
            />
            <p className="font-display text-2xl italic text-brand-primary">
              Virando a sua carta de hoje...
            </p>
          </div>
        ) : null}

        {/* Leque interativo de cartas viradas para baixo (quando ainda não puxou hoje) */}
        {hydrated && !isRevealing && !revealedArcano ? (
          <div className="mt-12 flex flex-col items-center">
            <div
              role="group"
              aria-label="Leque de 7 cartas viradas para baixo. Escolha uma para revelar sua carta do dia."
              className={`flex flex-wrap items-center justify-center gap-3 px-2 pt-4 pb-10 transition-all duration-300 md:flex-nowrap md:gap-0 md:pt-8 md:pb-14 ${
                isShuffling ? "scale-95 opacity-60" : "scale-100 opacity-100"
              }`}
            >
              {FAN_TRANSFORMS.map((fanClass, index) => (
                <button
                  key={`${shuffleKey}-${index}`}
                  type="button"
                  onClick={() => handlePickCard(index)}
                  aria-label={`Escolher carta ${index + 1} de ${FAN_TRANSFORMS.length}`}
                  className={`group relative h-36 w-22 cursor-pointer rounded-xl border border-brand-primary/50 bg-brand-soft/85 p-1.5 transition-all duration-300 hover:z-30 hover:-translate-y-4 hover:border-brand-primary hover:bg-surface-card focus-visible:z-30 focus-visible:-translate-y-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary sm:h-44 sm:w-28 md:-mx-2.5 md:h-52 md:w-32 ${fanClass}`}
                >
                  {/* Moldura interna dupla de verso de carta */}
                  <div className="relative flex h-full w-full flex-col items-center justify-center rounded-lg border border-brand-primary/35 bg-surface-page/75">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 left-1.5 text-[8px] text-brand-muted"
                    >
                      ✦
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 right-1.5 text-[8px] text-brand-muted"
                    >
                      ✦
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1.5 left-1.5 text-[8px] text-brand-muted"
                    >
                      ✦
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-1.5 bottom-1.5 text-[8px] text-brand-muted"
                    >
                      ✦
                    </span>

                    <Image
                      src="/theme/celestial-sun.png"
                      alt=""
                      width={52}
                      height={54}
                      className="h-10 w-10 object-contain opacity-85 transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12"
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Botão discreto para embaralhar antes de escolher */}
            <button
              type="button"
              onClick={handleShuffle}
              disabled={isShuffling}
              className="cursor-pointer rounded-full border border-brand-muted/55 bg-surface-card/70 px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-brand-primary uppercase transition-colors hover:border-brand-primary hover:bg-surface-card disabled:opacity-60"
            >
              {isShuffling ? "Embaralhando..." : "✦ Embaralhar cartas"}
            </button>

            <p className="mt-4 text-xs text-ink-secondary/80">
              Você pode puxar 1 carta por dia — ela ficará salva até a
              meia-noite.
            </p>
          </div>
        ) : null}

        {/* Revelação da Carta do Dia */}
        {hydrated && !isRevealing && revealedArcano && revealedDaily ? (
          <article
            aria-live="polite"
            className="animate-card-reveal mx-auto mt-12 max-w-4xl border-y border-brand-muted/35 py-12"
          >
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,290px)_1fr] md:gap-14">
              <RwsCardFrame arcano={revealedArcano} priority />

              <div className="flex flex-col space-y-5 text-center md:text-left">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-muted uppercase">
                    Sua carta de hoje • Arcano {revealedArcano.roman}
                  </p>
                  <h2 className="mt-1.5 font-display text-5xl font-medium tracking-tight text-brand-primary sm:text-6xl">
                    {revealedArcano.name}
                  </h2>
                  <p className="mt-1 font-display text-xl italic text-brand-muted">
                    {revealedDaily.dailyTheme}
                  </p>
                </div>

                <p className="text-base leading-8 text-ink-primary">
                  {revealedDaily.dailyMessage}
                </p>

                <p className="text-xs italic text-ink-secondary/85">
                  ✦ Sua carta fica guardada neste navegador hoje e se renova
                  automaticamente amanhã.
                </p>

                <div className="flex flex-col items-center gap-4 pt-3 sm:flex-row sm:flex-wrap md:justify-start">
                  <StoryShareButton
                    arcano={revealedArcano}
                    mode="diaria"
                    dateLabel={todayLabel}
                    summaryOverride={revealedDaily.dailyMessage}
                  />

                  <Link
                    href={getArcanoPath(revealedArcano)}
                    className="text-xs font-semibold tracking-[0.14em] text-brand-primary uppercase underline decoration-brand-muted/70 underline-offset-4 transition-colors hover:decoration-brand-primary"
                  >
                    Significado completo de {revealedArcano.name} →
                  </Link>

                  <Link
                    href="/leituras"
                    className="text-xs font-semibold tracking-[0.14em] text-brand-primary uppercase underline decoration-brand-muted/70 underline-offset-4 transition-colors hover:decoration-brand-primary"
                  >
                    Conhecer Leituras Individuais →
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ) : null}
      </section>
    </main>
  );
}
