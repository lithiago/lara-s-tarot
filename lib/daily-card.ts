export interface StoredDailyCard {
  /** Data local no formato YYYY-MM-DD. */
  dateKey: string;
  arcanoId: number;
  /** Índice da carta escolhida no leque (apenas informativo). */
  slotIndex: number;
}

const STORAGE_KEY = "tarot:daily-card:v1";

/** Retorna a data local atual no formato YYYY-MM-DD (renova à meia-noite local). */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Formata a data local por extenso em português (ex.: "quarta-feira, 23 de dezembro"). */
export function formatBrazilianDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

/** Lê a carta diária salva no navegador caso ainda seja válida para a data de hoje. */
export function loadTodayDailyCard(
  date: Date = new Date()
): StoredDailyCard | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<StoredDailyCard>;
    const todayKey = getLocalDateKey(date);

    if (
      parsed.dateKey === todayKey &&
      typeof parsed.arcanoId === "number" &&
      parsed.arcanoId >= 1 &&
      parsed.arcanoId <= 22
    ) {
      return {
        dateKey: parsed.dateKey,
        arcanoId: parsed.arcanoId,
        slotIndex: typeof parsed.slotIndex === "number" ? parsed.slotIndex : 0,
      };
    }

    return null;
  } catch {
    return null;
  }
}

export function saveTodayDailyCard(
  arcanoId: number,
  slotIndex: number,
  date: Date = new Date()
): StoredDailyCard {
  const entry: StoredDailyCard = {
    dateKey: getLocalDateKey(date),
    arcanoId,
    slotIndex,
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignora indisponibilidade de localStorage (ex.: modo privado restrito)
    }
  }

  return entry;
}

/** Embaralha um array de IDs 1..22 (Fisher-Yates) e retorna `count` opções distintas. */
export function drawShuffledDeck(count = 7): number[] {
  const ids = Array.from({ length: 22 }, (_, i) => i + 1);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids.slice(0, count);
}
