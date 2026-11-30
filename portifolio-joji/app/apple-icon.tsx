import { ImageResponse } from "next/og";
import { getLogoDataUri } from "./lib/logoDataUri";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  const logoSrc = getLogoDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050811",
          backgroundImage:
            "radial-gradient(circle at 80% 80%, rgba(37, 99, 235, 0.42) 0%, rgba(5, 8, 17, 0) 70%)",
          borderRadius: "36px",
          border: "4px solid #1b2742",
        }}
      >
        <img
          src={logoSrc}
          alt="Joji Ariki"
          width={68}
          height={110}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    { ...size },
  );
}
