import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getLogoDataUri } from "./lib/logoDataUri";

export const alt =
  "Joji Ariki (J.A) — Full-Stack Developer (.NET · React · Next.js · TypeScript)";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const TECH_PILLS = ["Azure & AWS", "PostgreSQL", "Docker", "AI Agents"];

function loadFont(filename: string): Buffer {
  return readFileSync(
    path.join(process.cwd(), "app", "assets", "fonts", filename),
  );
}

export default function OpenGraphImage() {
  const logoSrc = getLogoDataUri();
  const fontRegular = loadFont("ChakraPetch-Regular.ttf");
  const fontSemiBold = loadFont("ChakraPetch-SemiBold.ttf");
  const fontBold = loadFont("ChakraPetch-Bold.ttf");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          backgroundColor: "#050811",
          backgroundImage:
            "radial-gradient(circle at 79% 50%, rgba(37, 99, 235, 0.36) 0%, rgba(59, 130, 246, 0.14) 36%, rgba(5, 8, 17, 0) 68%)",
          color: "#f3f7ff",
          fontFamily: "Chakra Petch",
          border: "1px solid #1b2742",
        }}
      >
        {/* Top Electric Blue gradient bar */}
        <div
          style={{
            width: "100%",
            height: "4px",
            backgroundImage:
              "linear-gradient(90deg, #1d4ed8 0%, #3b82f6 52%, #60a5fa 100%)",
          }}
        />

        {/* Main 2-column editorial layout */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "space-between",
            padding: "46px 60px 42px",
          }}
        >
          {/* Left Editorial Column */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              paddingRight: "36px",
            }}
          >
            {/* Top status pill */}
            <div style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  backgroundColor: "#0b1120",
                  border: "1px solid #1b2742",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    backgroundColor: "#3b82f6",
                  }}
                />
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    color: "#93c5fd",
                  }}
                >
                  AVAILABLE · PT · EN · ES
                </span>
              </div>
            </div>

            {/* Center brand & stack block */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {/* Name lockup */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  lineHeight: 0.94,
                  letterSpacing: "-0.02em",
                }}
              >
                <span
                  style={{
                    fontSize: "82px",
                    fontWeight: 700,
                    color: "#f3f7ff",
                  }}
                >
                  JOJI
                </span>
                <span
                  style={{
                    fontSize: "82px",
                    fontWeight: 700,
                    color: "#60a5fa",
                  }}
                >
                  ARIKI
                </span>
              </div>

              {/* Geometric accent divider */}
              <div
                style={{
                  width: "84px",
                  height: "4px",
                  backgroundImage:
                    "linear-gradient(90deg, #1d4ed8 0%, #3b82f6 52%, #60a5fa 100%)",
                }}
              />

              {/* Role & stack subtitle */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    fontSize: "24px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "#f3f7ff",
                  }}
                >
                  FULL-STACK DEVELOPER
                </span>
                <span
                  style={{
                    fontSize: "19px",
                    fontWeight: 400,
                    color: "#94a3b8",
                  }}
                >
                  .NET · C# · React · Next.js · TypeScript · Blazor · Node.js
                </span>
              </div>

              {/* Tech pills */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "10px",
                  marginTop: "4px",
                }}
              >
                {TECH_PILLS.map((pill) => (
                  <div
                    key={pill}
                    style={{
                      display: "flex",
                      padding: "6px 14px",
                      borderRadius: "6px",
                      backgroundColor: "#0b1120",
                      border: "1px solid #1b2742",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#93c5fd",
                    }}
                  >
                    {pill}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: "18px",
                borderTop: "1px solid #1b2742",
                fontSize: "17px",
                fontWeight: 400,
              }}
            >
              <span style={{ color: "#94a3b8" }}>joji.contato@hotmail.com</span>
              <span style={{ color: "#60a5fa", fontWeight: 600 }}>
                github.com/jojiwesley
              </span>
            </div>
          </div>

          {/* Right Hero Logo Stage */}
          <div
            style={{
              width: "380px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Architectural open bracket frame */}
            <div
              style={{
                width: "320px",
                height: "390px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.28) 0%, rgba(29, 78, 216, 0.08) 48%, rgba(5, 8, 17, 0) 74%)",
              }}
            >
              {/* Top-left bracket */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "28px",
                  height: "28px",
                  borderTop: "2px solid #3b82f6",
                  borderLeft: "2px solid #3b82f6",
                }}
              />
              {/* Top-right bracket */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "28px",
                  height: "28px",
                  borderTop: "2px solid #60a5fa",
                  borderRight: "2px solid #60a5fa",
                }}
              />
              {/* Bottom-left bracket */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "28px",
                  height: "28px",
                  borderBottom: "2px solid #60a5fa",
                  borderLeft: "2px solid #60a5fa",
                }}
              />
              {/* Bottom-right bracket */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: "28px",
                  height: "28px",
                  borderBottom: "2px solid #3b82f6",
                  borderRight: "2px solid #3b82f6",
                }}
              />

              <img
                src={logoSrc}
                alt="Joji Ariki"
                width={185}
                height={300}
                style={{ objectFit: "contain" }}
              />
            </div>

            <span
              style={{
                marginTop: "18px",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.26em",
                color: "#64748b",
              }}
            >
              JOJIARIKI.COM
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Chakra Petch",
          data: fontRegular,
          weight: 400,
          style: "normal",
        },
        {
          name: "Chakra Petch",
          data: fontSemiBold,
          weight: 600,
          style: "normal",
        },
        {
          name: "Chakra Petch",
          data: fontBold,
          weight: 700,
          style: "normal",
        },
      ],
    },
  );
}
