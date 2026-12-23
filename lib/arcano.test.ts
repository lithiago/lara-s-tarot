import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateAnnualArcana,
  calculateCoupleArcana,
  calculatePersonalArcana,
  validateBirthDate,
} from "./arcano.ts";

test("09/04/2027 reduz de 24 para 6 (Os Enamorados)", () => {
  const result = calculateAnnualArcana({ day: 9, month: 4, year: 2027 });
  assert.equal(result.initialSum, 24);
  assert.deepEqual(result.steps, [24, 6]);
  assert.equal(result.arcanoId, 6);
  assert.equal(result.formattedDate, "09/04/2027");
});

test("09/03/2026 soma exatamente 22 e mantém 22 (O Louco)", () => {
  const result = calculateAnnualArcana({ day: 9, month: 3, year: 2026 });
  assert.equal(result.initialSum, 22);
  assert.deepEqual(result.steps, [22]);
  assert.equal(result.arcanoId, 22);
});

test("01/01/2027 soma 13 e mantém 13 (A Morte)", () => {
  const result = calculateAnnualArcana({ day: 1, month: 1, year: 2027 });
  assert.equal(result.initialSum, 13);
  assert.deepEqual(result.steps, [13]);
  assert.equal(result.arcanoId, 13);
});

test("29/09/2027 reduz de 31 para 4 (O Imperador)", () => {
  const result = calculateAnnualArcana({ day: 29, month: 9, year: 2027 });
  assert.equal(result.initialSum, 31);
  assert.deepEqual(result.steps, [31, 4]);
  assert.equal(result.arcanoId, 4);
});

test("permite 29/02 independente do ano da campanha", () => {
  const validation = validateBirthDate({ day: 29, month: 2, year: 2027 });
  assert.equal(validation.valid, true);
  const result = calculateAnnualArcana({ day: 29, month: 2, year: 2027 });
  // 2+9+0+2+2+0+2+7 = 24 -> 2+4 = 6
  assert.equal(result.arcanoId, 6);
});

test("rejeita datas inválidas como 30/02, 31/04 e meses fora de 1..12", () => {
  assert.equal(validateBirthDate({ day: 30, month: 2, year: 2027 }).valid, false);
  assert.equal(validateBirthDate({ day: 31, month: 4, year: 2027 }).valid, false);
  assert.equal(validateBirthDate({ day: 10, month: 13, year: 2027 }).valid, false);
  assert.equal(validateBirthDate({ day: 10, month: 5, year: 1800 }).valid, false);
});

test("Arcano Pessoal: 09/04/1998 soma 40 e reduz para 4 (O Imperador)", () => {
  const result = calculatePersonalArcana({ day: 9, month: 4, year: 1998 });
  // 0+9+0+4+1+9+9+8 = 40 -> 4+0 = 4
  assert.equal(result.initialSum, 40);
  assert.deepEqual(result.steps, [40, 4]);
  assert.equal(result.arcanoId, 4);
});

test("Arcano de Casal soma os dois Arcanos Pessoais e reduz se > 22", () => {
  // P1: 09/04/2000 -> 0+9+0+4+2+0+0+0 = 15 (O Diabo)
  // P2: 05/03/2000 -> 0+5+0+3+2+0+0+0 = 10 (A Roda da Fortuna)
  // Casal: 15 + 10 = 25 -> 2+5 = 7 (O Carro)
  const result = calculateCoupleArcana(
    { day: 9, month: 4, year: 2000 },
    { day: 5, month: 3, year: 2000 }
  );
  assert.equal(result.person1.arcanoId, 15);
  assert.equal(result.person2.arcanoId, 10);
  assert.equal(result.initialSum, 25);
  assert.deepEqual(result.steps, [25, 7]);
  assert.equal(result.arcanoId, 7);
});

test("Arcano de Casal mantém soma <= 22 sem reduzir", () => {
  // P1: 01/01/2000 -> 4 | P2: 02/02/2000 -> 6 | Casal: 4 + 6 = 10
  const result = calculateCoupleArcana(
    { day: 1, month: 1, year: 2000 },
    { day: 2, month: 2, year: 2000 }
  );
  assert.equal(result.initialSum, 10);
  assert.deepEqual(result.steps, [10]);
  assert.equal(result.arcanoId, 10);
});
