import { ImageResponse } from "next/og";

export const alt =
  "Joji Ariki (J.A) — Full-Stack Developer (.NET · React · Next.js · TypeScript)";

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
          padding: "56px 64px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 92% 12%, rgba(206, 244, 65, 0.16) 0%, rgba(5, 5, 5, 0) 48%)",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
          border: "2px solid #1a1a1a",
        }}
      >
        {/* Top bar: J.A monogram + availability */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "84px",
                height: "84px",
                borderRadius: "16px",
                backgroundColor: "#0d0d0d",
                border: "2px solid #1a1a1a",
                fontSize: "34px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
              }}
            >
              <span style={{ color: "#f5f5f5" }}>J</span>
              <span style={{ color: "#cef441" }}>.A</span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  color: "#cef441",
                }}
              >
                PORTFOLIO
              </span>
              <span
                style={{
                  fontSize: "16px",
                  color: "#888888",
                }}
              >
                Ribeirão Preto, SP · Available
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "999px",
              backgroundColor: "#0d0d0d",
              border: "1px solid #1a1a1a",
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#cef441",
            }}
          >
            <span>PT · EN · ES</span>
          </div>
        </div>

        {/* Main headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
              color: "#f5f5f5",
            }}
          >
            JOJI ARIKI
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              fontWeight: 600,
              color: "#cef441",
              letterSpacing: "-0.01em",
            }}
          >
            Full-Stack Developer — .NET · C# · React · Next.js · TypeScript
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "21px",
              color: "#a0a0a0",
              lineHeight: 1.4,
            }}
          >
            5+ Years Experience · Blazor · Node.js · PostgreSQL · Azure &amp; AWS · AI Agents
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #1a1a1a",
            fontSize: "18px",
            color: "#888888",
          }}
        >
          <span>joji.contato@hotmail.com</span>
          <span style={{ color: "#cef441", fontWeight: 700 }}>
            github.com/jojiwesley
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
