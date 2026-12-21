import { ImageResponse } from "next/og";

export const alt = "Dream Projects — Engineering Project Development & Mentorship";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1221",
          backgroundImage:
            "linear-gradient(to right, rgba(234,63,71,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(234,63,71,0.09) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          padding: "72px",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              backgroundColor: "#EA3F47",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            D
          </div>
          <span style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Dream <span style={{ color: "#EA3F47" }}>Projects</span>
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "920px" }}>
          <span
            style={{
              fontSize: "18px",
              letterSpacing: "0.2em",
              color: "#F26C72",
              marginBottom: "20px",
              fontWeight: 600,
            }}
          >
            ENGINEERING IDEAS INTO REALITY
          </span>
          <span
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Your Idea. Our Expertise. Let&apos;s Build It Together.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#CBD5E1",
          }}
        >
          <span>Hardware · Software · IoT · AI &amp; ML · 1:1 Mentorship</span>
          <span style={{ color: "#F26C72", fontWeight: 600 }}>
            500+ Students Mentored
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
