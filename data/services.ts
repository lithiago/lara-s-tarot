export type OracleCategory = "tarot" | "baralho-cigano" | "both";

export const ORACLE_LABELS: Record<OracleCategory, string> = {
  tarot: "Tarot",
  "baralho-cigano": "Baralho Cigano",
  both: "Tarot + Baralho Cigano",
};

export type ServiceTheme = "amor" | "prosperidade" | "ciclos" | "decisoes";

export const SERVICE_THEME_META: Record<
  ServiceTheme,
  { numeral: string; title: string; subtitle: string }
> = {
  amor: {
    numeral: "I",
    title: "Amor & Relacionamentos",
    subtitle: "Vínculos, sentimentos, encontros, escolhas afetivas e encerramentos.",
  },
  prosperidade: {
    numeral: "II",
    title: "Trabalho, Carreira & Prosperidade",
    subtitle: "Caminhos profissionais, finanças, bloqueios e oportunidades de expansão.",
  },
  ciclos: {
    numeral: "III",
    title: "Ciclos & Visão Geral",
    subtitle: "Panoramas do seu momento atual, do mês ou do ciclo anual.",
  },
  decisoes: {
    numeral: "IV",
    title: "Decisões & Perguntas Diretas",
    subtitle: "Clareza objetiva para escolhas pontuais e dúvidas do dia a dia.",
  },
};

export const SERVICE_THEME_ORDER: readonly ServiceTheme[] = [
  "amor",
  "prosperidade",
  "ciclos",
  "decisoes",
];

export type ServiceAction =
  | {
      type: "whatsapp";
      /** Template opcional com placeholders {arcano}, {year}, {service}. */
      messageTemplate?: string;
    }
  | {
      type: "external_booking";
      url: string;
    }
  | {
      type: "checkout";
      url: string;
    }
  | {
      type: "webhook_form";
      endpoint: string;
    };

export interface TarotService {
  id: string;
  oracle: OracleCategory;
  theme: ServiceTheme;
  title: string;
  description: string;
  format?: string;
  priceLabel?: string;
  featured?: boolean;
  ctaLabel?: string;
  action: ServiceAction;
}

/**
 * Catálogo escalável de leituras (Tarot, Baralho Cigano e ambos — editável pela taróloga).
 */
