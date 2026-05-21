import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
        }}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 10 50 Q 32 8 54 50"
            stroke="white"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="32" cy="22" r="3.2" fill="white" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
