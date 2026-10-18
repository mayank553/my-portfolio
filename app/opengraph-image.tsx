import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { meta } from "@/content/site";

export const alt = meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const [michroma, mono, portrait] = await Promise.all([
  readFile(join(process.cwd(), "assets/Michroma-Regular.ttf")),
  readFile(join(process.cwd(), "assets/JetBrainsMono-Medium.ttf")),
  readFile(join(process.cwd(), "assets/og-portrait.png")),
]);
const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

const SIGNAL = "#FF4A22";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(180deg, #0f0f12 0%, #09090B 70%)",
          fontFamily: "Michroma",
          color: "#EEEFF2",
        }}
      >
        {/* red halo behind the portrait */}
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 20,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(255,74,34,0.38) 0%, rgba(255,74,34,0.1) 45%, rgba(255,74,34,0) 70%)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> */}
        <img
          src={portraitSrc}
          width={371}
          height={560}
          alt=""
          style={{ position: "absolute", right: 130, bottom: 0 }}
        />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 140, background: "linear-gradient(180deg, rgba(9,9,11,0) 0%, #09090B 90%)" }} />

        <div style={{ display: "flex", flexDirection: "column", padding: "70px 0 0 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "JetBrains Mono", fontSize: 20, letterSpacing: 3, color: "#B9BCC6" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: SIGNAL, boxShadow: `0 0 12px ${SIGNAL}` }} />
            MAYANK BHARDWAJ · SENIOR BUSINESS ANALYST
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 40, fontSize: 104, lineHeight: 1.08, letterSpacing: 3 }}>
            <span style={{ backgroundImage: "linear-gradient(180deg, #ffffff 0%, #9a9da7 100%)", backgroundClip: "text", color: "transparent" }}>SCOPE.</span>
            <span style={{ backgroundImage: "linear-gradient(180deg, #ffffff 0%, #9a9da7 100%)", backgroundClip: "text", color: "transparent" }}>BUILD.</span>
            <span style={{ color: SIGNAL }}>SHIP.</span>
          </div>
        </div>

        {/* the visor band */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 52,
            height: 3,
            background: `linear-gradient(90deg, rgba(255,74,34,0) 0%, ${SIGNAL} 30%, #ffe2d8 50%, ${SIGNAL} 70%, rgba(255,74,34,0) 100%)`,
            boxShadow: "0 0 18px 2px rgba(255,74,34,0.6)",
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Michroma", data: michroma, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
