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
          backgroundColor: "#050505",
          borderRadius: "36px",
          border: "4px solid #1a1a1a",
          fontFamily: "sans-serif",
          fontWeight: 800,
          fontSize: "76px",
          letterSpacing: "-0.04em",
        }}
      >
        <span style={{ color: "#f5f5f5" }}>J</span>
        <span style={{ color: "#cef441" }}>.A</span>
      </div>
    ),
    { ...size },
  );
}
