export interface DailyCardMessage {
  arcanoId: number;
  /** Foco curto de 2-4 palavras para o dia. */
  dailyTheme: string;
  /** Mensagem curta e cotidiana (editável pela taróloga). */
  dailyMessage: string;
}

/**
 * Mensagens diárias curtas para os 22 Arcanos Maiores (Rider-Waite-Smith).
 * Separadas das descrições longas do Arcano Anual para edição independente pela taróloga.
 */
export const DAILY_CARD_MESSAGES: readonly DailyCardMessage[] = [
  {
    arcanoId: 1,
    dailyTheme: "Iniciativa consciente",
    dailyMessage:
      "Hoje é dia de tirar uma ideia do papel. Você já tem os recursos necessários para dar o primeiro passo — comece pelo que está ao alcance das suas mãos.",
  },
  {
    arcanoId: 2,
    dailyTheme: "Escuta silenciosa",
    dailyMessage:
      "Nem tudo pede resposta imediata hoje. Observe os detalhes, desacelere a pressa de decidir e confie naquela percepção quieta que insiste em falar com você.",
  },
  {
    arcanoId: 3,
    dailyTheme: "Cuidado e prazer",
    dailyMessage:
      "Nutra o seu dia com gentileza. Dedique atenção ao que faz você se sentir viva(o), criativa(o) e bem cuidada(o) — o que recebe carinho hoje floresce.",
  },
  {
    arcanoId: 4,
    dailyTheme: "Firmeza e limites",
    dailyMessage:
      "Organize suas prioridades antes de se espalhar demais. Dizer um 'não' sereno hoje protege sua energia e sustenta o que realmente importa.",
  },
  {
    arcanoId: 5,
    dailyTheme: "Coerência e aprendizado",
    dailyMessage:
      "Lembre-se do que tem valor real para você. Uma conversa, leitura ou orientação sincera pode trazer exatamente a peça que faltava no seu dia.",
  },
  {
    arcanoId: 6,
    dailyTheme: "Escolha verdadeira",
    dailyMessage:
      "Diante de qualquer dúvida hoje, pergunte-se o que está mais alinhado com o seu coração — e não apenas com a expectativa alheia.",
  },
  {
    arcanoId: 7,
    dailyTheme: "Direção definida",
    dailyMessage:
      "O dia favorece movimento e coragem. Escolha um foco claro e avance com presença, sem deixar pequenas distrações desviarem o seu rumo.",
  },
  {
    arcanoId: 8,
    dailyTheme: "Força gentil",
    dailyMessage:
      "Sua maior potência hoje está na calma. Respire antes de reagir — você consegue conduzir situações delicadas com firmeza e afeto ao mesmo tempo.",
  },
  {
    arcanoId: 9,
    dailyTheme: "Pausa lúcida",
    dailyMessage:
      "Reserve alguns minutos de silêncio só para você hoje. A clareza que parece difícil no barulho costuma aparecer quando você se escuta sem pressa.",
  },
  {
    arcanoId: 10,
    dailyTheme: "Abertura ao movimento",
    dailyMessage:
      "O dia pode trazer pequenas viradas ou coincidências interessantes. Flexibilidade para ajustar a rota transforma imprevistos em boas oportunidades.",
  },
  {
    arcanoId: 11,
    dailyTheme: "Clareza e equilíbrio",
    dailyMessage:
      "Veja os fatos com honestidade, sem dramatizar nem minimizar. Acordos transparentes e decisões ponderadas trazem paz ao seu dia.",
  },
  {
    arcanoId: 12,
    dailyTheme: "Outro ponto de vista",
    dailyMessage:
      "Se algo travou hoje, evite forçar. Mude o ângulo de olhar — uma pequena pausa agora pode revelar uma saída muito mais leve.",
  },
  {
    arcanoId: 13,
    dailyTheme: "Desapego leve",
    dailyMessage:
      "Deixe ir uma preocupação, hábito ou expectativa que já cumpriu seu papel. Abrir espaço hoje permite que algo mais autêntico respire.",
  },
  {
    arcanoId: 14,
    dailyTheme: "Ritmo equilibrado",
    dailyMessage:
      "Dosifique sua energia ao longo do dia. Sem exageros e sem pressa, as coisas se encaixam na medida certa quando você caminha com constância.",
  },
  {
    arcanoId: 15,
    dailyTheme: "Consciência dos desejos",
    dailyMessage:
      "Observe onde você tem agido no piloto automático ou cedido ao impulso. Reconhecer o que te prende já devolve autonomia às suas escolhas de hoje.",
  },
  {
    arcanoId: 16,
    dailyTheme: "Verdade libertadora",
    dailyMessage:
      "Se uma percepção direta chegar hoje, acolha-a sem medo. Derrubar uma ilusão pequena agora evita desgastes maiores lá na frente.",
  },
  {
    arcanoId: 17,
    dailyTheme: "Esperança lúcida",
    dailyMessage:
      "O dia traz um sopro de alívio e inspiração. Confie um pouco mais no processo e permita-se enxergar beleza no caminho que você está construindo.",
  },
  {
    arcanoId: 18,
    dailyTheme: "Sensibilidade atenta",
    dailyMessage:
      "Nem toda suposição da mente é fato. Honre sua sensibilidade hoje, mas dê tempo às coisas antes de tirar conclusões apressadas.",
  },
  {
    arcanoId: 19,
    dailyTheme: "Leveza e brilho",
    dailyMessage:
      "Permita-se celebrar as pequenas vitórias do dia. Clareza, entusiasmo e simplicidade abrem portas quando você se mostra por inteiro.",
  },
  {
    arcanoId: 20,
    dailyTheme: "Novo olhar sobre si",
    dailyMessage:
      "Reconheça o quanto você já amadureceu. Hoje é um bom dia para responder a um chamado interno e deixar para trás antigas cobranças.",
  },
  {
    arcanoId: 21,
    dailyTheme: "Fechamento e gratidão",
    dailyMessage:
      "Conclua uma pendência importante hoje e celebre esse fechamento. Reconhecer o que já está completo abre espaço para o próximo passo.",
  },
  {
    arcanoId: 22,
    dailyTheme: "Leveza para começar",
    dailyMessage:
      "Experimente olhar o seu dia com curiosidade de iniciante. Sem carregar pesos antigos, um gesto espontâneo pode surpreender você positivamente.",
  },
] as const;

export function getDailyMessageByArcanoId(arcanoId: number): DailyCardMessage {
  const found = DAILY_CARD_MESSAGES.find((item) => item.arcanoId === arcanoId);
  if (!found) {
    throw new Error(`Mensagem diária não encontrada para o arcano ${arcanoId}.`);
  }
  return found;
}
