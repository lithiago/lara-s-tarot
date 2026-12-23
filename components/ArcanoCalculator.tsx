"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import {
  calculateAnnualArcana,
  calculateCoupleArcana,
  calculatePersonalArcana,
  getMaxDaysInMonth,
  validateBirthDate,
  type ArcanoCalculationResult,
  type ArcanoMode,
  type CoupleCalculationResult,
} from "@/lib/arcano";

const MONTHS = [
  { value: 1, label: "janeiro" },
  { value: 2, label: "fevereiro" },
  { value: 3, label: "março" },
  { value: 4, label: "abril" },
  { value: 5, label: "maio" },
  { value: 6, label: "junho" },
  { value: 7, label: "julho" },
  { value: 8, label: "agosto" },
  { value: 9, label: "setembro" },
  { value: 10, label: "outubro" },
  { value: 11, label: "novembro" },
  { value: 12, label: "dezembro" },
] as const;

const MODE_OPTIONS: { value: ArcanoMode; label: string }[] = [
  { value: "anual", label: "Arcano Anual" },
  { value: "pessoal", label: "Arcano Pessoal" },
  { value: "casal", label: "Arcano de Casal" },
];

export type CalculatorSubmitPayload =
  | {
      mode: "anual";
      calculation: ArcanoCalculationResult;
      year: number;
      visitorName?: string;
    }
  | {
      mode: "pessoal";
      calculation: ArcanoCalculationResult;
      visitorName?: string;
    }
  | {
      mode: "casal";
      calculation: CoupleCalculationResult;
      visitorName?: string;
      partnerName?: string;
    };

interface MonthPickerProps {
  id: string;
  value: number | null;
  onChange: (month: number) => void;
  compact?: boolean;
}

