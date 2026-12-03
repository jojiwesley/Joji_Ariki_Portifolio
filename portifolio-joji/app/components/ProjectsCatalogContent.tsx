"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "../context/LanguageContext";
import { PROJECTS, type ProjectItem, type ProjectRole } from "../data/projects";
import TechIconList from "./TechIconList";

gsap.registerPlugin(useGSAP);

type RoleFilter = "all" | ProjectRole;

function getLiveUrl(project: ProjectItem): string | null {
  const trimmed = project.href?.trim();
  return trimmed && trimmed !== "#" ? trimmed : null;
}

function HeroBody({ isFromContact }: { isFromContact: boolean }) {
  const { t } = useLanguage();

  return (
    <header className="pc-header pc-hero">
      {isFromContact ? (
        <span className="pc-status-pill" role="status" aria-live="polite">
          <span className="pc-status-dot" aria-hidden="true" />
          <span>✓ {t.projectsPage.contactSuccessBadge}</span>
        </span>
      ) : (
        <p className="pc-eyebrow-pill">{t.projectsPage.eyebrow}</p>
      )}

      <h1 className="pc-hero-title">
        {isFromContact ? (
          <>
            {t.projectsPage.thankYouHeadingPrefix}
            <span className="accent-gradient-text pc-hero-italic">
              {t.projectsPage.thankYouHeadingItalic}
            </span>
          </>
        ) : (
          <>
            {t.projectsPage.headingPrefix}
            <span className="accent-gradient-text pc-hero-italic">
              {t.projectsPage.headingItalic}
            </span>
          </>
        )}
      </h1>

      <p className="pc-hero-subtitle">
        {isFromContact ? t.projectsPage.contactSuccessSubtitle : t.projectsPage.subtitle}
      </p>

      {isFromContact && (
        <div className="pc-hero-actions">
          <a href="#catalog" className="accent-gradient-btn pc-hero-cta">
            <span>{t.projectsPage.exploreProjects}</span>
            <span aria-hidden="true">↓</span>
          </a>
          <Link href="/" className="pc-hero-secondary">
            {t.projectsPage.backHome}
          </Link>
        </div>
      )}
    </header>
  );
}

function ProjectsHero() {
  const searchParams = useSearchParams();
  return <HeroBody isFromContact={searchParams.get("from") === "contact"} />;
}

