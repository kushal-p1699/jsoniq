import { ImageResponse } from "next/og";

export const alt = "JSONiq — Fast, Private JSON Formatter, Validator & Minifier";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111113",
          color: "#e7e7ea",
          padding: "72px 80px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          border: "1px solid #26262b",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              backgroundColor: "#18181c",
              border: "1px solid #2e2e35",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontFamily: "ui-monospace, monospace",
              color: "#fafafa",
              fontWeight: 600,
            }}
          >
            {"{}"}
          </div>
          <span style={{ fontSize: "34px", fontWeight: 600, letterSpacing: "-0.02em" }}>
            JSONiq
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              maxWidth: "900px",
              color: "#f4f4f5",
            }}
          >
            Fast, private JSON formatter, validator &amp; minifier.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#9696a0",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Clean, distraction-free editor. 100% browser-local processing — your JSON never leaves your device.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            fontSize: "20px",
            fontFamily: "ui-monospace, monospace",
            color: "#71717a",
          }}
        >
          <span>Format</span>
          <span>Validate</span>
          <span>Minify</span>
          <span>100% Local</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
