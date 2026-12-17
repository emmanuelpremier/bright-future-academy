import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F2A44",
          borderRadius: "22%",
          color: "#FFFFFF",
          fontSize: 112,
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        B
      </div>
    ),
    {
      ...size,
    }
  );
}
