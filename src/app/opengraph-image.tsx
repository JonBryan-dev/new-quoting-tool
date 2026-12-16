import { ImageResponse } from "next/og";

// The picture shown when any page is shared (Facebook, WhatsApp, X,
// LinkedIn) or picked up as a search preview. The site had none, so
// shares went out as a bare link. Drawn in the brand colours at the
// 1200x630 size every network expects.

export const alt = "PG Renewables: air source heat pump installation across Staffordshire, £7,500 grant handled for you";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          color: "white",
          backgroundImage: "linear-gradient(135deg, #0c3560 0%, #144E82 55%, #4e7522 100%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
          <span>PG</span>
          <span style={{ color: "#83b54b", marginLeft: 14 }}>Renewables</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 70, fontWeight: 700, lineHeight: 1.1 }}>
            Air source heat pumps across Staffordshire
          </div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 28, color: "#c4dd9b" }}>
            Free heat loss survey · £7,500 grant handled for you
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#dbeafe" }}>
          MCS certified · Gas Safe · Which? Trusted Traders · plumbgasrenewables.services
        </div>
      </div>
    ),
    size,
  );
}