export const TAROT_SERVICES: readonly TarotService[] = [
  // I. Amor & Relacionamentos
  {
    id: "pergunta-avulsa",
    oracle: "both",
    theme: "decisoes",
    title: "Pergunta Avulsa",
    description:
      "Tiragem pontual e direta para uma dúvida específica em qualquer área da vida, unindo o olhar simbólico do Tarot à objetividade do Baralho Cigano.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    featured: true,
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "templo-de-afrodite",
    oracle: "both",
    theme: "amor",
    title: "Templo de Afrodite",
    description:
      "Leitura clássica de relacionamento que revela o que cada pessoa pensa, sente e deseja na conexão, além da tendência futura para o vínculo.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    featured: true,
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "templo-do-diabo",
    oracle: "both",
    theme: "amor",
    title: "Templo do Diabo",
    description:
      "Olhar sem filtros sobre química, desejo, intensidade, apegos e sombras presentes na relação — ideal para entender conexões magnéticas ou complexas.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "taca-do-amor",
    oracle: "both",
    theme: "amor",
    title: "Taça do Amor",
    description:
      "Tiragem voltada à sua energia afetiva atual: abertura para novos amores, bloqueios emocionais e o que favorece encontros mais saudáveis.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "conhecendo-o-outro",
    oracle: "both",
    theme: "amor",
    title: "Conhecendo o Outro",
    description:
      "Para quando alguém entrou recentemente na sua vida: mostra intenções reais, postura afetiva, compatibilidade e o que observar com atenção.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "ficar-ou-partir",
    oracle: "both",
    theme: "amor",
    title: "Ficar ou Partir?",
    description:
      "Comparação clara entre permanecer na relação ou seguir um novo caminho, iluminando prós, desgastes e o conselho das cartas para sua decisão.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "reconciliacao",
    oracle: "both",
    theme: "amor",
    title: "Reconciliação",
    description:
      "Avalia se há abertura real para reaproximação, o que precisa ser transformado de ambos os lados e quais seriam os cenários de um recomeço.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "tiragem-do-ex",
    oracle: "both",
    theme: "amor",
    title: "Tiragem do Ex",
    description:
      "Revela como a outra pessoa enxerga o término hoje, o que ainda ressoa entre vocês e qual postura preserva melhor a sua paz emocional.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "leitura-afetiva-baralho-cigano",
    oracle: "baralho-cigano",
    theme: "amor",
    title: "Leitura Afetiva & Caminhos",
    description:
      "Olhar objetivo e direto do Baralho Cigano sobre a dinâmica do relacionamento, atitudes concretas e movimentos próximos na vida amorosa.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },

  // II. Trabalho, Carreira & Prosperidade
  {
    id: "portais-da-prosperidade",
    oracle: "both",
    theme: "prosperidade",
    title: "Portais da Prosperidade",
    description:
      "Mapeia sua relação com abundância e dinheiro, identificando bloqueios ocultos, oportunidades de ganho e passos práticos para destravar seus caminhos.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    featured: true,
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "area-profissional",
    oracle: "both",
    theme: "prosperidade",
    title: "Área Profissional",
    description:
      "Visão completa sobre trabalho, ambiente profissional, possibilidades de crescimento, mudanças de rumo e decisões de carreira.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "leitura-carreira-tarot",
    oracle: "tarot",
    theme: "prosperidade",
    title: "Leitura para Carreira no Tarot",
    description:
      "Aprofundamento simbólico sobre propósito profissional, talentos em destaque, desafios do momento e próximos passos na sua trajetória.",
    format: "Resposta em áudio no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "leitura-financeira-tarot",
    oracle: "tarot",
    theme: "prosperidade",
    title: "Leitura para Energia Financeira no Tarot",
    description:
      "Analisa o fluxo atual das suas finanças, alertas sobre gastos ou escolhas arriscadas e onde concentrar energia para construir estabilidade.",
    format: "Resposta em áudio no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },

  // III. Ciclos & Visão Geral
  {
    id: "aprofundamento-arcano-anual",
    oracle: "tarot",
    theme: "ciclos",
    title: "Leitura Completa do Arcano Anual",
    description:
      "Um mergulho profundo nas energias do seu ciclo anual: amor, trabalho, desafios e conselhos a partir do seu Arcano Anual e cartas complementares.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    featured: true,
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "energia-mensal-tarot",
    oracle: "tarot",
    theme: "ciclos",
    title: "Energia Mensal no Tarot",
    description:
      "Panorama das tendências, aprendizados e cuidados para o seu próximo mês, ajudando você a se preparar com consciência para o que se aproxima.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "leitura-geral-tarot",
    oracle: "tarot",
    theme: "ciclos",
    title: "Leitura Geral no Tarot",
    description:
      "Visão abrangente do seu momento de vida sem tema fixo, trazendo à tona o que mais pede atenção, equilíbrio e movimento agora.",
    format: "Resposta em áudio no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "leitura-geral-baralho-cigano",
    oracle: "baralho-cigano",
    theme: "ciclos",
    title: "Leitura Geral no Baralho Cigano",
    description:
      "Leitura prática e objetiva sobre acontecimentos próximos, pessoas ao redor e movimentos cotidianos nas principais áreas da sua vida.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },

  // IV. Decisões & Perguntas Diretas
  {
    id: "devo-fazer-isso",
    oracle: "both",
    theme: "decisoes",
    title: "Devo fazer isso?",
    description:
      "Tiragem focada em uma escolha específica: mostra os desdobramentos prováveis de agir ou aguardar, os riscos envolvidos e o conselho dos dois baralhos.",
    format: "Áudio + fotos da tiragem no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
  {
    id: "pergunta-objetiva-baralho-cigano",
    oracle: "baralho-cigano",
    theme: "decisoes",
    title: "Pergunta Objetiva no Baralho Cigano",
    description:
      "Resposta direta e clara para uma dúvida pontual sobre trabalho, finanças, vínculos ou situações imediatas do dia a dia.",
    format: "Resposta em áudio no WhatsApp",
    priceLabel: "Sob consulta",
    ctaLabel: "Conversar no WhatsApp",
    action: { type: "whatsapp" },
  },
];
