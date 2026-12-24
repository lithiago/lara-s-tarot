import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.brandName} — Tarot & Baralho Cigano com ${siteConfig.tarologistName}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const sunBuffer = await readFile(
    join(process.cwd(), "public/theme/celestial-sun.png")
  );
  const sunDataUri = `data:image/png;base64,${sunBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(155deg, #f6f1fa 0%, #ebe1f2 52%, #dacde2 100%)",
          padding: "48px",
          position: "relative",
        }}
      >
        {/* Moldura editorial dupla */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid rgba(99, 40, 119, 0.32)",
            borderRadius: "24px",
            padding: "44px 64px",
            background: "rgba(250, 247, 252, 0.72)",
            textAlign: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sunDataUri}
            alt=""
            width={92}
            height={94}
            style={{
              width: "92px",
              height: "94px",
              objectFit: "contain",
              marginBottom: "22px",
            }}
          />

          <div
            style={{
              fontSize: "18px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#9b78a9",
              fontWeight: 600,
              marginBottom: "14px",
              display: "flex",
            }}
          >
            TAROT &amp; BARALHO CIGANO ONLINE
          </div>

          <div
            style={{
              fontSize: "76px",
              lineHeight: 1.05,
              color: "#632877",
              fontWeight: 700,
              fontFamily: "Georgia, serif",
              marginBottom: "18px",
              display: "flex",
            }}
          >
            {siteConfig.brandName}
          </div>

          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#2a1433",
              maxWidth: "820px",
              marginBottom: "30px",
              display: "flex",
            }}
          >
            {siteConfig.tagline}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              fontSize: "17px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#5a4266",
              borderTop: "1px solid rgba(155, 120, 169, 0.4)",
              paddingTop: "20px",
            }}
          >
            <span>Carta Diária</span>
            <span style={{ color: "#9b78a9" }}>•</span>
            <span>Arcanos {siteConfig.campaignYear}</span>
            <span style={{ color: "#9b78a9" }}>•</span>
            <span>Leituras com {siteConfig.tarologistName}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
