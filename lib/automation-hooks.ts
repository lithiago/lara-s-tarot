import type { Arcano } from "@/data/arcanos";
import type { TarotService } from "@/data/services";

export interface ArcanoEventContext {
  arcano: Arcano;
  year: number;
  visitorName?: string;
}

/**
 * Pontos de extensão (no-op na v1) para futuras integrações de analytics
 * ou automações (Plausible, Meta Pixel, webhooks n8n/Make/Zapier).
 */
export const automationHooks = {
  onArcanoCalculated(context: ArcanoEventContext): void {
    // Lacuna intencional para futuras automações/analytics.
    void context;
  },

  onStoryShared(
    context: ArcanoEventContext & { method: "share" | "download" }
  ): void {
    // Lacuna intencional para futuras automações/analytics.
    void context;
  },

  onServiceSelected(payload: {
    service: TarotService;
    context?: ArcanoEventContext;
  }): void {
    // Lacuna intencional para futuras automações/analytics.
    void payload;
  },
};
