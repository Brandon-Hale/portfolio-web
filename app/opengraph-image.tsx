import { ImageResponse } from "next/og";
import { profile, seo } from "@/content";

export const dynamic = "force-static";
export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0a0a0a";
const PAPER = "#fff";
const CYAN = "#00b8d4";

export default function Image() {
  // The name is split rather than hardcoded so the surname can carry the slab.
  const [firstName, ...restOfName] = profile.name.split(" ");
  const lastName = restOfName.join(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: 72,
          border: `16px solid ${INK}`,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          {profile.role} · {profile.location}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 132,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 1,
              textTransform: "uppercase",
            }}
          >
            {firstName}
          </div>
          <div style={{ display: "flex", marginTop: 8 }}>
            <div
              style={{
                display: "flex",
                background: CYAN,
                padding: "0 16px",
                fontSize: 132,
                fontWeight: 800,
                letterSpacing: -4,
                lineHeight: 1,
                textTransform: "uppercase",
              }}
            >
              {lastName}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, letterSpacing: 2 }}>
          {seo.url.replace("https://", "")}
        </div>
      </div>
    ),
    size,
  );
}
