import { siteConfig } from "@/config/site";
import { ORACLE_LABELS, type TarotService } from "@/data/services";

export function buildServiceWhatsAppMessage(service: TarotService): string {
  if (service.whatsappMessage) {
    return service.whatsappMessage;
  }

  const oracleLabel = ORACLE_LABELS[service.oracle];
  return `Olá! Vim pelo site ${siteConfig.brandName} e gostaria de saber mais sobre a leitura "${service.title}" (${oracleLabel}).`;
}

export function buildServiceWhatsAppUrl(service: TarotService): string {
  const cleanPhone = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = buildServiceWhatsAppMessage(service);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
