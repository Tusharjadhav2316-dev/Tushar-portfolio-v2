import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio-data";

export const alt = `${PROFILE.name} — Full-Stack & AI Engineer`;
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0F1E",
          padding: "64px 72px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(59, 130, 246, 0.22), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              border: "2px solid rgba(59, 130, 246, 0.45)",
              backgroundColor: "rgba(59, 130, 246, 0.14)",
              color: "#60A5FA",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            {PROFILE.initials}
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#94A3B8",
              letterSpacing: "0.08em",
            }}
          >
            PORTFOLIO
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {PROFILE.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              color: "#60A5FA",
            }}
          >
            {PROFILE.headline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#94A3B8",
              marginTop: "4px",
            }}
          >
            {`${PROFILE.location} · Expected Graduation ${PROFILE.expectedGraduation}`}
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          {["HireLens AI", "Swastik", "AI Auto Inspection", "AirSense", "Diagravix AI", "Eventra"].map(
            (item) => (
              <div
                key={item}
                style={{
                  padding: "10px 18px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  backgroundColor: "#111827",
                  color: "#E2E8F0",
                  fontSize: "18px",
                }}
              >
                {item}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
