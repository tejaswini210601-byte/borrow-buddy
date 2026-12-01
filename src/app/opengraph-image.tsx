import { ImageResponse } from "next/og";

/**
 * Open Graph image, rendered at build time (or on demand) by Next.js.
 *
 * This is the picture that appears when someone shares a link to the home
 * page on WhatsApp, Slack, LinkedIn, Discord, etc. Twitter/X uses the same
 * one because the Twitter card in layout.tsx doesn't override it.
 *
 * Kept deliberately typographic (no external fonts, no images) so it
 * renders reliably with zero dependencies and no font requests.
 */
export const alt = "Borrow Buddy — Borrow more. Buy less. Share better.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #174B3A 0%, #0F3A2C 100%)",
          color: "#FDFBF5",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#F2994A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            B
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>Borrow Buddy</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 86, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Why buy when you can borrow?
          </div>
          <div style={{ fontSize: 34, color: "#F2994A", fontWeight: 700 }}>
            Borrow more. Buy less. Share better.
          </div>
        </div>

        <div style={{ fontSize: 24, color: "rgba(253, 251, 245, 0.75)" }}>
          A community borrowing and lending platform
        </div>
      </div>
    ),
    { ...size },
  );
}
