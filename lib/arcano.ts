export type ArcanoMode = "anual" | "pessoal" | "casal";

export interface BirthDateInput {
  day: number;
  month: number;
  year: number;
}

export interface ArcanoCalculationResult {
  arcanoId: number;
  initialSum: number;
  /** Sequência de somas até atingir <= 22 (ex.: [24, 6] ou [22]). */
  steps: number[];
  /** Data formatada como DD/MM/AAAA. */
  formattedDate: string;
  /** Expressão legível do cálculo passo a passo. */
  expression: string;
}

export interface CoupleCalculationResult {
  arcanoId: number;
  person1: ArcanoCalculationResult;
  person2: ArcanoCalculationResult;
  initialSum: number;
  steps: number[];
  expression: string;
}

export interface DateValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Retorna o máximo de dias permitido para o mês no contexto de data de nascimento.
 * Fevereiro aceita 29 dias para cobrir quem nasceu em ano bissexto.
 */
export function getMaxDaysInMonth(month: number): number {
  if (month === 2) return 29;
  if ([4, 6, 9, 11].includes(month)) return 30;
  return 31;
}

export function validateBirthDate({
  day,
  month,
  year,
}: BirthDateInput): DateValidationResult {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return { valid: false, error: "Escolha um mês válido (1 a 12)." };
  }

  const maxDay = getMaxDaysInMonth(month);
  if (!Number.isInteger(day) || day < 1 || day > maxDay) {
    return {
      valid: false,
      error: `Informe um dia válido para este mês (1 a ${maxDay}).`,
    };
  }

  if (!Number.isInteger(year) || year < 1900 || year > 2100) {
    return {
      valid: false,
      error: "Informe um ano válido entre 1900 e 2100.",
    };
  }

  return { valid: true };
}

export function sumDigits(value: number): number {
  return String(Math.abs(Math.trunc(value)))
    .split("")
    .reduce((acc, digit) => acc + Number(digit), 0);
}

/**
 * Reduz um número somando seus algarismos enquanto ultrapassar o limiar 22 (> 22).
 * Se for <= 22 (inclusive 22), mantém o valor.
 */
function reduceToArcano(initialSum: number): {
  arcanoId: number;
  steps: number[];
  reductionExpressions: string[];
} {
  const steps: number[] = [initialSum];
  const reductionExpressions: string[] = [];
  let current = initialSum;

  while (current > 22) {
    const digitsOfCurrent = String(current).split("").map(Number);
    const next = digitsOfCurrent.reduce((acc, digit) => acc + digit, 0);
    reductionExpressions.push(`${digitsOfCurrent.join("+")} = ${next}`);
    steps.push(next);
    current = next;
  }

  return { arcanoId: current, steps, reductionExpressions };
}

/**
 * Calcula o Arcano somando individualmente os algarismos de DD, MM e AAAA
 * com limiar > 22. Usado tanto para o Arcano Anual quanto para o Arcano Pessoal.
 */
export function calculateAnnualArcana(
  input: BirthDateInput
): ArcanoCalculationResult {
  const validation = validateBirthDate(input);
  if (!validation.valid) {
    throw new Error(validation.error ?? "Data inválida.");
  }

  const dd = String(input.day).padStart(2, "0");
  const mm = String(input.month).padStart(2, "0");
  const yyyy = String(input.year).padStart(4, "0");
  const formattedDate = `${dd}/${mm}/${yyyy}`;

  const allDigits = `${dd}${mm}${yyyy}`.split("").map(Number);
  const initialSum = allDigits.reduce((acc, digit) => acc + digit, 0);

  const { arcanoId, steps, reductionExpressions } = reduceToArcano(initialSum);

  const baseExpression = `${allDigits.join("+")} = ${initialSum}`;
  const expression =
    reductionExpressions.length > 0
      ? `${baseExpression} → ${reductionExpressions.join(" → ")}`
      : baseExpression;

  return {
    arcanoId,
    initialSum,
    steps,
    formattedDate,
    expression,
  };
}

/**
 * Calcula o Arcano Pessoal (de nascimento) pela soma individual dos algarismos
 * da data completa de nascimento (DD/MM/AAAA) com limiar > 22.
 */
export function calculatePersonalArcana(
  input: BirthDateInput
): ArcanoCalculationResult {
  return calculateAnnualArcana(input);
}

/**
 * Calcula o Arcano de Casal somando os dois Arcanos Pessoais
 * e reduzindo com o limiar > 22 (ex.: 6 + 19 = 25 -> 2+5 = 7).
 */
export function calculateCoupleArcana(
  person1Input: BirthDateInput,
  person2Input: BirthDateInput
): CoupleCalculationResult {
  const person1 = calculatePersonalArcana(person1Input);
  const person2 = calculatePersonalArcana(person2Input);

  const initialSum = person1.arcanoId + person2.arcanoId;
  const { arcanoId, steps, reductionExpressions } = reduceToArcano(initialSum);

  const baseExpression = `${person1.arcanoId} + ${person2.arcanoId} = ${initialSum}`;
  const expression =
    reductionExpressions.length > 0
      ? `${baseExpression} → ${reductionExpressions.join(" → ")}`
      : baseExpression;

  return {
    arcanoId,
    person1,
    person2,
    initialSum,
    steps,
    expression,
  };
}
