import { siteConfig } from "@/config/site";
import { ARCANOS_ANUAIS, type Arcano } from "@/data/arcanos";

/**
 * Retorna a URL pública canônica do site sem barra final.
 * Permite sobrescrever via NEXT_PUBLIC_SITE_URL quando houver domínio próprio.
 */
export function getSiteUrl(): string {
  const raw = (
    process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.domainLabel
  ).trim();
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, "");
}

export function absoluteUrl(path: string = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") {
    return base;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function slugifyArcanoName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getArcanoSlug(arcano: Pick<Arcano, "name">): string {
  return slugifyArcanoName(arcano.name);
}

export function getArcanoPath(arcano: Pick<Arcano, "name">): string {
  return `/arcanos/${getArcanoSlug(arcano)}`;
}

export function getArcanoBySlug(slug: string): Arcano | undefined {
  const normalized = slug.trim().toLowerCase();
  return ARCANOS_ANUAIS.find(
    (arcano) => getArcanoSlug(arcano) === normalized
  );
}

export function getAdjacentArcanos(arcanoId: number): {
  previous: Arcano;
  next: Arcano;
} {
  const index = ARCANOS_ANUAIS.findIndex((arcano) => arcano.id === arcanoId);
  const safeIndex = index >= 0 ? index : 0;
  const total = ARCANOS_ANUAIS.length;
  const previous = ARCANOS_ANUAIS[(safeIndex - 1 + total) % total];
  const next = ARCANOS_ANUAIS[(safeIndex + 1) % total];
  return { previous, next };
}

export function getWhatsappUrl(message?: string): string {
  const cleanPhone = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!message) {
    return `https://wa.me/${cleanPhone}`;
  }
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
