import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// Favicon: Luna's face, cropped from public/2027/chibi/luna.png (288x432).
// Crop region in the source: (55, 5) size 180 -> scaled to 512.
export default async function Icon() {
  const data = await fs.readFile(
    path.join(process.cwd(), "public/2027/chibi/luna.png"),
  );
  const src = `data:image/png;base64,${data.toString("base64")}`;
  const scale = 512 / 180;
  const imgWidth = Math.round(288 * scale);
  const imgHeight = Math.round(432 * scale);
  const left = Math.round(-55 * scale);
  const top = Math.round(-5 * scale);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#ffffff",
        }}
      >
        <img
          src={src}
          width={imgWidth}
          height={imgHeight}
          style={{ position: "absolute", left, top }}
        />
      </div>
    ),
    { ...size },
  );
}
