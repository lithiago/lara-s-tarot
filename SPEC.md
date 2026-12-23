# Especificação — Plataforma Arcano Anual & Vitrine de Tarot

## 1. Visão Geral, Objetivos e Escopo

### 1.1 Propósito
Criar uma plataforma web **100% gratuita**, leve e temática focada no produto festivo anual da comunidade de tarólogos: a descoberta do **Arcano Anual**. O objetivo principal é gerar alcance orgânico e compartilhamento nas redes sociais para alavancar o público da taróloga, conduzindo naturalmente os visitantes à **vitrine de serviços** dela.

### 1.2 Público-alvo
- Pessoas interessadas em tarot, autoconhecimento e rituais de virada de ano (alcançadas via Instagram, WhatsApp ou indicação de amigos).
- Clientes recorrentes da taróloga que renovam o cálculo do Arcano Anual a cada ano.

### 1.3 Escopo da v1 (MVP)
**Incluso na v1:**
- Calculadora automática do **Arcano Anual** (com opção discreta de trocar o ano além do ano padrão da campanha).
- Exibição do resultado com a **imagem clássica da carta (Rider-Waite-Smith, 1909)** e a **descrição estruturada** (espaço pronto para os textos da taróloga).
- **Gerador de card visual para Stories (9:16)** pronto para baixar/compartilhar, levando a marca/`@` da taróloga.
- **Vitrine de serviços** como seção secundária, com CTA direto para o **WhatsApp** já levando mensagem pré-preenchida (serviço + Arcano Anual calculado).
- **Pontos de extensão no código** (interfaces/hooks isolados) para conectar futuras automações de serviços sem refatorar a interface.
- Design responsivo (mobile-first).

**Fora da v1 (Futuro):**
- Autenticação/login de usuários ou painel administrativo (CMS/banco de dados).
- Pagamento online integrado e agendamento automático por calendário.
- Envio automatizado de resultados por e-mail ou API oficial do WhatsApp.
- Outras tiragens interativas (ex.: carta do dia, tiragem de 3 cartas).

---

## 2. Regras de Negócio — Calculadora do Arcano Anual

### 2.1 Entradas e Validações
- **Nome (`name`):** opcional, texto livre até 40 caracteres (usado para personalizar a exibição e o card de Stories).
- **Dia (`day`):** obrigatório, inteiro de `1` a `31`, validado conforme o mês escolhido (bloqueia datas inválidas como `30/02` ou `31/04`; permite `29/02`).
- **Mês (`month`):** obrigatório, inteiro de `1` a `12`.
- **Ano de referência (`year`):** pré-preenchido com `CAMPAIGN_YEAR` (ex.: `2027`), com opção discreta de edição (anos de 4 dígitos entre `1900` e `2100`).

### 2.2 Algoritmo de Cálculo
1. Formata-se a data de referência como `DD`, `MM` e `AAAA`.
2. Somam-se individualmente todos os algarismos:
   - `S0 = soma_digitos(DD) + soma_digitos(MM) + soma_digitos(AAAA)`
3. **Regra do limiar `22`:**
   - Enquanto o resultado for `> 22`, substitui-se pela soma dos seus próprios algarismos.
   - Se o resultado for `<= 22`, esse é o número do Arcano Anual (o `22` não é reduzido).
4. A função retorna o número final (`1..22`) e o passo a passo do cálculo (ex.: `0+9+0+4+2+0+2+7 = 24 -> 2+4 = 6`).

### 2.3 Casos de Teste de Referência
| Data (`DD/MM/AAAA`) | Soma inicial | Regra `> 22` | Arcano Final |
| :--- | :--- | :--- | :--- |
| `09/04/2027` | `0+9+0+4+2+0+2+7 = 24` | `2+4 = 6` | **6 — Os Enamorados** |
| `09/03/2026` | `0+9+0+3+2+0+2+6 = 22` | Mantém `22` | **22 — O Louco** |
| `01/01/2027` | `0+1+0+1+2+0+2+7 = 13` | Mantém `13` | **13 — A Morte** |
| `29/09/2027` | `2+9+0+9+2+0+2+7 = 31` | `3+1 = 4` | **4 — O Imperador** |

