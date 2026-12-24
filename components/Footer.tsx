import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  const cleanPhone = siteConfig.whatsappNumber.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${cleanPhone}`;

  return (
    <footer className="border-t border-brand-muted/25 bg-surface-page py-12 text-center text-xs text-ink-secondary">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-6 sm:px-8">
        <Image
          src="/theme/celestial-sun.png"
          alt=""
          width={40}
          height={41}
          className="h-9 w-9 object-contain opacity-90"
        />

        <p className="font-display text-2xl font-medium text-brand-primary">
          {siteConfig.brandName}
        </p>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] tracking-[0.14em] uppercase"
        >
          <Link
            href="/"
            className="text-ink-secondary transition-colors hover:text-brand-primary"
          >
            Início
          </Link>
          <Link
            href="/carta-diaria"
            className="text-ink-secondary transition-colors hover:text-brand-primary"
          >
            Carta Diária
          </Link>
          <Link
            href="/arcanos"
            className="text-ink-secondary transition-colors hover:text-brand-primary"
          >
            Arcanos
          </Link>
          <Link
            href="/arcanos#guia-arcanos"
            className="text-ink-secondary transition-colors hover:text-brand-primary"
          >
            Guia dos 22 Arcanos
          </Link>
          <Link
            href="/leituras"
            className="text-ink-secondary transition-colors hover:text-brand-primary"
          >
            Leituras
          </Link>
        </nav>

        <div className="flex items-center gap-5 text-xs tracking-[0.12em] uppercase">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-primary transition-opacity hover:opacity-75"
          >
            {siteConfig.instagramHandle}
          </a>
          <span aria-hidden="true" className="text-brand-muted">
            ✦
          </span>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-primary transition-opacity hover:opacity-75"
          >
            WhatsApp
          </a>
        </div>

        <p className="mt-2 max-w-md text-[11px] leading-relaxed text-ink-secondary/80">
          Cartas clássicas do baralho Rider-Waite-Smith (Pamela Colman Smith,
          1909 — domínio público).
        </p>
      </div>
    </footer>
  );
}
