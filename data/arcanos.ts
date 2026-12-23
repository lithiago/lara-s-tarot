export interface Arcano {
  id: number;
  roman: string;
  name: string;
  imagePath: string;
  keywords: [string, string, string];
  /** Frase curta (1-2 linhas) exibida no card compartilhável de Stories. */
  storySummary: string;
  /** Descrição completa do Arcano Anual (texto sob responsabilidade da taróloga). */
  description: string;
  /** Conselho prático / energia de foco para o ano (editável pela taróloga). */
  advice: string;
}

/**
 * Catálogo dos 22 Arcanos Maiores segundo a tradição Rider-Waite-Smith (1909):
 * 8 = A Força | 11 = A Justiça | 22 = O Louco.
 *
 * Os campos `keywords`, `storySummary`, `description` e `advice` contêm
 * textos-guia prontos para serem revisados e substituídos pela taróloga.
 */
export const ARCANOS_ANUAIS: readonly Arcano[] = [
  {
    id: 1,
    roman: "I",
    name: "O Mago",
    imagePath: "/cards/01.jpg",
    keywords: ["Iniciativa", "Poder pessoal", "Realização"],
    storySummary: "Um ano para transformar ideias em ação com consciência dos próprios recursos.",
    description:
      "Um ano regido pelo Mago favorece iniciativas, projetos, estudos, comunicação e novas oportunidades. É um período para assumir o protagonismo da própria vida e colocar em prática aquilo que estava apenas no planejamento. As oportunidades podem surgir, mas será necessário agir para aproveitá-las. Cuidado com a dispersão, a manipulação e a tendência de acreditar que tudo acontecerá sem esforço. O Mago inaugura um ciclo de protagonismo, criatividade e movimento intencional. Tudo o que você precisa para começar já está sobre a mesa.",
    advice:
      "Escolha uma prioridade clara e dê o primeiro passo concreto — sua presença e foco abrem caminhos.",
  },
  {
    id: 2,
    roman: "II",
    name: "A Sacerdotisa",
    imagePath: "/cards/02.jpg",
    keywords: ["Intuição", "Silêncio", "Sabedoria interior"],
    storySummary: "Um ano de escuta profunda, mistério e respostas que nascem na calma.",
    description:
      "Um ano regido pela Sacerdotisa pede introspecção, paciência e observação. Nem todas as respostas estarão disponíveis imediatamente, e algumas situações precisarão de tempo para serem compreendidas. É um período favorável para estudos, espiritualidade, autoconhecimento e desenvolvimento da intuição. Evite tomar decisões precipitadas ou ignorar sinais importantes. Aprenda a observar antes de agir. A Sacerdotisa convida a desacelerar o ruído externo e confiar na percepção sutil. Nem tudo precisa ser forçado para se revelar.",
    advice:
      "Observe antes de agir e honre seus tempos internos — o invisível está trabalhando a seu favor.",
  },
  {
    id: 3,
    roman: "III",
    name: "A Imperatriz",
    imagePath: "/cards/03.jpg",
    keywords: ["Abundância", "Criatividade", "Nutrição"],
    storySummary: "Um ano fértil para criar, florescer e cultivar prazer no cotidiano.",
    description:
      "Um ano regido pela Imperatriz favorece crescimento, criatividade, relacionamentos, autoestima e prosperidade. Projetos podem ganhar forma, ideias podem florescer e questões afetivas podem receber mais atenção. É um período para investir em si, cultivar aquilo que deseja ver crescer e reconhecer suas próprias conquistas. O cuidado está nos excessos, na acomodação e na tendência de colocar as necessidades alheias acima das próprias. A Imperatriz traz vitalidade, expansão afetiva e colheita generosa. Projetos, vínculos e ideias ganham corpo quando recebem cuidado constante.",
    advice:
      "Nutra aquilo que deseja ver crescer e permita-se receber com a mesma generosidade com que oferece.",
  },
  {
    id: 4,
    roman: "IV",
    name: "O Imperador",
    imagePath: "/cards/04.jpg",
    keywords: ["Estrutura", "Estabilidade", "Autoridade"],
    storySummary: "Um ano para construir bases sólidas, definir limites e assumir o comando.",
    description:
      "Um ano regido pelo Imperador pede organização, planejamento e responsabilidade. Questões profissionais, financeiras e familiares podem ganhar destaque, exigindo decisões maduras e atitudes consistentes. É um período para estabelecer limites, construir bases sólidas e trabalhar pelos objetivos de longo prazo. Cuidado com a inflexibilidade, o excesso de cobranças e a necessidade de controlar todas as situações. O Imperador chama à organização, constância e maturidade nas decisões. É o momento de sustentar seus planos com método e clareza.",
    advice:
      "Fortaleça sua rotina e seus limites — disciplina gentil será a chave da sua liberdade neste ciclo.",
  },
  {
    id: 5,
    roman: "V",
    name: "O Hierofante",
    imagePath: "/cards/05.jpg",
    keywords: ["Sentido", "Aprendizado", "Valores"],
    storySummary: "Um ano de aprofundamento, estudo e alinhamento com o que realmente importa.",
    description:
      "Um ano regido pelo Hierofante favorece estudos, aperfeiçoamento, espiritualidade e construção de conhecimentos. Pode ser um período de aproximação com instituições, professores, mentores ou pessoas que contribuam para seu crescimento. Também pode trazer reflexões sobre valores, compromissos e crenças pessoais. O desafio será encontrar equilíbrio entre ouvir orientações e preservar a própria individualidade. O Hierofante ilumina a busca por propósito, boas referências e compromissos verdadeiros. Ensinar, aprender e trocar com a comunidade ganham destaque.",
    advice:
      "Revise seus valores essenciais e cerque-se de mestres, livros e vínculos que elevem sua visão.",
  },
  {
    id: 6,
    roman: "VI",
    name: "Os Enamorados",
    imagePath: "/cards/06.jpg",
    keywords: ["Escolhas", "Afeto", "Alinhamento"],
    storySummary: "Um ano de decisões feitas com o coração inteiro e encontros significativos.",
    description:
      "Um ano regido pelos Enamorados coloca os relacionamentos e as escolhas em evidência. Questões amorosas, parcerias e decisões importantes podem exigir mais atenção. É um período para compreender o que realmente deseja e avaliar se suas escolhas estão alinhadas com seus valores. Nem toda decisão será fácil, mas será importante agir com sinceridade e responsabilidade afetiva. Os Enamorados falam de união, desejo e escolhas que definem rumos. Mais do que romance, este arcano pede coerência entre o que você sente e o que decide.",
    advice:
      "Quando surgir uma encruzilhada, escolha aquilo que ressoa com sua verdade — não apenas com a conveniência.",
  },
  {
    id: 7,
    roman: "VII",
    name: "O Carro",
    imagePath: "/cards/07.jpg",
    keywords: ["Avanço", "Direção", "Vitória"],
    storySummary: "Um ano de movimento acelerado, coragem e conquistas com rumo definido.",
    description:
      "Um ano regido pelo Carro representa movimento, conquistas e avanço. É um período favorável para assumir desafios, buscar independência, iniciar projetos e trabalhar por objetivos importantes. Viagens, mudanças e decisões que exigem coragem podem ganhar destaque. Entretanto, será necessário manter o foco e evitar atitudes impulsivas motivadas pela pressa de alcançar resultados. O Carro coloca sua vida em movimento decidido. Forças opostas podem ser conduzidas juntas quando você segura as rédeas com firmeza e clareza de destino.",
    advice:
      "Defina para onde quer ir e mantenha o olhar no horizonte — o impulso do ano favorece quem se posiciona.",
  },
  {
    id: 8,
    roman: "VIII",
    name: "A Força",
    imagePath: "/cards/08.jpg",
    keywords: ["Coragem", "Domínio emocional", "Gentileza"],
    storySummary: "Um ano em que a verdadeira potência nasce da calma, do afeto e da firmeza.",
    description:
      "Um ano regido pela Força pede coragem, equilíbrio emocional e perseverança. Algumas situações podem exigir paciência e maturidade, especialmente diante de desafios que não podem ser resolvidos imediatamente. É um período para fortalecer a autoestima, superar inseguranças e reconhecer a própria capacidade de resistência. Evite agir pela raiva ou tentar controlar tudo à força. Na tradição Rider-Waite-Smith, A Força revela o poder que não precisa gritar. É um ciclo de autoconfiança serena e superação pelo equilíbrio interior.",
    advice:
      "Acolha seus impulsos com paciência — sua suavidade consciente é mais forte do que qualquer pressa.",
  },
  {
    id: 9,
    roman: "IX",
    name: "O Eremita",
    imagePath: "/cards/09.jpg",
    keywords: ["Lucidez", "Recolhimento", "Autoconhecimento"],
    storySummary: "Um ano para buscar respostas próprias e iluminar o caminho passo a passo.",
    description:
      "Um ano regido pelo Eremita favorece reflexão, amadurecimento, estudos e autoconhecimento. Pode ser um período de desaceleração, no qual você sentirá necessidade de rever escolhas e compreender melhor seus objetivos. Nem tudo acontecerá na velocidade desejada, mas isso não significa estagnação. O ano pede paciência, profundidade e respeito pelo próprio processo. O Eremita convida a pausas restauradoras, amadurecimento e discernimento. A lanterna não mostra toda a estrada de uma vez, mas garante luz para o próximo passo.",
    advice:
      "Valorize sua própria companhia e filtre opiniões externas — a clareza que você procura já mora em você.",
  },
  {
    id: 10,
    roman: "X",
    name: "A Roda da Fortuna",
    imagePath: "/cards/10.jpg",
    keywords: ["Viradas", "Ciclos", "Oportunidades"],
    storySummary: "Um ano de giros inesperados, sincronicidades e portas que se abrem no tempo certo.",
    description:
      "Um ano regido pela Roda da Fortuna pode trazer mudanças inesperadas, encerramentos de ciclos e novas oportunidades. Situações que pareciam estagnadas podem começar a se movimentar. É um período que pede adaptação e abertura para o novo. Entretanto, não dependa exclusivamente da sorte: suas atitudes continuam sendo fundamentais para determinar como você atravessará essas mudanças. A Roda da Fortuna marca mudanças de fase e novos capítulos. Flexibilidade para acompanhar o ritmo da vida transforma imprevistos em oportunidades.",
    advice:
      "Abrace o movimento sem se apegar ao que já cumpriu seu papel — o eixo permanece firme mesmo quando a roda gira.",
  },
  {
    id: 11,
    roman: "XI",
    name: "A Justiça",
    imagePath: "/cards/11.jpg",
    keywords: ["Equilíbrio", "Verdade", "Responsabilidade"],
    storySummary: "Um ano de colheita justa, clareza nas decisões e acordos transparentes.",
    description:
      "Um ano regido pela Justiça pede responsabilidade, clareza e equilíbrio nas decisões. Questões relacionadas a documentos, contratos, acordos, trabalho e compromissos podem ganhar destaque. É um período para avaliar escolhas e assumir as consequências das próprias atitudes. A honestidade consigo e com os outros será fundamental. Evite decisões precipitadas e procure agir com imparcialidade. Na tradição Rider-Waite-Smith, A Justiça traz lucidez, retidão e ajuste de contas com o passado. Decisões ponderadas e contratos claros ganham força.",
    advice:
      "Seja honesta(o) consigo em primeiro lugar — o equilíbrio que você sustenta hoje constrói paz duradoura.",
  },
  {
    id: 12,
    roman: "XII",
    name: "O Enforcado",
    imagePath: "/cards/12.jpg",
    keywords: ["Perspectiva", "Pausa", "Ressignificação"],
    storySummary: "Um ano para olhar a vida por outro ângulo e descobrir sentido nas pausas.",
    description:
      "Um ano regido pelo Enforcado pode trazer pausas, revisões e mudanças de perspectiva. Algumas situações podem parecer temporariamente paralisadas, exigindo paciência e uma maneira diferente de enxergar os acontecimentos. É um período para abandonar expectativas irreais, rever prioridades e compreender o que precisa ser deixado para trás. Nem toda pausa representa perda de tempo; algumas são necessárias para amadurecer. O Enforcado pede soltura do controle rígido. Quando um caminho parece pausado, surge o espaço perfeito para uma virada profunda de percepção.",
    advice:
      "Em vez de forçar uma porta fechada, mude o ponto de vista — a revelação chega quando você solta a tensão.",
  },
  {
    id: 13,
    roman: "XIII",
    name: "A Morte",
    imagePath: "/cards/13.jpg",
    keywords: ["Transformação", "Encerramento", "Renascimento"],
    storySummary: "Um ano de renovação profunda: deixar ir o antigo para dar espaço ao novo.",
    description:
      "Um ano regido pela Morte representa encerramentos, transformações e renovação. Algumas situações, relações, hábitos ou padrões podem chegar ao fim para abrir espaço para novas possibilidades. É um período de desapego e reconstrução. Resistir às mudanças pode tornar o processo mais difícil, por isso será importante reconhecer aquilo que já não combina com a pessoa que você está se tornando. A Morte simboliza encerramentos naturais que liberam energia vital. Como a troca de pele, ela limpa o terreno para um ciclo mais autêntico nascer.",
    advice:
      "Despeça-se com gratidão do que já não cabe em quem você está se tornando — o sol volta a nascer no horizonte.",
  },
  {
    id: 14,
    roman: "XIV",
    name: "A Temperança",
    imagePath: "/cards/14.jpg",
    keywords: ["Harmonia", "Cura", "Alquimia"],
    storySummary: "Um ano de equilíbrio gentil, cura gradual e síntese entre diferentes mundos.",
    description:
      "Um ano regido pela Temperança pede equilíbrio, moderação e reorganização. É um período favorável para recuperar energias, cuidar das relações e encontrar maneiras mais saudáveis de lidar com os desafios. Algumas conquistas podem acontecer gradualmente, exigindo paciência e constância. Evite excessos e não tente apressar processos que precisam de tempo para amadurecer. A Temperança traz fluidez, moderação e reconciliação interna. As peças se encaixam no ritmo certo quando você combina paciência com presença.",
    advice:
      "Busque o caminho do meio e dosifique sua energia — a verdadeira transformação acontece na constância serena.",
  },
  {
    id: 15,
    roman: "XV",
    name: "O Diabo",
    imagePath: "/cards/15.jpg",
    keywords: ["Desejo", "Intensidade", "Libertação"],
    storySummary: "Um ano para reconhecer seus desejos, encarar apegos e recuperar sua autonomia.",
    description:
      "Um ano regido pelo Diabo coloca em evidência desejos, ambições, relações intensas e padrões de comportamento. Pode ser um período de questionamento sobre dependências emocionais, excessos e situações que limitam sua liberdade. Também é um momento para reconhecer sua força pessoal, trabalhar suas ambições e compreender melhor sua relação com prazer e poder. O cuidado está em não confundir intensidade com amor ou desejo com necessidade. O Diabo traz magnetismo, vitalidade e um convite honesto para observar onde você entrega seu poder. Ver as correntes de perto é o primeiro passo para soltá-las.",
    advice:
      "Canalize sua paixão de forma consciente e questione padrões repetitivos — sua liberdade está em suas mãos.",
  },
  {
    id: 16,
    roman: "XVI",
    name: "A Torre",
    imagePath: "/cards/16.jpg",
    keywords: ["Despertar", "Verdade", "Reconstrução"],
    storySummary: "Um ano de revelações libertadoras que abrem espaço para estruturas mais reais.",
    description:
      "Um ano regido pela Torre pode trazer revelações, mudanças inesperadas e desconstrução de situações que pareciam estáveis. Algumas verdades podem vir à tona, exigindo uma revisão de planos e prioridades. É um período para abandonar estruturas frágeis e reconstruir aquilo que realmente possui fundamento. Embora algumas mudanças possam ser desconfortáveis, elas também podem abrir espaço para uma vida mais coerente com seus valores. A Torre derruba apenas o que já estava frágil ou desalinhado. Embora intensa, sua luz traz alívio, autenticidade e chance de recomeçar sobre terreno firme.",
    advice:
      "Não tenha medo de verdades que chegam de repente — elas abrem espaço para uma vida muito mais honesta.",
  },
  {
    id: 17,
    roman: "XVII",
    name: "A Estrela",
    imagePath: "/cards/17.jpg",
    keywords: ["Esperança", "Inspiração", "Renovação"],
    storySummary: "Um ano luminoso de fé no caminho, cura suave e reconexão com seus sonhos.",
    description:
      "Um ano regido pela Estrela favorece renovação, esperança, criatividade e reconexão com os próprios sonhos. É um período para recuperar a confiança, investir em projetos pessoais e permitir-se enxergar novas possibilidades. As coisas podem acontecer de maneira gradual, exigindo paciência e fé no próprio processo. O desafio está em não viver apenas de expectativas: é preciso agir para construir aquilo que deseja. A Estrela traz alívio, clareza e confiança renovada no futuro. É um período de beleza sutil, autenticidade e alinhamento com o que faz sua alma respirar.",
    advice:
      "Mantenha o coração aberto e confie na sua própria luz — você está sendo guiada(o) para águas mais calmas.",
  },
  {
    id: 18,
    roman: "XVIII",
    name: "A Lua",
    imagePath: "/cards/18.jpg",
    keywords: ["Mistério", "Sonhos", "Sensibilidade"],
    storySummary: "Um ano de imaginação fértil, profundidade emocional e travessia intuitiva.",
    description:
      "Um ano regido pela Lua pede atenção ao mundo interior, às emoções e às situações que ainda não estão completamente esclarecidas. Pode ser um período de dúvidas, descobertas pessoais e necessidade de compreender melhor os próprios sentimentos. É favorável para atividades criativas, autoconhecimento e desenvolvimento da sensibilidade. Evite alimentar suposições, agir por insegurança ou tirar conclusões sem conhecer todos os fatos. A Lua ilumina o território dos sonhos, memórias e emoções sutis. Mesmo quando o caminho parece nebuloso, a sensibilidade apurada revela o que os olhos não veem.",
    advice:
      "Diferencie intuição de medo e dê tempo às coisas antes de concluir — a neblina se dissipa a cada passo.",
  },
  {
    id: 19,
    roman: "XIX",
    name: "O Sol",
    imagePath: "/cards/19.jpg",
    keywords: ["Alegria", "Clareza", "Vitalidade"],
    storySummary: "Um ano radiante de expansão, verdade simples e celebração da vida.",
    description:
      "Um ano regido pelo Sol favorece clareza, realizações, reconhecimento e momentos de alegria. Projetos podem ganhar visibilidade, relações podem se fortalecer e situações confusas podem finalmente encontrar esclarecimento. É um período para celebrar conquistas e confiar mais em si. O cuidado está no excesso de confiança, no orgulho e na necessidade de estar sempre no centro das atenções. O Sol traz calor, visibilidade e entusiasmo genuíno. Dúvidas se esclarecem e conquistas merecem ser celebradas de coração aberto.",
    advice:
      "Permita-se brilhar sem diminuir sua luz — simplicidade, gratidão e alegria multiplicam seus caminhos.",
  },
  {
    id: 20,
    roman: "XX",
    name: "O Julgamento",
    imagePath: "/cards/20.jpg",
    keywords: ["Chamado", "Despertar", "Renovação"],
    storySummary: "Um ano de virada de consciência, perdão e resposta a um novo chamado.",
    description:
      "Um ano regido pelo Julgamento representa despertar, revisões importantes e decisões que podem mudar a maneira como você enxerga sua trajetória. Assuntos do passado podem retornar para serem compreendidos ou resolvidos. É um período para reconhecer o próprio crescimento, abandonar antigas versões de si e tomar decisões mais alinhadas com seus objetivos. O ano pede responsabilidade, consciência e coragem para atender aos próprios chamados. O Julgamento anuncia um momento marcante de balanço e elevação. O passado é integrado com sabedoria para que você responda a uma nova fase da sua história.",
    advice:
      "Ouça o chamado que pede uma versão mais madura e livre de você — é tempo de atender com coragem.",
  },
  {
    id: 21,
    roman: "XXI",
    name: "O Mundo",
    imagePath: "/cards/21.jpg",
    keywords: ["Plenitude", "Conclusão", "Expansão"],
    storySummary: "Um ano de fechamento glorioso, integração e horizontes ampliados.",
    description:
      "Um ano regido pelo Mundo representa conclusão de ciclos, conquistas e expansão. É um período favorável para colher resultados de esforços anteriores, alcançar objetivos e reconhecer o quanto você evoluiu. Também pode favorecer viagens, estudos, novas experiências e ampliação de horizontes. O desafio está em não permanecer preso ao que já foi conquistado: celebrar os encerramentos também significa estar preparado para novos começos. O Mundo celebra a conclusão de grandes ciclos e a sensação de pertencimento. Projetos amadurecem, fronteiras se expandem e a jornada ganha sentido completo.",
    advice:
      "Reconheça o quanto você já caminhou e celebre suas conquistas — você está pronta(o) para um novo patamar.",
  },
  {
    id: 22,
    roman: "0 / XXII",
    name: "O Louco",
    imagePath: "/cards/22.jpg",
    keywords: ["Recomeço", "Liberdade", "Aventura"],
    storySummary: "Um ano de página em branco, leveza e coragem para viver o inédito.",
    description:
      "Um ano regido pelo Louco representa novos começos, descobertas e possibilidades inesperadas. É um período favorável para sair da zona de conforto, experimentar coisas diferentes e permitir-se viver experiências que antes pareciam distantes. Entretanto, cuidado com decisões impulsivas, promessas vazias e atitudes tomadas sem considerar as consequências. O ano pede coragem para começar, mas também consciência para escolher os caminhos. O Louco abre o baralho e inaugura um salto de confiança no novo. Livre de pesos antigos, este ciclo convida à curiosidade, espontaneidade e descoberta.",
    advice:
  "Dê espaço para o inesperado e caminhe com leveza — nem todo grande início precisa de garantias prévias.",
  },
] as const ;

export function getArcanoById(id: number): Arcano {
  const found = ARCANOS_ANUAIS.find((arcano) => arcano.id === id);
  if (!found) {
    throw new Error(`Arcano inválido: ${id}. Esperado valor entre 1 e 22.`);
  }
  return found;
}
