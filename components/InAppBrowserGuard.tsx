"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

const IN_APP_BROWSER_REGEX =
  /Instagram|FBAN|FBAV|FB_IAB|Messenger|TikTok|Line\//i;

const subscribeNoop = () => () => {};

function getIsInAppBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return IN_APP_BROWSER_REGEX.test(navigator.userAgent);
}

function getIsAndroid(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Android/i.test(navigator.userAgent);
}

/**
 * Listener global que detecta automaticamente se o visitante abriu o site
 * dentro de um in-app browser (Instagram, Facebook, TikTok, etc.).
 * Quando detectado, aplica blur sobre o site e orienta a abrir no navegador externo.
 */
export function InAppBrowserGuard() {
  const isInApp = useSyncExternalStore(
    subscribeNoop,
    getIsInAppBrowser,
    () => false
  );
  const isAndroid = useSyncExternalStore(
    subscribeNoop,
    getIsAndroid,
    () => false
  );
  const [copied, setCopied] = useState(false);

  // Bloqueia o scroll da página enquanto o overlay estiver ativo
  useEffect(() => {
    if (!isInApp) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isInApp]);

  if (!isInApp) return null;

  function handleOpenInAndroidChrome() {
    if (typeof window === "undefined") return;
    const cleanUrl = window.location.href;
    const urlWithoutProtocol = cleanUrl.replace(/^https?:\/\//, "");
    const scheme = window.location.protocol === "http:" ? "http" : "https";
    const fallback = encodeURIComponent(cleanUrl);
    window.location.href = `intent://${urlWithoutProtocol}#Intent;scheme=${scheme};package=com.android.chrome;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url=${fallback};end`;
  }

  async function handleCopyLink() {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback para WebViews que restringem navigator.clipboard
      const textarea = document.createElement("textarea");
      textarea.value = url;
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
            no {isAndroid ? "Chrome" : "Safari ou Chrome"}:
          </p>

          <ol className="mt-5 w-full space-y-2.5 rounded-2xl border border-brand-soft bg-surface-page p-4 text-left text-xs leading-relaxed text-ink-primary">
            {isAndroid ? (
              <>
                <li className="flex gap-2.5">
                  <span className="font-display text-sm font-bold text-brand-primary">
                    1.
                  </span>
                  <span>
                    Toque no botão <strong>Abrir no Chrome</strong> abaixo (ou
                    nos três pontinhos <strong>⋮</strong> no topo →{" "}
                    <strong>Abrir no navegador externo</strong>).
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-display text-sm font-bold text-brand-primary">
                    2.
                  </span>
                  <span>
                    Se voltar para o Instagram, toque em{" "}
                    <strong>Copiar link</strong> e cole diretamente no Chrome.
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
                    Toque nos três pontinhos (<strong>⋯</strong>) no canto
                    superior direito da tela.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-display text-sm font-bold text-brand-primary">
                    2.
                  </span>
                  <span>
                    Selecione <strong>Abrir no navegador</strong> (ou copie o
                    link abaixo e cole no Safari).
                  </span>
                </li>
              </>
            )}
          </ol>

          <div className="mt-5 flex w-full flex-col gap-2.5">
            {isAndroid ? (
              <button
                type="button"
                onClick={handleOpenInAndroidChrome}
                className="w-full cursor-pointer rounded-full bg-brand-primary px-5 py-3 text-xs font-semibold tracking-[0.14em] text-surface-card uppercase transition-colors hover:bg-brand-primary/90"
              >
                Abrir no Chrome
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleCopyLink}
              className={`w-full cursor-pointer rounded-full px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                isAndroid
                  ? "border border-brand-primary/50 bg-surface-page text-brand-primary hover:bg-brand-soft/45"
                  : "bg-brand-primary text-surface-card hover:bg-brand-primary/90"
              }`}
            >
              {copied ? "Link copiado ✓" : "Copiar link do site"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
