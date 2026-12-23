"use client";

import { useState } from "react";
import type { Arcano } from "@/data/arcanos";
import type { ArcanoMode } from "@/lib/arcano";
import { automationHooks } from "@/lib/automation-hooks";
import { shareOrDownloadStoryCard } from "@/lib/story-card";

interface StoryShareButtonProps {
  arcano: Arcano;
  mode: ArcanoMode;
  year?: number;
  visitorName?: string;
  partnerName?: string;
  summaryOverride?: string;
}

export function StoryShareButton({
  arcano,
  mode,
  year,
  visitorName,
  partnerName,
  summaryOverride,
}: StoryShareButtonProps) {
  const [status, setStatus] = useState<"idle" | "generating" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  async function handleShare() {
    setStatus("generating");
    setFeedback("");

    try {
      const method = await shareOrDownloadStoryCard({
        arcano,
        mode,
        year,
        visitorName,
        partnerName,
        summaryOverride,
      });

      automationHooks.onStoryShared({
        arcano,
        year: year ?? new Date().getFullYear(),
        visitorName,
        method,
      });

      setStatus("done");
      setFeedback(
        method === "share"
          ? "Card compartilhado! Marque a gente nos Stories."
          : "Card salvo em PNG (9:16), pronto para postar nos Stories!"
      );
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setStatus("idle");
        return;
      }
      setStatus("error");
      setFeedback("Não foi possível gerar o card agora. Tente novamente.");
    }
  }

  return (
    <div className="flex flex-col items-stretch gap-2 sm:items-start">
      <button
        type="button"
        onClick={handleShare}
        disabled={status === "generating"}
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-wait disabled:opacity-70"
      >
        <span aria-hidden="true">✦</span>
        {status === "generating"
          ? "Preparando seu card..."
          : "Baixar / Compartilhar nos Stories"}
      </button>

      {feedback ? (
        <p
          role="status"
          className={`text-xs ${
            status === "error" ? "text-red-700" : "text-ink-secondary"
          }`}
        >
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
