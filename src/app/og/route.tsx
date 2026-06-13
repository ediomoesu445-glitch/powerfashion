import { ImageResponse } from "next/og";

export const runtime = "edge";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "1200px",
        height: "630px",
        backgroundColor: "#1b1714",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 80px",
        fontFamily: "Georgia, serif",
      }}
    >
      {/* Brand mark */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div
          style={{
            width: "54px",
            height: "54px",
            borderRadius: "50%",
            border: "1.5px solid #c79a4b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#c79a4b",
            fontSize: "14px",
            fontWeight: 600,
            letterSpacing: "0.06em",
          }}
        >
          PFE
        </div>
        <div style={{ display: "flex" }}>
          <span
            style={{ color: "#f7f3ea", fontSize: "28px", letterSpacing: "-0.02em" }}
          >
            Power
          </span>
          <span
            style={{ color: "#c79a4b", fontSize: "28px", letterSpacing: "-0.02em" }}
          >
            Fashion
          </span>
          <span
            style={{ color: "#f7f3ea", fontSize: "28px", letterSpacing: "-0.02em" }}
          >
            Empire
          </span>
        </div>
      </div>

      {/* Headline */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            color: "#a9802f",
            fontSize: "13px",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            marginBottom: "22px",
          }}
        >
          Luxury Fashion House · Nsit Ibom, Akwa Ibom
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: "0.92" }}>
          <span style={{ color: "#f7f3ea", fontSize: "92px", fontWeight: 500 }}>
            Wear Your
          </span>
          <span
            style={{
              color: "#c79a4b",
              fontSize: "92px",
              fontWeight: 500,
              fontStyle: "italic",
            }}
          >
            Power.
          </span>
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          color: "rgba(247,243,234,0.5)",
          fontSize: "18px",
          maxWidth: "560px",
          lineHeight: 1.6,
        }}
      >
        Ready-to-wear, bespoke tailoring and rare fabrics — hand-finished in
        Nsit Ibom and delivered nationwide.
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
