"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

const IN_APP_BROWSER_REGEX = /Instagram|FBAN|FBAV|FB_IAB|Messenger/i;
const ANDROID_REGEX = /Android/i;
const IOS_REGEX = /iPhone|iPad|iPod/i;

const subscribeNoop = () => () => {};

function getIsMetaInAppBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return IN_APP_BROWSER_REGEX.test(navigator.userAgent);
}

function getPlatform(): "android" | "ios" | "other" {
  if (typeof navigator === "undefined") return "other";
  if (ANDROID_REGEX.test(navigator.userAgent)) return "android";
  if (IOS_REGEX.test(navigator.userAgent)) return "ios";
  return "other";
}

function getCurrentHref(): string {
  if (typeof window === "undefined") return "";
  return window.location.href;
}

function buildAndroidChromeIntentUrl(currentUrl: string): string {
  const cleanWithoutProtocol = currentUrl.replace(/^https?:\/\//, "");
  const scheme = currentUrl.startsWith("http://") ? "http" : "https";
  const fallback = encodeURIComponent(currentUrl);
  return `intent://${cleanWithoutProtocol}#Intent;scheme=${scheme};package=com.android.chrome;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url=${fallback};end`;
}

function buildIosSafariUrl(currentUrl: string): string {
  const cleanWithoutProtocol = currentUrl.replace(/^https?:\/\//, "");
  const scheme = currentUrl.startsWith("http://")
    ? "x-safari-http"
    : "x-safari-https";
  return `${scheme}://${cleanWithoutProtocol}`;
}

/**
 * Detecta acesso via navegador interno do Instagram ou Facebook:
 * - Android: dispara automaticamente intent:// para o Chrome
 * - iOS: dispara automaticamente x-safari-https:// para o Safari
 * - Em paralelo, mantém o overlay com blur e instruções claras para abrir
 *   no navegador externo caso o aplicativo bloqueie o redirecionamento.
 */
export function InAppBrowserRedirect() {
  const isMetaInApp = useSyncExternalStore(
    subscribeNoop,
    getIsMetaInAppBrowser,
    () => false
  );
  const platform = useSyncExternalStore(
    subscribeNoop,
    getPlatform,
    () => "other" as const
  );
  const currentHref = useSyncExternalStore(
    subscribeNoop,
    getCurrentHref,
    () => ""
  );

  const [copied, setCopied] = useState(false);
  const hasAttemptedRef = useRef(false);

  const redirectHref =
    currentHref && platform === "android"
      ? buildAndroidChromeIntentUrl(currentHref)
      : currentHref && platform === "ios"
        ? buildIosSafariUrl(currentHref)
        : "";

  // Dispara o redirecionamento automático ao detectar in-app browser
  useEffect(() => {
    if (!isMetaInApp || !redirectHref || hasAttemptedRef.current) return;
    hasAttemptedRef.current = true;
    window.location.href = redirectHref;
  }, [isMetaInApp, redirectHref]);

  // Trava o scroll da página por trás do blur enquanto estiver no in-app browser
  useEffect(() => {
    if (!isMetaInApp) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMetaInApp]);

  async function handleCopyLink() {
    if (!currentHref) return;
    try {
      await navigator.clipboard.writeText(currentHref);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = currentHref;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  }

  if (!isMetaInApp) return null;

  const isIos = platform === "ios";
  const targetBrowser = isIos ? "Safari" : "Chrome";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="in-app-browser-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-page/75 p-5 backdrop-blur-md"
    >
      <div className="relative w-full max-w-sm rounded-3xl border border-brand-muted/55 bg-surface-card p-7 text-center">
        {/* Moldura interna dupla editorial */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[1.15rem] border border-brand-soft"
        />

        <div className="relative z-10 flex flex-col items-center">
          <Image
            src="/theme/celestial-sun.png"
            alt=""
            width={52}
            height={54}
            className="h-12 w-12 object-contain"
          />

          <p className="mt-3 text-[11px] font-semibold tracking-[0.2em] text-brand-muted uppercase">
            ✦ {siteConfig.brandName} ✦
          </p>

          <h2
            id="in-app-browser-title"
            className="mt-2 font-display text-3xl font-medium leading-tight text-brand-primary"
          >
            Abra no navegador do seu celular
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Para salvar e compartilhar suas cartas sem bloqueios, abra este site
            no {targetBrowser}:
          </p>

          <ol className="mt-5 w-full space-y-2.5 rounded-2xl border border-brand-soft bg-surface-page p-4 text-left text-xs leading-relaxed text-ink-primary">
            {isIos ? (
              <>
                <li className="flex gap-2.5">
                  <span className="font-display text-sm font-bold text-brand-primary">
                    1.
                  </span>
                  <span>
                    Toque nos três pontinhos (<strong>⋯</strong>) no canto
                    superior direito da tela.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-display text-sm font-bold text-brand-primary">
                    2.
                  </span>
                  <span>
                    Selecione <strong>Abrir no navegador</strong> (Safari) ou
                    copie o link abaixo.
                  </span>
                </li>
              </>
            ) : (
              <>
                <li className="flex gap-2.5">
                  <span className="font-display text-sm font-bold text-brand-primary">
                    1.
                  </span>
                  <span>
                    Toque em <strong>Abrir no Chrome</strong> abaixo ou nos três
                    pontinhos (<strong>⋮</strong>) →{" "}
                    <strong>Abrir no navegador externo</strong>.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-display text-sm font-bold text-brand-primary">
                    2.
                  </span>
                  <span>
                    Se voltar para o Instagram, toque em{" "}
                    <strong>Copiar link do site</strong> e cole no Chrome.
                  </span>
                </li>
              </>
            )}
          </ol>

          <div className="mt-5 flex w-full flex-col gap-2.5">
            {redirectHref ? (
              <a
                href={redirectHref}
                className="w-full rounded-full bg-brand-primary px-5 py-3 text-xs font-semibold tracking-[0.14em] text-surface-card uppercase transition-colors hover:bg-brand-primary/90"
              >
                Abrir no {targetBrowser}
              </a>
            ) : null}

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full cursor-pointer rounded-full border border-brand-primary/50 bg-surface-page px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-brand-primary uppercase transition-colors hover:bg-brand-soft/45"
            >
              {copied ? "Link copiado ✓" : "Copiar link do site"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