function MonthPicker({ id, value, onChange, compact = false }: MonthPickerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const label = MONTHS.find((m) => m.value === value)?.label ?? "mês";

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex cursor-pointer items-baseline gap-1.5 border-b border-brand-primary/50 bg-transparent px-1 pb-0.5 font-display font-semibold transition-colors hover:border-brand-primary focus:border-brand-primary focus:outline-none ${
          compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
        } ${value ? "text-brand-primary" : "text-brand-muted/80"}`}
      >
        <span>{label}</span>
        <span
          aria-hidden="true"
          className={`text-xs text-brand-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▾
        </span>
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label="Selecione o mês"
          className="scrollbar-tarot absolute left-1/2 z-40 mt-2 max-h-48 w-44 -translate-x-1/2 overflow-y-auto rounded-2xl border border-brand-muted/45 bg-surface-card py-1.5 text-left font-sans text-sm"
        >
          {MONTHS.map((m) => {
            const isSelected = value === m.value;
            return (
              <li key={m.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(m.value);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left transition-colors ${
                    isSelected
                      ? "bg-brand-soft/65 font-semibold text-brand-primary"
                      : "text-ink-primary hover:bg-brand-soft/35 hover:text-brand-primary"
                  }`}
                >
                  <span className="capitalize">{m.label}</span>
                  <span className="text-[11px] text-brand-muted">
                    {String(m.value).padStart(2, "0")}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

function sanitizeDay(raw: string, maxDays: number): string {
  const digitsOnly = raw.replace(/\D/g, "").slice(0, 2);
  if (digitsOnly === "") return "";
  const numeric = Number(digitsOnly);
  if (numeric === 0 && digitsOnly.length === 2) return "01";
  if (numeric > maxDays) return String(maxDays);
  return digitsOnly;
}

interface ArcanoCalculatorProps {
  mode: ArcanoMode;
  onModeChange: (mode: ArcanoMode) => void;
  onCalculated: (payload: CalculatorSubmitPayload) => void;
  isDrawing?: boolean;
}

export function ArcanoCalculator({
  mode,
  onModeChange,
  onCalculated,
  isDrawing = false,
}: ArcanoCalculatorProps) {
  // Pessoa 1 (usada em Anual, Pessoal e Casal)
  const [name1, setName1] = useState("");
  const [day1, setDay1] = useState("");
  const [month1, setMonth1] = useState<number | null>(null);
  const [birthYear1, setBirthYear1] = useState("");

  // Ano do ciclo (usado apenas no modo Anual)
  const [cycleYear, setCycleYear] = useState(String(siteConfig.campaignYear));
  const [editingCycleYear, setEditingCycleYear] = useState(false);
  const cycleYearInputRef = useRef<HTMLInputElement>(null);

  // Pessoa 2 (usada apenas no modo Casal)
  const [name2, setName2] = useState("");
  const [day2, setDay2] = useState("");
  const [month2, setMonth2] = useState<number | null>(null);
  const [birthYear2, setBirthYear2] = useState("");

  const [error, setError] = useState<string | null>(null);

  const maxDays1 = month1 ? getMaxDaysInMonth(month1) : 31;
  const maxDays2 = month2 ? getMaxDaysInMonth(month2) : 31;

  useEffect(() => {
    if (editingCycleYear) {
      cycleYearInputRef.current?.focus();
      cycleYearInputRef.current?.select();
    }
  }, [editingCycleYear]);

  function handleSelectMode(nextMode: ArcanoMode) {
    setError(null);
    onModeChange(nextMode);
  }

  function handleMonth1Change(nextMonth: number) {
    setError(null);
    setMonth1(nextMonth);
    const nextMax = getMaxDaysInMonth(nextMonth);
    if (day1 && Number(day1) > nextMax) setDay1(String(nextMax));
  }

  function handleMonth2Change(nextMonth: number) {
    setError(null);
    setMonth2(nextMonth);
    const nextMax = getMaxDaysInMonth(nextMonth);
    if (day2 && Number(day2) > nextMax) setDay2(String(nextMax));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedName1 = name1.trim() || undefined;
    const trimmedName2 = name2.trim() || undefined;

    if (mode === "anual") {
      const parsedYear = Number(cycleYear);
      const validation = validateBirthDate({
        day: Number(day1),
        month: month1 ?? 0,
        year: parsedYear,
      });
      if (!validation.valid) {
        setError(validation.error ?? "Verifique a data informada.");
        return;
      }

      const calculation = calculateAnnualArcana({
        day: Number(day1),
        month: month1 ?? 0,
        year: parsedYear,
      });
      onCalculated({
        mode: "anual",
        calculation,
        year: parsedYear,
        visitorName: trimmedName1,
      });
      return;
    }

    if (mode === "pessoal") {
      const validation = validateBirthDate({
        day: Number(day1),
        month: month1 ?? 0,
        year: Number(birthYear1),
      });
      if (!validation.valid) {
        setError(validation.error ?? "Informe sua data de nascimento completa.");
        return;
      }

      const calculation = calculatePersonalArcana({
        day: Number(day1),
        month: month1 ?? 0,
        year: Number(birthYear1),
      });
      onCalculated({
        mode: "pessoal",
        calculation,
        visitorName: trimmedName1,
      });
      return;
    }

    // Modo Casal
    const v1 = validateBirthDate({
      day: Number(day1),
      month: month1 ?? 0,
      year: Number(birthYear1),
    });
    if (!v1.valid) {
      setError(`1ª pessoa: ${v1.error ?? "verifique a data de nascimento."}`);
      return;
    }

    const v2 = validateBirthDate({
      day: Number(day2),
      month: month2 ?? 0,
      year: Number(birthYear2),
    });
    if (!v2.valid) {
      setError(`2ª pessoa: ${v2.error ?? "verifique a data de nascimento."}`);
      return;
    }

    const calculation = calculateCoupleArcana(
      { day: Number(day1), month: month1 ?? 0, year: Number(birthYear1) },
      { day: Number(day2), month: month2 ?? 0, year: Number(birthYear2) }
    );

    onCalculated({
      mode: "casal",
      calculation,
      visitorName: trimmedName1,
      partnerName: trimmedName2,
    });
  }

  return (
    <form
      id="ritual"
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto w-full max-w-2xl border-y border-brand-muted/35 py-9 sm:py-11"
    >
      {/* Seletor de modos em formato de botões no topo do formulário */}
      <div className="flex flex-col items-center gap-3">
        <p className="text-center text-xs font-medium tracking-[0.22em] text-brand-muted uppercase">
          ✦ Escolha o seu cálculo ✦
        </p>

        <div
          role="tablist"
          aria-label="Tipo de Arcano"
          className="inline-flex flex-wrap items-center justify-center gap-2"
        >
          {MODE_OPTIONS.map((option) => {
            const isSelected = mode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectMode(option.value)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  isSelected
                    ? "bg-brand-primary text-surface-card"
                    : "border border-brand-muted/50 bg-surface-card/70 text-ink-secondary hover:border-brand-primary hover:text-brand-primary"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Campos conforme o modo escolhido */}
      <div className="mt-8 flex flex-col items-center gap-6 text-center">
        {mode === "anual" ? (
          <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-4 font-display text-2xl leading-relaxed text-ink-primary sm:text-3xl">
            <span>Nasci no dia</span>

            <label htmlFor="birth-day-1" className="sr-only">
              Dia do nascimento
            </label>
            <input
              id="birth-day-1"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={2}
              placeholder="09"
              value={day1}
              onChange={(e) => {
                setError(null);
                setDay1(sanitizeDay(e.target.value, maxDays1));
              }}
              className="w-12 border-b border-brand-primary/50 bg-transparent pb-0.5 text-center font-display text-2xl font-semibold text-brand-primary placeholder:text-brand-muted/60 focus:border-brand-primary focus:outline-none sm:w-14 sm:text-3xl"
            />

            <span>de</span>

            <MonthPicker
              id="birth-month-1"
              value={month1}
              onChange={handleMonth1Change}
            />

            <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
              <span>para o ciclo de</span>
              <span className="inline-flex w-16 justify-center sm:w-[4.5rem]">
                {!editingCycleYear ? (
                  <button
                    type="button"
                    onClick={() => setEditingCycleYear(true)}
                    title="Clique para consultar outro ano"
                    className="w-full cursor-pointer border-b border-dashed border-brand-muted pb-0.5 text-center font-display text-2xl font-semibold text-brand-primary transition-colors hover:border-brand-primary sm:text-3xl"
                  >
                    {cycleYear}
                  </button>
                ) : (
                  <>
                    <label htmlFor="cycle-year" className="sr-only">
                      Ano de referência
                    </label>
                    <input
                      ref={cycleYearInputRef}
                      id="cycle-year"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={4}
                      value={cycleYear}
                      onChange={(e) => {
                        setError(null);
                        setCycleYear(e.target.value.replace(/\D/g, "").slice(0, 4));
                      }}
                      onBlur={() => {
                        if (!cycleYear.trim()) {
                          setCycleYear(String(siteConfig.campaignYear));
                        }
                        setEditingCycleYear(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          setCycleYear(String(siteConfig.campaignYear));
                          setEditingCycleYear(false);
                        }
                      }}
                      className="w-full border-b border-brand-primary bg-transparent pb-0.5 text-center font-display text-2xl font-semibold text-brand-primary focus:outline-none sm:text-3xl"
                    />
                  </>
                )}
              </span>
              <span>.</span>
            </span>
          </div>
        ) : null}

        {mode === "pessoal" ? (
          <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-4 font-display text-2xl leading-relaxed text-ink-primary sm:text-3xl">
            <span>Nasci no dia</span>

            <label htmlFor="birth-day-1" className="sr-only">
              Dia do nascimento
            </label>
            <input
              id="birth-day-1"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={2}
              placeholder="09"
              value={day1}
              onChange={(e) => {
                setError(null);
                setDay1(sanitizeDay(e.target.value, maxDays1));
              }}
              className="w-12 border-b border-brand-primary/50 bg-transparent pb-0.5 text-center font-display text-2xl font-semibold text-brand-primary placeholder:text-brand-muted/60 focus:border-brand-primary focus:outline-none sm:w-14 sm:text-3xl"
            />

            <span>de</span>

            <MonthPicker
              id="birth-month-1"
              value={month1}
              onChange={handleMonth1Change}
            />

            <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
              <span>de</span>
              <label htmlFor="birth-year-1" className="sr-only">
                Ano de nascimento
              </label>
              <input
                id="birth-year-1"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                maxLength={4}
                placeholder="1998"
                value={birthYear1}
                onChange={(e) => {
                  setError(null);
                  setBirthYear1(e.target.value.replace(/\D/g, "").slice(0, 4));
                }}
                className="w-18 border-b border-brand-primary/50 bg-transparent pb-0.5 text-center font-display text-2xl font-semibold text-brand-primary placeholder:text-brand-muted/60 focus:border-brand-primary focus:outline-none sm:w-20 sm:text-3xl"
              />
              <span>.</span>
            </span>
          </div>
        ) : null}

        {mode === "casal" ? (
          <div className="w-full space-y-6">
            {/* 1ª pessoa */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-2 text-sm text-ink-secondary">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-brand-muted uppercase">
                  1ª pessoa
                </span>
                <input
                  type="text"
                  maxLength={24}
                  placeholder="nome (opcional)"
                  aria-label="Nome da primeira pessoa (opcional)"
                  value={name1}
                  onChange={(e) => setName1(e.target.value)}
                  className="w-36 border-b border-brand-muted/50 bg-transparent pb-0.5 text-center text-sm font-medium text-brand-primary placeholder:font-normal placeholder:italic placeholder:text-brand-muted/75 focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-3 font-display text-xl text-ink-primary sm:text-2xl">
                <span>Dia</span>
                <input
                  id="couple-day-1"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={2}
                  placeholder="09"
                  aria-label="Dia de nascimento da primeira pessoa"
                  value={day1}
                  onChange={(e) => {
                    setError(null);
                    setDay1(sanitizeDay(e.target.value, maxDays1));
                  }}
                  className="w-11 border-b border-brand-primary/50 bg-transparent pb-0.5 text-center font-display text-xl font-semibold text-brand-primary placeholder:text-brand-muted/60 focus:border-brand-primary focus:outline-none sm:text-2xl"
                />
                <span>de</span>
                <MonthPicker
                  id="couple-month-1"
                  value={month1}
                  onChange={handleMonth1Change}
                  compact
                />
                <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                  <span>de</span>
                  <input
                    id="couple-year-1"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={4}
                    placeholder="1998"
                    aria-label="Ano de nascimento da primeira pessoa"
                    value={birthYear1}
                    onChange={(e) => {
                      setError(null);
                      setBirthYear1(e.target.value.replace(/\D/g, "").slice(0, 4));
                    }}
                    className="w-16 border-b border-brand-primary/50 bg-transparent pb-0.5 text-center font-display text-xl font-semibold text-brand-primary placeholder:text-brand-muted/60 focus:border-brand-primary focus:outline-none sm:text-2xl"
                  />
                </span>
              </div>
            </div>

            <p aria-hidden="true" className="text-xs text-brand-muted">
              ✦ & ✦
            </p>

            {/* 2ª pessoa */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-2 text-sm text-ink-secondary">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-brand-muted uppercase">
                  2ª pessoa
                </span>
                <input
                  type="text"
                  maxLength={24}
                  placeholder="nome (opcional)"
                  aria-label="Nome da segunda pessoa (opcional)"
                  value={name2}
                  onChange={(e) => setName2(e.target.value)}
                  className="w-36 border-b border-brand-muted/50 bg-transparent pb-0.5 text-center text-sm font-medium text-brand-primary placeholder:font-normal placeholder:italic placeholder:text-brand-muted/75 focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-3 font-display text-xl text-ink-primary sm:text-2xl">
                <span>Dia</span>
                <input
                  id="couple-day-2"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={2}
                  placeholder="15"
                  aria-label="Dia de nascimento da segunda pessoa"
                  value={day2}
                  onChange={(e) => {
                    setError(null);
                    setDay2(sanitizeDay(e.target.value, maxDays2));
                  }}
                  className="w-11 border-b border-brand-primary/50 bg-transparent pb-0.5 text-center font-display text-xl font-semibold text-brand-primary placeholder:text-brand-muted/60 focus:border-brand-primary focus:outline-none sm:text-2xl"
                />
                <span>de</span>
                <MonthPicker
                  id="couple-month-2"
                  value={month2}
                  onChange={handleMonth2Change}
                  compact
                />
                <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                  <span>de</span>
                  <input
                    id="couple-year-2"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={4}
                    placeholder="1997"
                    aria-label="Ano de nascimento da segunda pessoa"
                    value={birthYear2}
                    onChange={(e) => {
                      setError(null);
                      setBirthYear2(e.target.value.replace(/\D/g, "").slice(0, 4));
                    }}
                    className="w-16 border-b border-brand-primary/50 bg-transparent pb-0.5 text-center font-display text-xl font-semibold text-brand-primary placeholder:text-brand-muted/60 focus:border-brand-primary focus:outline-none sm:text-2xl"
                  />
                </span>
              </div>
            </div>
          </div>
        ) : null}

        {/* Assinatura opcional para o card (modos Anual e Pessoal) */}
        {mode !== "casal" ? (
          <div className="flex flex-wrap items-baseline justify-center gap-2 text-sm text-ink-secondary">
            <label htmlFor="visitor-name">Assinar o card como</label>
            <input
              id="visitor-name"
              name="name"
              type="text"
              maxLength={40}
              autoComplete="given-name"
              placeholder="seu nome (opcional)"
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              className="w-48 border-b border-brand-muted/55 bg-transparent pb-0.5 text-center text-sm font-medium text-brand-primary placeholder:font-normal placeholder:italic placeholder:text-brand-muted/75 focus:border-brand-primary focus:outline-none"
            />
          </div>
        ) : null}

        {error ? (
          <p role="alert" className="text-xs font-medium text-red-800">
            {error}
          </p>
        ) : null}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isDrawing}
            className="cursor-pointer rounded-full bg-brand-primary px-9 py-3.5 text-sm font-medium tracking-[0.12em] text-surface-card uppercase transition-colors hover:bg-brand-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary disabled:cursor-wait disabled:opacity-70"
          >
            {isDrawing ? "Abrindo sua carta..." : "✦ Abrir minha carta"}
          </button>
        </div>
      </div>
    </form>
  );
}
