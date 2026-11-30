import { ImageResponse } from "next/og";
import { getLogoDataUri } from "./lib/logoDataUri";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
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
            "radial-gradient(circle at 80% 80%, rgba(37, 99, 235, 0.45) 0%, rgba(5, 8, 17, 0) 70%)",
          borderRadius: "14px",
          border: "2px solid #1b2742",
        }}
      >
        <img
          src={logoSrc}
          alt="Joji Ariki"
          width={25}
          height={40}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    { ...size },
  );
}