### 2.4 Mapeamento dos 22 Arcanos Maiores (Rider-Waite-Smith)
| Nº | Romano | Nome (PT-BR) | Nº | Romano | Nome (PT-BR) |
| :-: | :-: | :--- | :-: | :-: | :--- |
| 1 | I | O Mago | 12 | XII | O Enforcado |
| 2 | II | A Sacerdotisa | 13 | XIII | A Morte |
| 3 | III | A Imperatriz | 14 | XIV | A Temperança |
| 4 | IV | O Imperador | 15 | XV | O Diabo |
| 5 | V | O Hierofante | 16 | XVI | A Torre |
| 6 | VI | Os Enamorados | 17 | XVII | A Estrela |
| 7 | VII | O Carro | 18 | XVIII | A Lua |
| 8 | VIII | A Força *(RWS)* | 19 | XIX | O Sol |
| 9 | IX | O Eremita | 20 | XX | O Julgamento |
| 10 | X | A Roda da Fortuna | 21 | XXI | O Mundo |
| 11 | XI | A Justiça *(RWS)* | 22 | 0 / XXII | O Louco |

---

## 3. Jornada do Usuário & Funcionalidades

### 3.1 Estrutura da Página (Single-Page Fluida)
1. **Cabeçalho minimalista:**
   - Nome/marca da taróloga, atalho discreto para **"Serviços"** (scroll suave) e link para o Instagram.
2. **Bloco 1 — Hero + Calculadora do Arcano Anual (Foco Principal):**
   - Título da campanha (ex.: *"Descubra seu Arcano Anual de 2027"*) e breve convite.
   - Formulário compacto: **Nome** (opcional) + **Dia** + **Mês** + seletor discreto de **Ano** (padrão `CAMPAIGN_YEAR`).
   - Botão principal: **"Revelar meu Arcano Anual"**.
3. **Bloco 2 — Revelação do Resultado:**
   - Exibido após o cálculo com transição suave de revelação da carta.
   - Mostra a **carta clássica RWS** emoldurada, **número romano + nome do Arcano**, ano consultado, passo a passo discreto do cálculo e a **descrição estruturada** (palavras-chave, texto principal e conselho do ano — preenchidos pela taróloga).
   - Ações imediatas:
     - **Compartilhar / Baixar para Stories (9:16)** *(CTA principal de alcance)*.
     - **Aprofundar meu ano com a taróloga** *(rola até a vitrine ou abre WhatsApp já mencionando o Arcano)*.
     - **Calcular outra data**.
4. **Bloco 3 — Vitrine de Serviços (Seção Secundária):**
   - Breve apresentação da taróloga (mini bio + foto opcional).
   - Cards de serviços/tiragens com título, descrição curta, formato/duração (opcional), valor (opcional) e botão de ação.
   - **Integração com WhatsApp (mensagem dinâmica):**
     - Com Arcano calculado: *"Olá! Descobri que meu Arcano Anual de [Ano] é [Nome do Arcano] na sua plataforma e gostaria de saber mais sobre [Nome do Serviço]."*
     - Sem Arcano calculado: *"Olá! Vim pela sua plataforma de Arcano Anual e gostaria de saber mais sobre [Nome do Serviço]."*
5. **Rodapé:**
   - `@` da taróloga, links de contato (Instagram/WhatsApp) e nota discreta de crédito ao baralho Rider-Waite-Smith (1909, domínio público).

