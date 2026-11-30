"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../context/LanguageContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const techStack = [
  "React", "Next.js", "TypeScript", "C# / .NET", "Blazor",
  "Node.js", "PostgreSQL", "SQL Server", "Docker",
  "Azure & AWS", "GSAP", "AI Agents",
];

export default function AboutSection({ embedded = false }: { embedded?: boolean }) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  const stats = [
    { id: "experience", value: "5+", label: t.about.stats.experience },
    { id: "projects", value: "6+", label: t.about.stats.projects },
    { id: "languages", value: "3", label: t.about.stats.languages },
  ];

  useGSAP(
    () => {
      gsap.from(".about-eyebrow", {
        opacity: 0, y: 20, duration: 0.6,
        scrollTrigger: { trigger: ".about-eyebrow", start: "top 85%" },
      });
      gsap.from(".about-heading", {
        opacity: 0, y: 50, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".about-heading", start: "top 85%" },
      });
      gsap.from(".about-body", {
        opacity: 0, y: 30, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".about-body", start: "top 85%" },
      });
      gsap.from(".about-stat", {
        opacity: 0, y: 30, stagger: 0.12, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".about-stat", start: "top 85%" },
      });
      gsap.from(".about-tag", {
        opacity: 0, scale: 0.85, stagger: 0.05, duration: 0.4, ease: "back.out(1.5)",
        scrollTrigger: { trigger: ".about-tag", start: "top 90%" },
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      id={embedded ? undefined : "about"}
      ref={containerRef}
      style={{
        padding: embedded ? "6rem clamp(1.5rem, 5vw, 4rem) 3rem" : "8rem 2rem",
        maxWidth: "1200px",
        margin: embedded ? "auto" : "0 auto",
        width: "100%",
      }}
    >
      {/* Two-column layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6rem",
          alignItems: "start",
        }}
        className="about-grid"
      >
        {/* Left column */}
        <div>
          <p
            className="about-eyebrow"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--accent)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: "1.25rem",
            }}
          >
            {t.about.eyebrow}
          </p>

          <h2
            className="about-heading"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--text)",
              textTransform: "uppercase",
              marginBottom: "2rem",
            }}
          >
            {t.about.headingPrefix}
            <span
              className="accent-gradient-text"
              style={{
                fontFamily: "var(--font-italic)",
                fontStyle: "italic",
                fontSize: "1em",
                paddingRight: "0.08em",
                letterSpacing: 0,
              }}
            >
              {t.about.headingItalic}
            </span>
          </h2>

          <div className="about-body">
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.95rem, 1.5vw, 1.05rem)",
                color: "var(--text-muted)",
                lineHeight: 1.8,
                marginBottom: "1.25rem",
              }}
            >
              {t.about.paragraph1}
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.95rem, 1.5vw, 1.05rem)",
                color: "var(--text-muted)",
                lineHeight: 1.8,
              }}
            >
              {t.about.paragraph2}
            </p>
          </div>
        </div>

        {/* Right column */}
        <div>
          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginBottom: "3rem",
              flexWrap: "wrap",
            }}
          >
            {stats.map((s) => (
              <div key={s.id} className="about-stat">
                <p
                  className="accent-gradient-text"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2rem, 4vw, 2.75rem)",
                    fontWeight: 700,
                    lineHeight: 1,
                    marginBottom: "0.3rem",
                  }}
                >
                  {s.value}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8rem",
                    color: "var(--text-dim)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              backgroundColor: "var(--bg-border)",
              marginBottom: "2rem",
            }}
          />

          {/* Tech stack */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--text-dim)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {t.about.techLabel}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {techStack.map((tech) => (
              <span
                key={tech}
                className="about-tag"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  color: "var(--text-muted)",
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--bg-border)",
                  padding: "0.35rem 0.85rem",
                  borderRadius: "100px",
                  letterSpacing: "0.02em",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
