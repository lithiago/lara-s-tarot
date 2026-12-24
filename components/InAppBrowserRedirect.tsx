"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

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
 * Experimento de redirecionamento automático quando o usuário acessa
 * pelo navegador interno do Instagram ou Facebook:
 * - Android: redireciona para o Chrome via intent://
 * - iOS: redireciona diretamente para o Safari via x-safari-https://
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

  const hasAttemptedRef = useRef(false);

  const triggerRedirect = useCallback(() => {
    if (typeof window === "undefined") return;
    const currentUrl = window.location.href;

    if (platform === "android") {
      window.location.href = buildAndroidChromeIntentUrl(currentUrl);
      return;
    }

    if (platform === "ios") {
      window.location.href = buildIosSafariUrl(currentUrl);
    }
  }, [platform]);

  useEffect(() => {
    if (!isMetaInApp || hasAttemptedRef.current) return;
    if (platform !== "android" && platform !== "ios") return;

    hasAttemptedRef.current = true;
    triggerRedirect();
  }, [isMetaInApp, platform, triggerRedirect]);

  if (!isMetaInApp) return null;

  return (
    <div
      role="region"
      aria-label="Abrir no navegador externo"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-muted/45 bg-surface-card/95 px-4 py-3.5 text-center backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-2.5 sm:flex-row sm:justify-between sm:text-left">
        <p className="text-xs leading-snug text-ink-primary">
          Detectamos o navegador do Instagram/Facebook.{" "}
          <strong className="font-semibold text-brand-primary">
            Abra no {platform === "ios" ? "Safari" : "Chrome"}
          </strong>{" "}
          para salvar e compartilhar suas cartas.
        </p>

        <button
          type="button"
          onClick={triggerRedirect}
          className="shrink-0 cursor-pointer rounded-full bg-brand-primary px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-surface-card uppercase transition-colors hover:bg-brand-primary/90"
        >
          Abrir no {platform === "ios" ? "Safari" : "Chrome"}
        </button>
      </div>
    </div>
  );
}