export default function ProjectsCatalogContent() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");

  const filteredProjects = useMemo(() => {
    if (roleFilter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.role === roleFilter);
  }, [roleFilter]);

  const roleCounts = useMemo(
    () => ({
      all: PROJECTS.length,
      fullstack: PROJECTS.filter((p) => p.role === "fullstack").length,
      frontend: PROJECTS.filter((p) => p.role === "frontend").length,
    }),
    [],
  );

  useGSAP(
    () => {
      gsap.from(".pc-header > *", {
        opacity: 0,
        y: 24,
        stagger: 0.07,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".pc-card", {
        opacity: 0,
        y: 24,
        stagger: 0.06,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: containerRef },
  );

  const filterOptions: { key: RoleFilter; label: string; count: number }[] = [
    { key: "all", label: t.projectsPage.filterAll, count: roleCounts.all },
    { key: "fullstack", label: t.projectsPage.filterFullstack, count: roleCounts.fullstack },
    { key: "frontend", label: t.projectsPage.filterFrontend, count: roleCounts.frontend },
  ];

  return (
    <main
      ref={containerRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: "var(--bg)",
        color: "var(--text)",
        padding: "7.5rem clamp(1.5rem, 5vw, 4rem) 4.5rem",
        overflowX: "hidden",
      }}
    >
      {/* Top cobalt atmospheric glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-110px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(1100px, 95vw)",
          height: "460px",
          background:
            "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.16) 0%, rgba(29, 78, 216, 0.06) 45%, transparent 72%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "1280px", margin: "0 auto" }}>
        <Link
          href="/"
          className="pc-back-link"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            fontFamily: "var(--font-body)",
            fontSize: "0.85rem",
            color: "var(--text-muted)",
            marginBottom: "1.5rem",
            transition: "color 0.2s",
          }}
        >
          ← {t.projectsPage.backHome}
        </Link>

        {/* Unified Centered Editorial Hero */}
        <Suspense fallback={<HeroBody isFromContact={false} />}>
          <ProjectsHero />
        </Suspense>

        {/* Catalog Toolbar */}
        <div id="catalog" className="pc-toolbar">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.05rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--text)",
              }}
            >
              {t.projectsPage.catalogSectionTitle}
            </h2>
            <span className="pc-toolbar-count">
              {String(filteredProjects.length).padStart(2, "0")}
            </span>
          </div>

          <div
            role="group"
            aria-label={t.projectsPage.eyebrow}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.6rem",
            }}
          >
            {filterOptions.map((opt) => {
              const isActive = roleFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setRoleFilter(opt.key)}
                  className={`pc-filter-btn ${isActive ? "is-active" : ""}`}
                >
                  <span>{opt.label}</span>
                  <span className="pc-filter-count">
                    {String(opt.count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <section className="pc-grid" aria-label={t.projectsPage.eyebrow}>
          {filteredProjects.map((project) => {
            const globalIdx = PROJECTS.findIndex((p) => p.id === project.id);
            const indexText = String(globalIdx + 1).padStart(2, "0");
            const item = t.projects.items[project.id];
            const isFullStack = project.role === "fullstack";
            const liveUrl = getLiveUrl(project);

            const mediaContent = (
              <>
                <Image
                  src={project.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
                  className="pc-card-img"
                  style={{
                    objectFit: "cover",
                    objectPosition: project.imagePosition ?? "50% 32%",
                  }}
                />
                <div aria-hidden="true" className="pc-card-media-scrim" />

                <span className="pc-index-badge">{indexText}</span>

                <span
                  className="pc-role-pill"
                  style={{
                    backgroundColor: isFullStack
                      ? "rgba(37, 99, 235, 0.28)"
                      : "rgba(15, 23, 42, 0.82)",
                    color: isFullStack ? "#93c5fd" : "#bfdbfe",
                    borderColor: isFullStack
                      ? "rgba(96, 165, 250, 0.5)"
                      : "rgba(147, 197, 253, 0.35)",
                  }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: isFullStack ? "#60a5fa" : "#93c5fd",
                      boxShadow: "0 0 8px #60a5fa",
                    }}
                  />
                  {t.projects.roles[project.role]}
                </span>
              </>
            );

            return (
              <article key={project.id} className="pc-card">
                {/* Media header */}
                {liveUrl ? (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.projectsPage.visitLive}: ${item.title}`}
                    className="pc-card-media pc-card-media-link"
                  >
                    {mediaContent}
                  </a>
                ) : (
                  <div className="pc-card-media">{mediaContent}</div>
                )}

                {/* Card Body */}
                <div className="pc-card-body">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        color: project.accent,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.type}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.75rem",
                        color: "var(--text-dim)",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {project.company} · {project.year}
                    </span>
                  </div>

                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.28rem",
                      fontWeight: 700,
                      lineHeight: 1.15,
                      letterSpacing: "-0.015em",
                      color: "var(--text)",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.title}
                  </h2>

                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      color: "var(--text-muted)",
                      lineHeight: 1.65,
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Circular tech icons with tooltip */}
                  <div style={{ marginTop: "0.2rem" }}>
                    <TechIconList techs={project.tech} size="sm" />
                  </div>

                  {/* Card Footer */}
                  <div className="pc-card-footer">
                    {liveUrl ? (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="accent-gradient-btn pc-live-btn"
                      >
                        <span>{t.projectsPage.visitLive}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="pc-soon-pill">{t.projectsPage.linkSoon}</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Footer matching portfolio identity */}
        <footer
          style={{
            marginTop: "4.5rem",
            paddingTop: "2rem",
            borderTop: "1px solid var(--bg-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.65rem",
              fontFamily: "var(--font-body)",
              fontSize: "0.8rem",
              color: "var(--text-dim)",
              letterSpacing: "0.05em",
            }}
          >
            <Image
              src="/images/logo-joji.png"
              alt="Joji Ariki"
              width={203}
              height={330}
              style={{ height: "18px", width: "auto", opacity: 0.85, objectFit: "contain" }}
            />
            <span>{t.contact.copyright}</span>
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/privacy" className="pc-footer-link">
              {t.contact.privacyLink}
            </Link>
            <Link href="/#contact" className="pc-footer-link">
              {t.projectsPage.sendAnotherMessage}
            </Link>
            <Link href="/" className="pc-footer-link">
              {t.projectsPage.backHome}
            </Link>
          </div>
        </footer>
      </div>

      <style>{`
        .pc-back-link:hover,
        .pc-footer-link:hover {
          color: var(--accent) !important;
        }
        .pc-footer-link {
          font-family: var(--font-body);
          font-size: 0.82rem;
          color: var(--text-dim);
          letter-spacing: 0.04em;
          transition: color 0.2s ease;
        }
        .pc-hero {
          max-width: 780px;
          margin: 0 auto;
          text-align: center;
          padding: 1.25rem 0 3.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .pc-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.42rem 1rem;
          border-radius: 999px;
          border: 1px solid rgba(59, 130, 246, 0.48);
          background: rgba(29, 78, 216, 0.16);
          box-shadow: 0 0 28px rgba(59, 130, 246, 0.18);
          font-family: var(--font-body);
          font-size: 0.74rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #93c5fd;
          margin-bottom: 1.4rem;
        }
        .pc-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #60a5fa;
          box-shadow: 0 0 10px #60a5fa;
        }
        .pc-eyebrow-pill {
          display: inline-flex;
          align-items: center;
          padding: 0.38rem 0.95rem;
          border-radius: 999px;
          border: 1px solid var(--bg-border);
          background: rgba(11, 17, 32, 0.75);
          font-family: var(--font-body);
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--accent);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 1.4rem;
        }
        .pc-hero-title {
          font-family: var(--font-display);
          font-size: clamp(2.35rem, 5.4vw, 4.35rem);
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.025em;
          color: var(--text);
          text-transform: uppercase;
        }
        .pc-hero-italic {
          font-family: var(--font-italic);
          font-style: italic;
          padding-right: 0.08em;
        }
        .pc-hero-subtitle {
          font-family: var(--font-body);
          font-size: clamp(0.96rem, 1.3vw, 1.08rem);
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 560px;
          margin: 1.15rem auto 0;
        }
        .pc-hero-actions {
          margin-top: 1.85rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.9rem;
        }
        .pc-hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.72rem 1.35rem;
          border-radius: 8px;
          font-family: var(--font-body);
          font-size: 0.86rem;
          font-weight: 600;
          letter-spacing: 0.03em;
        }
        .pc-hero-secondary {
          display: inline-flex;
          align-items: center;
          padding: 0.72rem 1.25rem;
          border-radius: 8px;
          border: 1px solid var(--bg-border);
          background-color: rgba(11, 17, 32, 0.7);
          color: var(--text-muted);
          font-family: var(--font-body);
          font-size: 0.85rem;
          font-weight: 600;
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .pc-hero-secondary:hover {
          border-color: rgba(59, 130, 246, 0.6);
          color: var(--text);
        }
        .pc-toolbar {
          border-top: 1px solid rgba(27, 39, 66, 0.75);
          padding-top: 2.25rem;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .pc-toolbar-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.18rem 0.55rem;
          border-radius: 999px;
          border: 1px solid rgba(59, 130, 246, 0.35);
          background-color: rgba(37, 99, 235, 0.14);
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 600;
          color: #93c5fd;
        }
        .pc-filter-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 999px;
          border: 1px solid var(--bg-border);
          background-color: var(--bg-card);
          color: var(--text-muted);
          font-family: var(--font-body);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
        }
        .pc-filter-btn:hover {
          border-color: rgba(59, 130, 246, 0.6);
          color: var(--text);
        }
        .pc-filter-btn.is-active {
          border-color: rgba(59, 130, 246, 0.75);
          background: rgba(37, 99, 235, 0.22);
          color: #93c5fd;
        }
        .pc-filter-count {
          font-size: 0.72rem;
          color: var(--text-dim);
        }
        .pc-filter-btn.is-active .pc-filter-count {
          color: #bfdbfe;
        }
        .pc-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.75rem;
        }
        .pc-card {
          background-color: var(--bg-card);
          border: 1px solid var(--bg-border);
          border-radius: 10px;
          overflow: visible;
          display: flex;
          flex-direction: column;
          transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
        }
        .pc-card:hover {
          transform: translateY(-4px);
          border-color: rgba(59, 130, 246, 0.6);
          box-shadow: 0 20px 44px rgba(5, 8, 17, 0.65), 0 0 28px rgba(37, 99, 235, 0.14);
        }
        .pc-card-media {
          position: relative;
          display: block;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          border-radius: 10px 10px 0 0;
          background-color: #070d1c;
        }
        .pc-card-media-link {
          cursor: pointer;
        }
        .pc-card-img {
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pc-card:hover .pc-card-img {
          transform: scale(1.04);
        }
        .pc-card-media-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(5, 8, 17, 0.36) 0%,
            rgba(5, 8, 17, 0.08) 45%,
            rgba(11, 17, 32, 0.92) 100%
          );
          pointer-events: none;
        }
        .pc-index-badge {
          position: absolute;
          top: 0.85rem;
          left: 0.85rem;
          z-index: 2;
          padding: 0.22rem 0.58rem;
          border-radius: 6px;
          background: rgba(5, 8, 17, 0.78);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text);
        }
        .pc-role-pill {
          position: absolute;
          top: 0.85rem;
          right: 0.85rem;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 0.38rem;
          padding: 0.24rem 0.65rem;
          border-radius: 999px;
          border: 1px solid;
          backdrop-filter: blur(8px);
          font-family: var(--font-body);
          font-size: 0.66rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .pc-card-body {
          padding: 1.4rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex: 1;
        }
        .pc-card-footer {
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid rgba(27, 39, 66, 0.85);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .pc-live-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.62rem 1rem;
          border-radius: 6px;
          font-family: var(--font-body);
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.03em;
        }
        .pc-soon-pill {
          width: 100%;
          text-align: center;
          font-family: var(--font-body);
          font-size: 0.74rem;
          font-weight: 500;
          color: var(--text-dim);
          background-color: rgba(5, 8, 17, 0.65);
          border: 1px dashed rgba(100, 116, 139, 0.45);
          padding: 0.48rem 0.72rem;
          border-radius: 6px;
        }
        @media (max-width: 1080px) {
          .pc-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 680px) {
          .pc-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
