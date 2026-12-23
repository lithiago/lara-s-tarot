export interface ArcanoModeContent {
  arcanoId: number;
  /** Frase curta (1-2 linhas) exibida no card compartilhável de Stories. */
  storySummary: string;
  /** Descrição completa do Arcano Pessoal (editável pela taróloga). */
  description: string;
  /** Conselho / chave de essência pessoal (editável pela taróloga). */
  advice: string;
}

/**
 * Descrições do Arcano Pessoal (de nascimento) para os 22 Arcanos Maiores.
 * Textos-guia prontos para revisão e personalização pela taróloga.
 */
export const ARCANOS_PESSOAIS: readonly ArcanoModeContent[] = [
  {
    arcanoId: 1,
    storySummary: "Essência criadora, mente ágil e talento natural para abrir caminhos.",
    description:
      "Quem carrega O Mago como Arcano Pessoal possui criatividade viva, poder de comunicação e facilidade para transformar ideias em realidade. Sua jornada pede foco para canalizar tantos talentos sem se dispersar.",
    advice: "Confie na sua capacidade de começar — sua força está em unir intenção e ação.",
  },
  {
    arcanoId: 2,
    storySummary: "Sensibilidade profunda, intuição apurada e sabedoria que nasce no silêncio.",
    description:
      "A Sacerdotisa como Arcano Pessoal revela uma natureza observadora, intuitiva e reservada. Você percebe camadas que passam despercebidas aos outros e amadurece quando aprende a confiar no que sente.",
    advice: "Honre sua intuição e não se obrigue a explicar tudo — seu silêncio também é presença.",
  },
  {
    arcanoId: 3,
    storySummary: "Presença acolhedora, criatividade fértil e sensibilidade para a beleza da vida.",
    description:
      "Com A Imperatriz como Arcano Pessoal, sua essência é generosa, criativa e afetiva. Você tem dom para nutrir projetos, pessoas e ambientes, mas precisa lembrar de cuidar de si com o mesmo zelo.",
    advice: "Cultive o prazer de existir e lembre-se de que você também merece ser nutrida(o).",
  },
  {
    arcanoId: 4,
    storySummary: "Presença firme, senso de proteção e talento para construir bases sólidas.",
    description:
      "O Imperador como Arcano Pessoal traz determinação, organização e senso de responsabilidade. Você tende a assumir liderança com naturalidade, e seu aprendizado está em equilibrar firmeza com flexibilidade.",
    advice: "Use sua estrutura para proteger o que ama — não para endurecer o coração.",
  },
  {
    arcanoId: 5,
    storySummary: "Busca por sentido, valores profundos e vocação para aprender e ensinar.",
    description:
      "O Hierofante como Arcano Pessoal indica afinidade com conhecimento, ética e propósito. Você valoriza vínculos verdadeiros e costuma ser referência de conselho e escuta para quem está ao redor.",
    advice: "Honre boas tradições, mas permita-se construir sua própria verdade ao longo do caminho.",
  },
  {
    arcanoId: 6,
    storySummary: "Coração intenso, sensibilidade relacional e vida moldada por escolhas autênticas.",
    description:
      "Os Enamorados como Arcano Pessoal mostram que os afetos, parcerias e decisões conscientes são centrais na sua história. Sua força cresce quando você escolhe a partir da sua verdade interna.",
    advice: "Não divida seu coração para agradar — sua plenitude nasce de escolhas inteiras.",
  },
  {
    arcanoId: 7,
    storySummary: "Coragem para avançar, espírito independente e energia de conquista.",
    description:
      "O Carro como Arcano Pessoal traz determinação, movimento e vontade de vencer desafios. Você se realiza quando tem um horizonte claro e aprende a conduzir emoção e razão na mesma direção.",
    advice: "Segure as rédeas com presença — a pressa não acelera o que precisa de rumo.",
  },
  {
    arcanoId: 8,
    storySummary: "Coragem serena, coração generoso e potência que vence pela gentileza.",
    description:
      "A Força como Arcano Pessoal revela uma resiliência rara e uma presença magnética. Você supera obstáculos pela paciência, pela inteligência emocional e pela capacidade de acolher sem perder a firmeza.",
    advice: "Confie na sua suavidade — ela move montanhas que a rigidez não alcança.",
  },
  {
    arcanoId: 9,
    storySummary: "Olhar profundo, lucidez própria e sabedoria lapidada no autoconhecimento.",
    description:
      "O Eremita como Arcano Pessoal aponta uma alma reflexiva, independente e fiel à própria verdade. Você precisa de momentos de recolhimento para recarregar e enxergar com clareza.",
    advice: "Não tema caminhar no seu ritmo — sua lanterna ilumina exatamente o que você precisa ver.",
  },
  {
    arcanoId: 10,
    storySummary: "Alma adaptável, vida em movimento e sintonia com viradas e oportunidades.",
    description:
      "A Roda da Fortuna como Arcano Pessoal traz dinamismo, curiosidade e facilidade para se reinventar. Sua trajetória costuma ter capítulos marcantes que ensinam a confiar no fluxo da vida.",
    advice: "Mantenha seu eixo firme enquanto o mundo gira — mudar faz parte da sua natureza.",
  },
  {
    arcanoId: 11,
    storySummary: "Senso ético aguçado, lucidez e busca constante por equilíbrio e verdade.",
    description:
      "A Justiça como Arcano Pessoal revela retidão, discernimento e compromisso com a honestidade. Você enxerga os dois lados das situações e aprende a equilibrar razão com compaixão.",
    advice: "Seja tão justa(o) e gentil consigo quanto procura ser com o mundo.",
  },
  {
    arcanoId: 12,
    storySummary: "Olhar original sobre a vida, sensibilidade poética e dom de ressignificar.",
    description:
      "O Enforcado como Arcano Pessoal mostra uma mente que foge do óbvio. Você enxerga ângulos que outros ignoram e tem grande capacidade de entrega — desde que não abra mão de si mesma(o).",
    advice: "Solte o que não cabe mais e valorize a originalidade do seu modo de ver o mundo.",
  },
  {
    arcanoId: 13,
    storySummary: "Força de renovação, profundidade emocional e coragem para renascer.",
    description:
      "A Morte como Arcano Pessoal indica uma pessoa em constante evolução. Você vive processos profundos de transformação e tem o dom de encerrar o que já cumpriu seu tempo para renascer mais autêntica(o).",
    advice: "Confie nos seus recomeços — cada pele deixada para trás revela mais da sua verdade.",
  },
  {
    arcanoId: 14,
    storySummary: "Presença harmonizadora, paciência alquímica e dom para curar e integrar.",
    description:
      "A Temperança como Arcano Pessoal traz equilíbrio, diplomacia e sensibilidade para unir opostos. Você costuma ser ponte de paz e aprende a respeitar o tempo certo das coisas.",
    advice: "Sua força está na medida certa — cultive serenidade sem apagar sua intensidade.",
  },
  {
    arcanoId: 15,
    storySummary: "Magnetismo intenso, vitalidade marcante e paixão pela vida.",
    description:
      "O Diabo como Arcano Pessoal revela carisma, ambição e desejo de viver plenamente. Sua jornada ensina a usar sua potência criativa e afetiva com consciência e liberdade.",
    advice: "Reconheça o tamanho da sua força e escolha vínculos que ampliem sua liberdade.",
  },
  {
    arcanoId: 16,
    storySummary: "Autenticidade radical, lucidez cortante e coragem para reconstruir.",
    description:
      "A Torre como Arcano Pessoal traz uma energia inquieta com falsas aparências. Você valoriza a verdade nua e crua e possui uma capacidade impressionante de se reerguer sobre bases mais sólidas.",
    advice: "Deixe cair o que não é real — sua força está em construir com verdade.",
  },
  {
    arcanoId: 17,
    storySummary: "Luz serena, sensibilidade artística e fé genuína em caminhos melhores.",
    description:
      "A Estrela como Arcano Pessoal revela uma essência inspiradora, gentil e conectada aos próprios sonhos. Sua presença costuma trazer alívio e esperança a quem cruza seu caminho.",
    advice: "Mantenha sua luz acesa sem se esgotar — sua autenticidade já inspira.",
  },
  {
    arcanoId: 18,
    storySummary: "Imaginação fértil, mundo interior vasto e sensibilidade intuitiva.",
    description:
      "A Lua como Arcano Pessoal indica profundidade emocional, criatividade simbólica e forte conexão com sonhos e pressentimentos. Seu aprendizado está em diferenciar intuição de ansiedade.",
    advice: "Acolha sua sensibilidade como bússola e dê tempo para a neblina se dissipar.",
  },
  {
    arcanoId: 19,
    storySummary: "Vitalidade luminosa, generosidade e alegria que contagia ambientes.",
    description:
      "O Sol como Arcano Pessoal traz calor humano, clareza e entusiasmo natural. Você tende a iluminar pessoas e projetos quando se permite ser espontânea(o) e verdadeira(o).",
    advice: "Brilhe sem culpa — sua simplicidade e alegria são presentes para o mundo.",
  },
  {
    arcanoId: 20,
    storySummary: "Vocação para despertar, visão ampla e chamadas marcantes de renovação.",
    description:
      "O Julgamento como Arcano Pessoal revela alguém guiado por propósito e consciência. Você sente com força os momentos de virada e tem dom para ajudar outros a enxergarem novos caminhos.",
    advice: "Escute o chamado da sua verdade e liberte-se de culpas antigas.",
  },
  {
    arcanoId: 21,
    storySummary: "Visão integradora, espírito livre e talento para realizar grandes ciclos.",
    description:
      "O Mundo como Arcano Pessoal aponta amplitude, maturidade e conexão com diferentes horizontes. Você busca sentido completo no que faz e se realiza quando compartilha o que constrói.",
    advice: "Celebre quem você já se tornou e permita-se explorar horizontes cada vez maiores.",
  },
  {
    arcanoId: 22,
    storySummary: "Espírito livre, curiosidade viva e coragem para viver o inédito.",
    description:
      "O Louco como Arcano Pessoal traz espontaneidade, leveza e abertura para o novo. Você não nasceu para moldes apertados — sua vida floresce quando há espaço para descobrir e criar.",
    advice: "Preserve sua leveza e confie no salto — sua liberdade é sua maior assinatura.",
  },
] as const;

export function getPersonalArcanoContent(arcanoId: number): ArcanoModeContent {
  const found = ARCANOS_PESSOAIS.find((item) => item.arcanoId === arcanoId);
  if (!found) {
    throw new Error(`Conteúdo pessoal não encontrado para o arcano ${arcanoId}.`);
  }
  return found;
}
