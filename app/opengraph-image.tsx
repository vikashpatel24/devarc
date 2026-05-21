import { ImageResponse } from "next/og";

export const alt = "DevArc — The home workout for devs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0a0a0b",
          position: "relative",
        }}
      >
        {/* grid background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            display: "flex",
          }}
        />

        {/* radial glow top */}
        <div
          style={{
            position: "absolute",
            top: -200,
            left: 0,
            right: 0,
            height: 500,
            background:
              "radial-gradient(ellipse at center, rgba(255,255,255,0.08), transparent 60%)",
            display: "flex",
          }}
        />

        {/* top bar — logo + badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "56px 72px 0",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                background: "#ffffff",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
                <path
                  d="M 10 50 Q 32 8 54 50"
                  stroke="#0a0a0b"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="32" cy="22" r="3.5" fill="#0a0a0b" />
              </svg>
            </div>
            <div
              style={{
                color: "white",
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              DevArc
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.85)",
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: "#10b981",
              }}
            />
            Free · 7-day plan
          </div>
        </div>

        {/* main content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 72px",
            position: "relative",
          }}
        >
          <div
            style={{
              color: "white",
              fontSize: 124,
              fontWeight: 600,
              letterSpacing: "-0.05em",
              lineHeight: 1.02,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div>Start your</div>
            <div
              style={{
                background: "linear-gradient(120deg, #ffffff 0%, #ffffff 50%, rgba(255,255,255,0.55) 75%, #ffffff 100%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              dev arc.
            </div>
          </div>
          <div
            style={{
              marginTop: 32,
              color: "rgba(255,255,255,0.7)",
              fontSize: 28,
              lineHeight: 1.45,
              maxWidth: 880,
              letterSpacing: "-0.01em",
            }}
          >
            A 7-day bodyweight workout plan built for software engineers who sit too much. Animated demos, form notes, no equipment.
          </div>
        </div>

        {/* bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 32,
            padding: "0 72px 56px",
            color: "rgba(255,255,255,0.55)",
            fontSize: 20,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: 999, background: "rgba(255,255,255,0.4)" }} />
            No gym
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: 999, background: "rgba(255,255,255,0.4)" }} />
            No equipment
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: 999, background: "rgba(255,255,255,0.4)" }} />
            30 min/day
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: 999, background: "rgba(255,255,255,0.4)" }} />
            Free forever
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
