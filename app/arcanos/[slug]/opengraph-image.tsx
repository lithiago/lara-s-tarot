import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/config/site";
import { ARCANOS_ANUAIS } from "@/data/arcanos";
import { getArcanoBySlug, getArcanoSlug } from "@/lib/seo";

export const alt = `Significado de Arcano Maior no Tarot — ${siteConfig.brandName}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return ARCANOS_ANUAIS.map((arcano) => ({
    slug: getArcanoSlug(arcano),
  }));
}

export default async function ArcanoOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const arcano = getArcanoBySlug(slug) ?? ARCANOS_ANUAIS[0];

  const cardFileRelative = arcano.imagePath.replace(/^\/+/, "");
  const cardBuffer = await readFile(
    join(process.cwd(), "public", cardFileRelative)
  );
  const cardDataUri = `data:image/jpeg;base64,${cardBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(155deg, #f6f1fa 0%, #ebe1f2 52%, #dacde2 100%)",
          padding: "42px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            border: "2px solid rgba(99, 40, 119, 0.3)",
            borderRadius: "24px",
            padding: "40px 56px",
            background: "rgba(250, 247, 252, 0.78)",
            gap: "48px",
          }}
        >
          {/* Carta Rider-Waite-Smith emoldurada */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#f6f0e4",
              border: "2px solid #c8b48a",
              borderRadius: "16px",
              padding: "14px",
              width: "290px",
              height: "468px",
              flexShrink: 0,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cardDataUri}
              alt={`${arcano.roman} — ${arcano.name}`}
              width={254}
              height={432}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                borderRadius: "8px",
              }}
            />
          </div>

          {/* Conteúdo editorial à direita */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              height: "100%",
            }}
          >
            <div
              style={{
                fontSize: "17px",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#9b78a9",
                fontWeight: 600,
                marginBottom: "14px",
                display: "flex",
              }}
            >
              ARCANO MAIOR {arcano.roman} • RIDER-WAITE-SMITH
            </div>

            <div
              style={{
                fontSize: "68px",
                lineHeight: 1.05,
                color: "#632877",
                fontWeight: 700,
                fontFamily: "Georgia, serif",
                marginBottom: "16px",
                display: "flex",
              }}
            >
              {arcano.name}
            </div>

            <div
              style={{
                fontSize: "22px",
                color: "#5a4266",
                fontStyle: "italic",
                fontFamily: "Georgia, serif",
                marginBottom: "24px",
                display: "flex",
              }}
            >
              {arcano.keywords.join("  •  ")}
            </div>

            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.45,
                color: "#2a1433",
                marginBottom: "34px",
                display: "flex",
              }}
            >
              {arcano.storySummary}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(155, 120, 169, 0.4)",
                paddingTop: "18px",
                fontSize: "18px",
                color: "#632877",
                fontWeight: 600,
              }}
            >
              <span>{siteConfig.brandName}</span>
              <span
                style={{
                  fontSize: "15px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#5a4266",
                  fontWeight: 500,
                }}
              >
                Anual • Pessoal • Casal • Diária
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
