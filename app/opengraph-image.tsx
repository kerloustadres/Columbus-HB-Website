import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// 1200x630 share image for every page (Facebook, iMessage, LinkedIn, X). Built once at build time.
export const alt = "Columbus Home Buyers: sell your Columbus house fast for cash";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "app/icon.png"));
const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#ffffff",
          background: "linear-gradient(135deg, #070c16 0%, #0f1a2e 55%, #16243d 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={88} height={88} alt="" style={{ borderRadius: 18 }} />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>
            COLUMBUS&nbsp;<span style={{ color: "#4fc7a8" }}>HOME BUYERS</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>
            Sell Your Columbus House Fast.
          </div>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5, color: "#4fc7a8" }}>
            Get Paid in Cash.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, gap: 32 }}>
          <div style={{ display: "flex", color: "#c9d3e3" }}>
            Cash offer in 24 hours  ·  No repairs  ·  No fees
          </div>
          <div style={{ display: "flex", fontWeight: 700 }}>(614) 490-1163</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
