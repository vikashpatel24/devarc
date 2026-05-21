import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0b",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
        }}
      >
        <svg
          width="46"
          height="46"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* arc — rising curve from lower-left to peak, dropping to lower-right */}
          <path
            d="M 10 50 Q 32 8 54 50"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          {/* anchor dot at peak — the "personal record" point */}
          <circle cx="32" cy="22" r="3.5" fill="white" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
