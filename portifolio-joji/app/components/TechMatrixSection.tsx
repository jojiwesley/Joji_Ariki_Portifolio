"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../context/LanguageContext";
import type { TechId } from "../i18n/translations";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const icons: Record<TechId, React.ReactNode> = {
  react: (
    <svg viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor" width="22" height="22">
      <circle cx="0" cy="0" r="2.05" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 16V8l7.5 9.5" />
      <line x1="15.5" y1="8" x2="15.5" y2="13" />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5h4.5M9.75 10.5V17" />
      <path d="M16.75 11.2c-.45-.45-1.1-.65-1.85-.65-1.15 0-1.9.6-1.9 1.45 0 .95.85 1.25 1.95 1.55 1.1.3 1.9.65 1.9 1.65 0 .95-.85 1.6-2.05 1.6-.95 0-1.65-.25-2.15-.75" />
    </svg>
  ),
  csharp: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
      <path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.109c-3.92 0-7.109-3.189-7.109-7.109S8.08 4.891 12 4.891a7.133 7.133 0 0 1 6.156 3.552l-3.076 1.781A3.567 3.567 0 0 0 12 8.445c-1.96 0-3.554 1.595-3.554 3.555S10.04 15.555 12 15.555a3.57 3.57 0 0 0 3.08-1.778l3.077 1.78A7.135 7.135 0 0 1 12 19.109zm7.109-6.714h-.75v.75h-.75v-.75h-.75v-.75h.75v-.75h.75v.75h.75v.75zm2.141 0h-.75v.75h-.75v-.75h-.75v-.75h.75v-.75h.75v.75h.75v.75z" />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M12 2.5 20.5 7.2v9.6L12 21.5l-8.5-4.7V7.2L12 2.5z" />
      <path d="M9.5 15V9l5 6V9" />
    </svg>
  ),
  blazor: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18" />
      <path d="m10 13-2 2 2 2M14 13l2 2-2 2" />
    </svg>
  ),
  remix: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8z" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M3 10c1.5-3 3.5-4.5 6-4.5 3.5 0 4.5 2.5 6.5 3 1.5.4 2.8-.1 4.5-1.5-1.5 3-3.5 4.5-6 4.5-3.5 0-4.5-2.5-6.5-3-1.5-.4-2.8.1-4.5 1.5z" />
      <path d="M3 17c1.5-3 3.5-4.5 6-4.5 3.5 0 4.5 2.5 6.5 3 1.5.4 2.8-.1 4.5-1.5-1.5 3-3.5 4.5-6 4.5-3.5 0-4.5-2.5-6.5-3-1.5-.4-2.8.1-4.5 1.5z" />
    </svg>
  ),
  gsap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M4 17c3-9 6-9 8 0s5 9 8-10" />
      <circle cx="4" cy="17" r="1.5" fill="currentColor" />
      <circle cx="20" cy="7" r="1.5" fill="currentColor" />
    </svg>
  ),
  postgres: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <ellipse cx="12" cy="5.5" rx="8.5" ry="3" />
      <path d="M3.5 5.5v13c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3v-13" />
      <path d="M3.5 12c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3" />
    </svg>
  ),
  sqlserver: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <circle cx="7" cy="7" r="1" fill="currentColor" />
      <circle cx="7" cy="17" r="1" fill="currentColor" />
    </svg>
  ),
  efcore: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M8.2 7.2 15.8 7.2M7.3 8.2 10.7 15.8M16.7 8.2 13.3 15.8" />
    </svg>
  ),
  jwt: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9.5 12.2 11.2 14l3.5-3.8" />
    </svg>
  ),
  testing: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M9 3h6M10 3v5.5L5.2 17.6A2.2 2.2 0 0 0 7.1 20.5h9.8a2.2 2.2 0 0 0 1.9-2.9L14 8.5V3" />
      <path d="M7.5 15h9" />
    </svg>
  ),
  e2e: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <rect x="2.5" y="4" width="19" height="15" rx="2" />
      <path d="M2.5 8.5h19" />
      <path d="m10 12 4 2.5-4 2.5v-5z" fill="currentColor" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
      <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z" />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.2 8.5a4 4 0 0 1-.7 10.5z" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="8" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M6 8.5v7M15.6 8.7C13 9.5 11 11.5 8.5 16" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  ),
  architecture: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
    </svg>
  ),
};

interface Tech {
  id: TechId;
  sys: string;
  name: string;
  capacity: number;
  icon: React.ReactNode;
}

