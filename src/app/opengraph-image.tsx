import { ImageResponse } from "next/og";
import { siteMeta } from "@/lib/school";

export const alt = `${siteMeta.name} in ${siteMeta.location}`;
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
          justifyContent: "center",
          alignItems: "flex-start",
          background: "#0F2A44",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#163A5C",
            border: "2px solid rgba(255,255,255,0.15)",
            borderRadius: "22%",
            color: "#FFFFFF",
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1,
            marginBottom: 32,
          }}
        >
          B
        </div>
        <div
          style={{
            color: "#FFFFFF",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {siteMeta.name}
        </div>
        <div
          style={{
            width: 96,
            height: 4,
            background: "#B8893B",
            marginTop: 32,
            marginBottom: 32,
          }}
        />
        <div
          style={{
            color: "#FFFFFF",
            fontSize: 36,
            lineHeight: 1.3,
          }}
        >
          {siteMeta.tagline}
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.75)",
            fontSize: 30,
            lineHeight: 1.3,
            marginTop: 10,
          }}
        >
          {siteMeta.location}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
