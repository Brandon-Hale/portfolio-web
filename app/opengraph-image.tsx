import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, seo } from "@/content";

export const dynamic = "force-static";
export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ICE = "#DCE1F2";
const INK = "#0A0C14";
const FLARE = "#FF4A17";
const DIM = "#5C6480";

export default async function Image() {
  const archivo = await readFile(
    join(process.cwd(), "app/_fonts/Archivo-Black.woff"),
  );
  const words = profile.name.split(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: ICE,
          color: INK,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "22px",
            fontSize: 26,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          <span>{profile.role}</span>
          <div style={{ width: 12, height: 12, background: FLARE }} />
          <span style={{ color: DIM }}>{profile.location}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Archivo",
            fontWeight: 900,
            fontSize: 210,
            lineHeight: 0.82,
            letterSpacing: "-0.055em",
            textTransform: "uppercase",
          }}
        >
          {words.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </div>

        <div style={{ display: "flex", fontSize: 30, letterSpacing: "-0.01em" }}>
          {profile.tagline}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: archivo, weight: 900, style: "normal" },
      ],
    },
  );
}