const techModules: Tech[] = [
  { id: "react",        sys: "SYS.01", name: "React",                 capacity: 95, icon: icons.react },
  { id: "nextjs",       sys: "SYS.02", name: "Next.js",               capacity: 94, icon: icons.nextjs },
  { id: "typescript",   sys: "SYS.03", name: "TypeScript",            capacity: 93, icon: icons.typescript },
  { id: "csharp",       sys: "SYS.04", name: "C# / .NET",             capacity: 90, icon: icons.csharp },
  { id: "nodejs",       sys: "SYS.05", name: "Node.js",               capacity: 88, icon: icons.nodejs },
  { id: "blazor",       sys: "SYS.06", name: "Blazor",                capacity: 85, icon: icons.blazor },
  { id: "remix",        sys: "SYS.07", name: "Remix / Astro",         capacity: 84, icon: icons.remix },
  { id: "tailwind",     sys: "SYS.08", name: "Tailwind & SASS",       capacity: 94, icon: icons.tailwind },
  { id: "gsap",         sys: "SYS.09", name: "GSAP & Lenis",          capacity: 90, icon: icons.gsap },
  { id: "postgres",     sys: "SYS.10", name: "PostgreSQL",            capacity: 88, icon: icons.postgres },
  { id: "sqlserver",    sys: "SYS.11", name: "SQL Server",            capacity: 88, icon: icons.sqlserver },
  { id: "efcore",       sys: "SYS.12", name: "EF Core / Prisma",      capacity: 87, icon: icons.efcore },
  { id: "jwt",          sys: "SYS.13", name: "REST & JWT Auth",       capacity: 91, icon: icons.jwt },
  { id: "testing",      sys: "SYS.14", name: "Jest / Vitest / xUnit", capacity: 86, icon: icons.testing },
  { id: "e2e",          sys: "SYS.15", name: "Playwright / Cypress",  capacity: 84, icon: icons.e2e },
  { id: "docker",       sys: "SYS.16", name: "Docker & CI/CD",        capacity: 86, icon: icons.docker },
  { id: "cloud",        sys: "SYS.17", name: "Azure & AWS",           capacity: 84, icon: icons.cloud },
  { id: "git",          sys: "SYS.18", name: "Git & GitHub",          capacity: 92, icon: icons.git },
  { id: "ai",           sys: "SYS.19", name: "AI Agents & Prompts",   capacity: 92, icon: icons.ai },
  { id: "architecture", sys: "SYS.20", name: "Clean Code & SEO",      capacity: 93, icon: icons.architecture },
];

function TechCard({
  tech,
  category,
  capacityLabel,
}: {
  tech: Tech;
  category: string;
  capacityLabel: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="tech-card"
      style={{
        backgroundColor: hovered ? "var(--bg-card)" : "var(--bg)",
        border: `1px solid ${hovered ? "var(--accent)" : "var(--bg-border)"}`,
        padding: "1.65rem",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "0.85rem",
        cursor: "default",
        transition: "border-color 0.2s, background-color 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top row: icon + sys number */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div
          style={{
            width: "42px",
            height: "42px",
            background: hovered ? "var(--accent-gradient)" : "#111b30",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "4px",
            color: hovered ? "#ffffff" : "var(--text-muted)",
            transition: "background 0.2s, color 0.2s",
            flexShrink: 0,
          }}
        >
          {tech.icon}
        </div>
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.65rem",
            fontWeight: 600,
            color: hovered ? "var(--accent)" : "var(--text-dim)",
            letterSpacing: "0.12em",
            transition: "color 0.2s",
          }}
        >
          {tech.sys}
        </span>
      </div>

      {/* Name + category */}
      <div>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.95rem, 1.25vw, 1.08rem)",
            fontWeight: 700,
            color: "var(--text)",
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            marginBottom: "0.25rem",
            lineHeight: 1.1,
          }}
        >
          {tech.name}
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.7rem",
            color: "var(--text-dim)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {category}
        </p>
      </div>

      {/* Capacity bar */}
      <div style={{ marginTop: "auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "0.4rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.6rem",
              color: "var(--text-dim)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {capacityLabel}
          </span>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 600,
              color: hovered ? "var(--accent)" : "var(--text-dim)",
              transition: "color 0.2s",
            }}
          >
            {hovered ? `${tech.capacity}%` : ""}
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "var(--bg-border)",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: "2px",
              width: hovered ? `${tech.capacity}%` : "0%",
              background: "var(--accent-gradient)",
              transition: "width 0.6s ease",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function TechMatrixSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".tm-header > *", {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".tm-header", start: "top 80%" },
      });

      gsap.from(".tm-grid .tech-card", {
        opacity: 0,
        y: 40,
        stagger: 0.05,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: ".tm-grid", start: "top 85%" },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "var(--bg)",
        padding: "8rem clamp(1.5rem, 5vw, 4rem)",
      }}
    >
      {/* Header */}
      <div className="tm-header" style={{ marginBottom: "4rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "0.5rem",
            marginBottom: "0.75rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              color: "var(--accent)",
              letterSpacing: "0.2em",
              fontWeight: 600,
            }}
          >
            {t.skills.eyebrow}
          </span>
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 9vw, 7rem)",
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: "-0.03em",
            color: "var(--text)",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
          }}
        >
          <span style={{ color: "var(--text)" }}>TECH</span>{" "}
          <span
            style={{
              WebkitTextStroke: "1px var(--bg-border)",
              color: "transparent",
            }}
          >
            MATRIX
          </span>
        </h2>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.9rem, 1.3vw, 1rem)",
            color: "var(--text-muted)",
            marginBottom: "0.5rem",
          }}
        >
          {t.skills.subtitle}
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.7rem",
            color: "var(--text-dim)",
            letterSpacing: "0.12em",
          }}
        >
          {t.skills.inspectHint}
        </p>
      </div>

      {/* Unified grid — 20 modules of equal size */}
      <div
        className="tm-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridAutoRows: "1fr",
          gap: "2px",
        }}
      >
        {techModules.map((item) => (
          <TechCard
            key={item.id}
            tech={item}
            category={t.skills.categories[item.id]}
            capacityLabel={t.skills.capacity}
          />
        ))}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .tm-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .tm-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
