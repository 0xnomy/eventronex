import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const root = process.cwd();
// OG images are prerendered at build time, so no runtime file tracing is needed.
const asset = (...p: string[]) => readFile(path.join(/*turbopackIgnore: true*/ root, ...p));
const dataUrl = async (file: string, mime: string) => `data:${mime};base64,${(await asset(file)).toString("base64")}`;

async function fonts() {
  const [hand, punch] = await Promise.all([
    asset("src/assets/fonts/ShadowsIntoLightTwo-Regular.ttf"),
    asset("src/assets/fonts/Poppins-ExtraBold.ttf"),
  ]);
  return [
    { name: "Hand", data: hand, weight: 400 as const, style: "normal" as const },
    { name: "Punch", data: punch, weight: 800 as const, style: "normal" as const },
  ];
}

/** Branded 1200×630 card: low-poly gradient, optional photo polaroid, handwritten title. */
export async function ogImage({ title, label, photo }: { title: string; label: string; photo?: string }) {
  const [bg, logo, photoSrc, fontData] = await Promise.all([
    dataUrl("public/images/brand/bg-lowpoly-gradient.jpg", "image/jpeg"),
    dataUrl("public/images/brand/logo-mark.png", "image/png"),
    photo ? dataUrl(path.join("public", photo), photo.endsWith(".png") ? "image/png" : "image/jpeg") : Promise.resolve(null),
    fonts(),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Punch" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(250,250,247,0.55)", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: photoSrc ? 680 : 1200, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="" width={72} height={65} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 34, color: "#1E1E1E", fontFamily: "Punch" }}>EventroneX</span>
              <span style={{ fontSize: 16, color: "#4a4a48", letterSpacing: 2 }}>PLANNING EXPERIENCES</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex" }}>
              <span style={{ background: "#FFED00", padding: "6px 16px", fontSize: 24, color: "#1E1E1E", transform: "rotate(-2deg)" }}>{label}</span>
            </div>
            <span style={{ fontFamily: "Hand", fontSize: title.length > 40 ? 64 : 80, lineHeight: 1.05, color: "#1E1E1E" }}>{title}</span>
          </div>
        </div>
        {photoSrc && (
          <div
            style={{
              position: "absolute",
              right: 56,
              top: 80,
              width: 440,
              height: 430,
              background: "#fff",
              padding: "16px 16px 56px",
              display: "flex",
              transform: "rotate(4deg)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoSrc} alt="" width={408} height={358} style={{ width: 408, height: 358, objectFit: "cover" }} />
          </div>
        )}
      </div>
    ),
    { ...ogSize, fonts: fontData },
  );
}
