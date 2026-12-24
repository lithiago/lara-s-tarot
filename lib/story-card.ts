import { siteConfig } from "@/config/site";
import type { Arcano } from "@/data/arcanos";
import type { ArcanoMode } from "@/lib/arcano";

export type StoryCardMode = ArcanoMode | "diaria";

export interface StoryCardOptions {
  arcano: Arcano;
  mode?: StoryCardMode;
  year?: number;
  dateLabel?: string;
  visitorName?: string;
  partnerName?: string;
  summaryOverride?: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Não foi possível carregar a imagem: ${src}`));
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3
): number {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      currentLine = candidate;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);

  const visibleLines = lines.slice(0, maxLines);
  visibleLines.forEach((line, index) => {
    ctx.fillText(line, centerX, startY + index * lineHeight);
  });

  return startY + visibleLines.length * lineHeight;
}

/**
 * Gera um PNG 1080x1920 (9:16) pronto para Instagram Stories / WhatsApp Status,
 * integrando a identidade lilás/roxo da taróloga com o passe-partout clássico do RWS.
 */
export async function generateStoryCardBlob({
  arcano,
  mode = "anual",
  year = siteConfig.campaignYear,
  dateLabel,
  visitorName,
  partnerName,
  summaryOverride,
}: StoryCardOptions): Promise<Blob> {
  if (typeof document !== "undefined" && "fonts" in document) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Contexto Canvas 2D indisponível neste navegador.");
  }

  // Fundo em gradiente suave baseado na paleta da taróloga
  const bgGradient = ctx.createLinearGradient(0, 0, width, height);
  bgGradient.addColorStop(0, "#faf7fc");
  bgGradient.addColorStop(0.55, "#efe7f4");
  bgGradient.addColorStop(1, "#dacde2");
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);

  // Halo sutil atrás da carta
  const radialGlow = ctx.createRadialGradient(
    width / 2,
    850,
    80,
    width / 2,
    850,
    560
  );
  radialGlow.addColorStop(0, "rgba(155, 120, 169, 0.22)");
  radialGlow.addColorStop(1, "rgba(155, 120, 169, 0)");
  ctx.fillStyle = radialGlow;
  ctx.fillRect(0, 0, width, height);

  // Moldura externa editorial delicada
  ctx.strokeStyle = "rgba(155, 120, 169, 0.45)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 48, 48, width - 96, height - 96, 36);
  ctx.stroke();

  // Topo: selo do modo e assinatura/data opcional
  const headerBadge =
    mode === "diaria"
      ? "✦  MINHA CARTA DIÁRIA  ✦"
      : mode === "pessoal"
        ? "✦  MEU ARCANO PESSOAL  ✦"
        : mode === "casal"
          ? "✦  NOSSO ARCANO DE CASAL  ✦"
          : `✦  MEU ARCANO ANUAL  •  ${year}  ✦`;

  const cleanName1 = visitorName?.trim() ?? "";
  const cleanName2 = partnerName?.trim() ?? "";
  let subtitleText = "";
  if (mode === "diaria") {
    subtitleText = dateLabel?.trim() ?? "";
  } else if (mode === "casal") {
    if (cleanName1 && cleanName2) {
      subtitleText = `${cleanName1} & ${cleanName2}`;
    } else if (cleanName1 || cleanName2) {
      subtitleText = cleanName1 || cleanName2;
    }
  } else if (cleanName1) {
    subtitleText = `de ${cleanName1}`;
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#9b78a9";
  ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(headerBadge, width / 2, 168);

  if (subtitleText) {
    ctx.fillStyle = "#632877";
    ctx.font = 'italic 500 44px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(subtitleText, width / 2, 232);
  }

  // Passe-partout clássico RWS sem sombra exagerada (acabamento editorial limpo)
  const cardImg = await loadImage(arcano.imagePath);
  const frameWidth = 576;
  const frameHeight = 936;
  const frameX = (width - frameWidth) / 2;
  const frameY = subtitleText ? 290 : 256;

  ctx.fillStyle = "#f6f0e4";
  drawRoundedRect(ctx, frameX, frameY, frameWidth, frameHeight, 26);
  ctx.fill();

  // Filete dourado envelhecido ao redor do passe-partout
  ctx.strokeStyle = "#c8b48a";
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, frameX, frameY, frameWidth, frameHeight, 26);
  ctx.stroke();

  // Filete interno sutil
  ctx.strokeStyle = "rgba(200, 180, 138, 0.55)";
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, frameX + 14, frameY + 14, frameWidth - 28, frameHeight - 28, 18);
  ctx.stroke();

  // Imagem original da carta preservada sem distorção (contain)
  const innerPad = 34;
  const availW = frameWidth - innerPad * 2;
  const availH = frameHeight - innerPad * 2;
  const imgRatio = cardImg.width / cardImg.height;
  const boxRatio = availW / availH;

  let drawW = availW;
  let drawH = availH;
  if (imgRatio > boxRatio) {
    drawH = availW / imgRatio;
  } else {
    drawW = availH * imgRatio;
  }
  const drawX = frameX + (frameWidth - drawW) / 2;
  const drawY = frameY + (frameHeight - drawH) / 2;

  ctx.save();
  drawRoundedRect(ctx, drawX, drawY, drawW, drawH, 10);
  ctx.clip();
  ctx.drawImage(cardImg, drawX, drawY, drawW, drawH);
  ctx.restore();

  // Título do Arcano
  const titleBaseY = frameY + frameHeight + 88;
  ctx.fillStyle = "#9b78a9";
  ctx.font = '600 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`ARCANO ${arcano.roman}`, width / 2, titleBaseY);

  ctx.fillStyle = "#632877";
  ctx.font = '700 78px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(arcano.name, width / 2, titleBaseY + 76);

  // Palavras-chave
  ctx.fillStyle = "#5d4866";
  ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(arcano.keywords.join("  •  "), width / 2, titleBaseY + 132);

  // Frase-resumo curta
  const summaryText = summaryOverride ?? arcano.storySummary;
  ctx.fillStyle = "#2b1633";
  ctx.font =
    mode === "diaria"
      ? '400 29px "Plus Jakarta Sans", system-ui, sans-serif'
      : '400 32px "Plus Jakarta Sans", system-ui, sans-serif';
  drawWrappedText(
    ctx,
    `“${summaryText}”`,
    width / 2,
    titleBaseY + 190,
    840,
    42,
    mode === "diaria" ? 4 : 3
  );

  // Rodapé com marca da taróloga
  ctx.strokeStyle = "rgba(155, 120, 169, 0.4)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(340, 1700);
  ctx.lineTo(width - 340, 1700);
  ctx.stroke();

  ctx.fillStyle = "#632877";
  ctx.font = '600 34px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(siteConfig.instagramHandle, width / 2, 1764);

  ctx.fillStyle = "#5d4866";
  ctx.font = '400 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    `Descubra o seu em ${siteConfig.domainLabel}`,
    width / 2,
    1812
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Não foi possível gerar o arquivo de imagem."));
        return;
      }
      resolve(blob);
    }, "image/png");
  });
}

export async function shareOrDownloadStoryCard(
  options: StoryCardOptions
): Promise<"share" | "download"> {
  const blob = await generateStoryCardBlob(options);
  const safeSlug = options.arcano.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-");
  const mode = options.mode ?? "anual";
  const year = options.year ?? siteConfig.campaignYear;
  const modeSlug =
    mode === "diaria"
      ? "carta-diaria"
      : mode === "pessoal"
        ? "arcano-pessoal"
        : mode === "casal"
          ? "arcano-casal"
          : `arcano-anual-${year}`;
  const filename = `${modeSlug}-${safeSlug}.png`;
  const file = new File([blob], filename, { type: "image/png" });

  const shareTitle =
    mode === "diaria"
      ? `Minha Carta Diária: ${options.arcano.name}`
      : mode === "pessoal"
        ? `Meu Arcano Pessoal: ${options.arcano.name}`
        : mode === "casal"
          ? `Nosso Arcano de Casal: ${options.arcano.name}`
          : `Meu Arcano Anual de ${year}: ${options.arcano.name}`;

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    typeof navigator.canShare === "function" &&
    navigator.canShare({ files: [file] })
  ) {
    await navigator.share({
      title: shareTitle,
      text: `${shareTitle} (${siteConfig.instagramHandle})`,
      files: [file],
    });
    return "share";
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return "download";
}
