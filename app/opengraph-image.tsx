import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Syria Transformers — live character entertainment";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#000000",
          color: "#FFFFFF",
          padding: "72px 80px",
        }}
      >
        <img src={src} width={420} height={420} alt="" />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 48 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: "#FFFFFF" }}>LIVE CHARACTER ENTERTAINMENT</div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 700, marginTop: 18, lineHeight: 1 }}>SYRIA TRANSFORMERS</div>
          <div style={{ display: "flex", width: 120, height: 6, marginTop: 32, background: "#007A3D" }} />
        </div>
      </div>
    ),
    size,
  );
}
