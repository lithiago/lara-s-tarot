"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

const NAV_ITEMS = [
  { href: "/", label: "Início" },
  { href: "/carta-diaria", label: "Carta Diária" },
  { href: "/arcanos", label: "Seus Arcanos" },
  { href: "/leituras", label: "Leituras" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-brand-muted/25 bg-surface-page/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex shrink-0 items-center gap-2 text-brand-primary transition-opacity hover:opacity-80"
        >
          <Image
            src="/theme/celestial-sun.png"
            alt=""
            width={32}
            height={33}
            className="h-7 w-7 shrink-0 object-contain"
          />
          <span className="whitespace-nowrap font-display text-xl font-medium tracking-wide sm:text-2xl">
            {siteConfig.brandName}
          </span>
        </Link>

        {/* Navegação desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-xs font-medium tracking-[0.14em] uppercase md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") && pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap transition-colors ${
                  isActive
                    ? "font-semibold text-brand-primary underline decoration-brand-primary/60 underline-offset-8"
                    : "text-ink-secondary hover:text-brand-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-brand-primary underline decoration-brand-muted/60 underline-offset-4 transition-colors hover:decoration-brand-primary"
          >
            {siteConfig.instagramHandle}
          </a>
        </nav>

        {/* Botão de menu mobile discreto */}
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-muted/45 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-brand-primary uppercase transition-colors hover:border-brand-primary md:hidden"
        >
          <span>{mobileMenuOpen ? "Fechar" : "Menu"}</span>
          <span aria-hidden="true">{mobileMenuOpen ? "✕" : "✦"}</span>
        </button>
      </div>

      {/* Painel mobile editorial */}
      {mobileMenuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Navegação mobile"
          className="border-t border-brand-muted/25 bg-surface-page px-6 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-4 text-center text-xs font-medium tracking-[0.16em] uppercase">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : !item.href.includes("#") && pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-1 transition-colors ${
                      isActive
                        ? "font-semibold text-brand-primary"
                        : "text-ink-secondary hover:text-brand-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-brand-muted/25 pt-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-primary underline decoration-brand-muted/60 underline-offset-4"
              >
                {siteConfig.instagramHandle}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