### 3.2 Gerador de Card para Stories (9:16)
- **Formato:** imagem PNG `1080 × 1920 px` gerada 100% no cliente (HTML5 Canvas), instantânea e sem custo de servidor.
- **Composição:**
  - Fundo e tipografia na paleta da taróloga (`#dacde2`, `#9b78a9`, `#632877`).
  - Topo: `"Meu Arcano Anual • [Ano]"` (e o nome do visitante, se informado).
  - Centro: imagem clássica RWS preservada em moldura passe-partout.
  - Abaixo da carta: número romano + nome do Arcano + frase-resumo curta (1–2 linhas) definida pela taróloga.
  - Rodapé: `@tarologa` + convite sutil `"Descubra o seu em [domínio]"`.
- **Compartilhamento mobile:** usa `navigator.share` (Web Share API) quando o dispositivo suportar envio de arquivos, com fallback automático para download do PNG.

---

## 4. Direção Visual & Design System

### 4.1 Conceito Visual
**Contemporâneo com alma clássica:**
- Todo o entorno, navegação, textos e vitrine seguem a **identidade visual da taróloga** (base clara, arejada e elegante em tons lilás/roxo).
- As ilustrações originais do baralho **Rider-Waite-Smith (1909)** são **preservadas integralmente** (sem filtros que distorçam as cores originais).
- Os componentes diretamente ligados à carta (moldura de revelação e card de Stories) atuam como **ponte visual** entre o clássico e a identidade da taróloga.

### 4.2 Paleta de Cores (Tokens CSS)
**Cores oficiais da taróloga:**
- `--brand-primary`: `#632877` *(Roxo Intenso — títulos principais, botões primários, estados ativos)*
- `--brand-muted`: `#9b78a9` *(Lilás Apagado — bordas sutis, subtítulos, badges e ornamentos)*
- `--brand-soft`: `#dacde2` *(Lilás Claro — superfícies suaves, destaques de seção e cartões)*

**Neutros de suporte (base clara e contraste WCAG AA+):**
- `--surface-page`: `#faf7fc` *(off-white lavanda suave — fundo principal da página)*
- `--surface-card`: `#ffffff` *(superfície limpa para formulário e cards de serviço)*
- `--ink-primary`: `#2b1633` *(ameixa escuro — texto principal)*
- `--ink-secondary`: `#5d4866` *(ameixa acinzentado — textos de apoio e legendas)*

**Ponte com o baralho clássico RWS (moldura da carta e card de Stories):**
- `--rws-mat`: `#f6f0e4` *(marfim/pergaminho quente — passe-partout ao redor da carta)*
- `--rws-border`: `#c8b48a` *(ouro envelhecido sutil — filete fino da moldura clássica)*

### 4.3 Tipografia (via `next/font/google`)
- **Títulos & Nomes dos Arcanos (Display):** `Cormorant Garamond`
- **Interface, Formulários & Corpo de Texto:** `Plus Jakarta Sans`

### 4.4 Composição, Movimento e Responsividade
- Bordas finas (`1px`), sombras sutis tingidas de roxo/lilás e micro-ornamentos discretos.
- Animação suave na revelação da carta, respeitando `prefers-reduced-motion`.
- Layout **mobile-first**, otimizado para abertura dentro dos navegadores internos do Instagram e WhatsApp.

---

## 5. Arquitetura Técnica, Dados & Pontos de Extensão

### 5.1 Stack & Execução
- **Framework:** Next.js `16.5.3` (App Router) + React `19.3` + TypeScript `5`.
- **Estilização:** Tailwind CSS `4.3` com tokens de design em `app/globals.css`.
- **Infraestrutura na v1:** 100% estático/client-side (sem banco de dados ou API externa obrigatória).

