export const siteConfig = {
  /**
   * Ano padrão exibido na calculadora da campanha.
   * Para renovar a campanha no próximo ano, basta atualizar este número.
   */
  campaignYear: 2027,

  /** Nome da marca ou da taróloga (edite com o nome definitivo). */
  brandName: "Lara's Tarot",
  tarologistName: "Lara Iasmym",

  /** Redes sociais e contato (edite com os dados reais antes de publicar). */
  instagramHandle: "@slaratarot_",
  instagramUrl: "https://instagram.com/slaratarot_",
  /** Apenas números com DDI + DDD (ex.: 5511999999999). */
  whatsappNumber: "5575981582135",
  domainLabel: "https://laratarot.vercel.app/",

  /** Textos da abertura e da vitrine. */
  tagline: "Um espaço de escuta, simbolismo clássico e leituras feitas com calma",
  bio: "Leituras de tarot com escuta acolhedora e linguagem clara para iluminar ciclos, escolhas e caminhos ao longo do ano. Cada tiragem é conduzida de forma individual e respeitosa.",

  /** Carta aberta da taróloga (Manifesto na página de Início — editável). */
  manifesto: {
    eyebrow: "Carta aberta sobre a mesa",
    heading: "O tarot não existe para prever sentenças — existe para devolver presença.",
    paragraphs: [
      "Quando abro o baralho, não procuro respostas prontas nem fórmulas místicas distantes da vida real. As cartas funcionam como um espelho silencioso: elas organizam aquilo que você já sente, mas ainda não conseguiu colocar em palavras.",
      "Este espaço nasceu para ser um ponto de pausa. Seja descobrindo a energia do seu Arcano Anual ou sentando comigo para uma leitura individual, meu compromisso é traduzir os símbolos com honestidade, acolhimento e clareza.",
    ],
  },

  /** Os 3 pilares do olhar da taróloga, representados pelas 3 cartas dela. */
  philosophyTriad: [
    {
      card: "XVIII — A Lua",
      imagePath: "/theme/moon-card.png",
      title: "Escuta & Profundidade",
      description:
        "Acolher o que ainda está em neblina, sem pressa nem julgamento. Nem toda pergunta precisa de resposta imediata — algumas precisam de espaço para respirar.",
    },
    {
      card: "XVII — A Estrela",
      imagePath: "/theme/star-card.png",
      title: "Acolhimento & Sentido",
      description:
        "Devolver leveza e reconexão com o próprio caminho. Cada leitura busca restaurar a confiança na sua própria intuição.",
    },
    {
      card: "XIX — O Sol",
      imagePath: "/theme/sun-card.png",
      title: "Clareza & Verdade",
      description:
        "Traduzir o simbolismo clássico do tarot em linguagem simples, sincera e aplicável às escolhas concretas do seu dia a dia.",
    },
  ],
} as const;
