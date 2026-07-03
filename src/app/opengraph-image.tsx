import { ImageResponse } from "next/og";

export const alt =
  "Selaras Cliff — a bright clifftop beach villa above the Indian Ocean in Uluwatu, Bali";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * 1200×630 OG image mirroring the hero: cool coastal sky → sea gradient,
 * a whitewashed infinity-pool horizon, and the Selaras Cliff wordmark.
 * Pure CSS (no remote fonts/images) so it renders reliably at build time.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          // sky → ocean
          background:
            "linear-gradient(180deg, #bfe6fa 0%, #7dc9ef 34%, #2f9fd6 58%, #0369a1 78%, #0c2a3e 100%)",
          position: "relative",
          fontFamily: "serif",
        }}
      >
        {/* sun / golden-hour glow */}
        <div
          style={{
            position: "absolute",
            top: 88,
            right: 150,
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: "radial-gradient(circle, #ffe6b3 0%, #f6c25a 55%, rgba(246,194,90,0) 72%)",
          }}
        />
        {/* infinity-pool horizon band (whitewashed edge) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 150,
            height: 14,
            background: "rgba(255,255,255,0.55)",
          }}
        />
        {/* pool water */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 150,
            background: "linear-gradient(180deg, #2f9fd6 0%, #0369a1 100%)",
          }}
        />

        {/* text block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "0 80px 96px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              color: "#ffffff",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              fontFamily: "sans-serif",
              opacity: 0.95,
            }}
          >
            Uluwatu · Bukit Peninsula, Bali
          </div>
          <div
            style={{
              display: "flex",
              color: "#ffffff",
              fontSize: 88,
              lineHeight: 1.02,
              fontWeight: 500,
              marginTop: 18,
              textShadow: "0 2px 24px rgba(6,24,38,0.45)",
            }}
          >
            Selaras Cliff
          </div>
          <div
            style={{
              display: "flex",
              color: "#eaf6fd",
              fontSize: 34,
              fontStyle: "italic",
              marginTop: 8,
              textShadow: "0 2px 18px rgba(6,24,38,0.5)",
            }}
          >
            Where the villa ends and the sea begins.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
