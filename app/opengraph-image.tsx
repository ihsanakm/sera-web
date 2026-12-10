import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { money } from "@/lib/catalog";
import { store } from "@/lib/store";

export const alt = "Séra — original Korean skincare, delivered across Sri Lanka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The default social sharing card, generated at build time. */
export default async function OpengraphImage() {
  const shot = await readFile(join(process.cwd(), "public/images/products/tba.jpg"));
  const src = `data:image/jpeg;base64,${shot.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#efeeea",
          padding: 40,
          gap: 24,
          color: "#0d0d0d",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#fff",
            borderRadius: 40,
            padding: 48,
          }}
        >
          <div style={{ display: "flex", fontSize: 36, fontWeight: 700, letterSpacing: -1.5 }}>
            séra<span style={{ color: "#5a5a57", fontWeight: 400 }}>/seoul</span>
          </div>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.02, letterSpacing: -3 }}>
            Original Korean skincare, delivered across Sri Lanka.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                display: "flex",
                background: "#d4f36b",
                borderRadius: 999,
                padding: "12px 20px",
                fontSize: 20,
              }}
            >
              {store.multiBuy.label}
            </div>
            <div
              style={{
                display: "flex",
                background: "#0d0d0d",
                color: "#fff",
                borderRadius: 999,
                padding: "12px 20px",
                fontSize: 20,
              }}
            >
              Free delivery over {money(store.delivery.freeOver)}
            </div>
          </div>
        </div>
        <div
          style={{
            width: 400,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            background: "#fff",
            borderRadius: 40,
            overflow: "hidden",
          }}
        >
          <img src={src} width={400} height={400} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
