import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const INK = "#0a0a0a";
const PAPER = "#ffffff";

/** Home-screen icon. The same paper B knocked out of ink as the favicon. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: INK,
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64">
          <g fill={PAPER}>
            <rect x="20" y="14" width="6" height="36" />
            <path d="M26 14h8a9 9 0 0 1 0 18h-8z" />
            <path d="M26 32h9a9 9 0 0 1 0 18h-9z" />
          </g>
          <g fill={INK}>
            <path d="M26 20h6a3.5 3.5 0 0 1 0 7h-6z" />
            <path d="M26 38h6a3.5 3.5 0 0 1 0 7h-6z" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