### 5.2 Estrutura de Pastas
```text
app/
  layout.tsx             # Fontes Google, metadata SEO/OpenGraph
  globals.css            # Tokens da paleta da taróloga e ponte RWS
  page.tsx               # Página principal (Hero/Calculadora + Resultado + Vitrine)
config/
  site.ts                # Marca, @instagram, WhatsApp, domínio, bio e CAMPAIGN_YEAR
data/
  arcanos.ts             # 22 Arcanos Maiores (estrutura pronta para textos da taróloga)
  services.ts            # Lista de serviços/tiragens da vitrine
lib/
  arcano.ts              # Validação de data + cálculo do Arcano Anual (função pura)
  story-card.ts          # Geração do PNG 1080x1920 via Canvas + Web Share/download
  service-actions.ts     # Dispatcher extensível de CTAs dos serviços
  automation-hooks.ts    # Hooks de eventos (no-op na v1, prontos para automações)
components/
  Header.tsx
  ArcanoCalculator.tsx
  ArcanoResult.tsx
  RwsCardFrame.tsx       # Moldura passe-partout clássica (ponte visual com o RWS)
  StoryShareButton.tsx
  ServiceShowcase.tsx
  Footer.tsx
public/
  cards/                 # 22 cartas clássicas Rider-Waite-Smith (01.jpg ... 22.jpg)
```

### 5.3 Modelo de Dados
- **`Arcano` (`data/arcanos.ts`):** `id` (`1..22`), `roman`, `name`, `imagePath`, `keywords: string[]`, `storySummary: string`, `description: string`, `advice: string`.
- **`TarotService` (`data/services.ts`):** `id`, `title`, `description`, `format?`, `priceLabel?`, `featured?`, `action: ServiceAction`.

### 5.4 Pontos de Extensão ("Lacunas" para Automações Futuras)
1. **Ações de serviço desacopladas (`lib/service-actions.ts`):** na v1 usa `{ type: "whatsapp", messageTemplate? }`, mas o contrato já prevê tipos futuros (`"external_booking"`, `"checkout"`, `"webhook_form"`) resolvidos por um único dispatcher sem refatorar a UI.
2. **Hooks de ciclo de vida (`lib/automation-hooks.ts`):** funções no-op na v1 (`onArcanoCalculated`, `onStoryShared`, `onServiceSelected`), prontas para plugar analytics ou webhooks (n8n, Make, Zapier, CRM).
3. **Renovação anual em 1 linha:** alterar `campaignYear` em `config/site.ts`.

---

## 6. Critérios de Aceite & Pendências de Conteúdo

### 6.1 Critérios de Aceite (Definition of Done — v1)
- **Cálculo exato:** função `calculateAnnualArcana` validada com testes unitários cobrindo `09/04/2027 -> 6`, `09/03/2026 -> 22`, `29/02`, bloqueio de datas inválidas (`30/02`, `31/04`) e troca manual de ano.
- **Cartas RWS corretas:** todas as 22 cartas clássicas Rider-Waite-Smith (1909) servidas localmente em `public/cards/` sem distorção, respeitando `8 = A Força`, `11 = A Justiça` e `22 = O Louco`.
- **Card para Stories funcional:** geração de PNG `1080 x 1920 px` com a carta RWS, nome opcional, ano, título do Arcano, frase-resumo e `@` da taróloga — via Web Share API no mobile e download direto como fallback.
- **Vitrine conectada ao WhatsApp:** cada serviço abre o WhatsApp com mensagem dinâmica pré-preenchida (incluindo o Arcano Anual quando já calculado).
- **Identidade visual fiel:** base clara derivada da paleta da taróloga (`#632877`, `#9b78a9`, `#dacde2`) com moldura passe-partout clássica em diálogo com o baralho RWS, responsiva em mobile e desktop.
- **Qualidade técnica:** `npm run lint` e `npm run build` passando sem erros.

### 6.2 Checklist de Conteúdo da Taróloga (editável nos arquivos de dados)
- [ ] Nome da marca / taróloga e mini bio (`config/site.ts`)
- [ ] `@` do Instagram, número do WhatsApp (com DDI/DDD) e domínio final (`config/site.ts`)
- [ ] Ano padrão da campanha (`campaignYear` em `config/site.ts`)
- [ ] Textos dos 22 Arcanos Maiores (`keywords`, `storySummary`, `description`, `advice` em `data/arcanos.ts`)
- [ ] Lista definitiva de serviços da vitrine (`data/services.ts`)
