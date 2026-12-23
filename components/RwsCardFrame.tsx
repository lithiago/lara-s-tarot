import Image from "next/image";
import type { Arcano } from "@/data/arcanos";

interface RwsCardFrameProps {
  arcano: Arcano;
  priority?: boolean;
}

/**
 * Passe-partout editorial clássico que preserva integralmente
 * a gravura Rider-Waite-Smith (1909) sem sombras artificiais.
 */
export function RwsCardFrame({ arcano, priority = false }: RwsCardFrameProps) {
  return (
    <figure className="mx-auto w-full max-w-[270px] sm:max-w-[295px]">
      <div className="rounded-xl border border-rws-border bg-rws-mat p-3">
        <div className="rounded-lg border border-rws-border/60 p-1.5">
          <div className="relative aspect-[3/5.2] w-full overflow-hidden rounded-sm bg-rws-mat">
            <Image
              src={arcano.imagePath}
              alt={`Carta de Tarot Rider-Waite-Smith: ${arcano.roman} — ${arcano.name}`}
              fill
              sizes="(max-width: 640px) 250px, 280px"
              priority={priority}
              className="object-contain"
            />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center font-display text-xs font-semibold tracking-[0.22em] text-ink-secondary uppercase">
        {arcano.roman} • {arcano.name}
      </figcaption>
    </figure>
  );
}
