import { siteConfig } from "@/config/site";
import type { TarotService } from "@/data/services";
import { automationHooks, type ArcanoEventContext } from "@/lib/automation-hooks";

export function buildWhatsAppMessage(
  service: TarotService,
  context?: ArcanoEventContext
): string {
  if (service.action.type === "whatsapp" && service.action.messageTemplate) {
    return service.action.messageTemplate
      .replaceAll("{service}", service.title)
      .replaceAll("{arcano}", context?.arcano.name ?? "")
      .replaceAll("{year}", String(context?.year ?? siteConfig.campaignYear));
  }

  if (context) {
    const greeting = context.visitorName
      ? `Olá! Me chamo ${context.visitorName}.`
      : "Olá!";
    return `${greeting} Descobri que meu Arcano Anual de ${context.year} é ${context.arcano.name} (${context.arcano.roman}) na sua plataforma e gostaria de saber mais sobre "${service.title}".`;
  }

  return `Olá! Vim pela sua plataforma de Arcano Anual e gostaria de saber mais sobre "${service.title}".`;
}

export function buildWhatsAppUrl(
  service: TarotService,
  context?: ArcanoEventContext
): string {
  const cleanPhone = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = buildWhatsAppMessage(service, context);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

/**
 * Resolve o link de destino para a ação de um serviço.
 * Centraliza o comportamento para que futuras automações (booking, checkout,
 * webhook_form) possam ser plugadas sem alterar a UI da vitrine.
 */
export function resolveServiceHref(
  service: TarotService,
  context?: ArcanoEventContext
): string {
  switch (service.action.type) {
    case "whatsapp":
      return buildWhatsAppUrl(service, context);
    case "external_booking":
    case "checkout":
      return service.action.url;
    case "webhook_form":
      return service.action.endpoint;
  }
}

export function trackServiceSelection(
  service: TarotService,
  context?: ArcanoEventContext
): void {
  automationHooks.onServiceSelected({ service, context });
}
