"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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

/**
 * Detecta acesso via navegador interno do Instagram ou Facebook:
 * - Android: redireciona automaticamente para o Chrome via intent://
 * - iOS: orienta a abrir no Safari (⋯ -> Abrir no navegador) com botão de copiar link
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

  const androidChromeHref =
    currentHref && platform === "android"
      ? buildAndroidChromeIntentUrl(currentHref)
      : "";

  useEffect(() => {
    if (!isMetaInApp || !androidChromeHref || hasAttemptedRef.current) return;
    hasAttemptedRef.current = true;
    window.location.href = androidChromeHref;
  }, [isMetaInApp, androidChromeHref]);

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

  return (
    <div
      role="region"
      aria-label="Abrir no navegador externo"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-muted/45 bg-surface-card/95 px-4 py-3.5 text-center backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-2.5 sm:flex-row sm:justify-between sm:text-left">
        {platform === "android" ? (
          <>
            <p className="text-xs leading-snug text-ink-primary">
              Para salvar e compartilhar suas cartas sem bloqueios,{" "}
              <strong className="font-semibold text-brand-primary">
                abra no Chrome
              </strong>
              .
            </p>
            {androidChromeHref ? (
              <a
                href={androidChromeHref}
                className="shrink-0 rounded-full bg-brand-primary px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-surface-card uppercase transition-colors hover:bg-brand-primary/90"
              >
                Abrir no Chrome
              </a>
            ) : null}
          </>
        ) : (
          <>
            <p className="text-xs leading-snug text-ink-primary">
              Para salvar suas cartas, toque em{" "}
              <strong className="font-semibold text-brand-primary">
                ⋯ → Abrir no navegador
              </strong>{" "}
              (Safari) ou copie o link:
            </p>
            <button
              type="button"
              onClick={handleCopyLink}
              className="shrink-0 cursor-pointer rounded-full bg-brand-primary px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-surface-card uppercase transition-colors hover:bg-brand-primary/90"
            >
              {copied ? "Link copiado ✓" : "Copiar link"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
