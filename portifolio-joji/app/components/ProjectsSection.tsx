"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../context/LanguageContext";
import { PROJECTS } from "../data/projects";
import AboutSection from "./AboutSection";
import { SHOW_PROJECTS } from "../config/features";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function IntroPanel() {
  const { t } = useLanguage();

  return (
    <div
      style={{
        flex: "0 0 100%",
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "6rem clamp(1.5rem, 5vw, 4rem)",
        background: "var(--bg)",
      }}
    >
      <p
        className="projects-eyebrow"
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.75rem",
          fontWeight: 600,
          color: "var(--accent)",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginBottom: "1.5rem",
        }}
      >
        {t.projects.eyebrow}
      </p>
      <h2
        className="projects-heading"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.5rem, 7vw, 5rem)",
          fontWeight: 700,
          lineHeight: 1.0,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          textTransform: "uppercase",
        }}
      >
        {t.projects.headingPrefix}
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
          {t.projects.headingItalic}
        </span>
      </h2>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.85rem",
          color: "var(--text-dim)",
          marginTop: "3rem",
          letterSpacing: "0.08em",
        }}
      >
        {String(PROJECTS.length).padStart(2, "0")} · {t.projects.scrollHint}
      </p>
    </div>
  );
}

const READY_PORTAL_BG = "linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)";
const READY_INK = "#050811";

export default function ProjectsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const portalSlideRef = useRef<HTMLDivElement>(null);
  const portalCanvasRef = useRef<HTMLCanvasElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const timelineMetaRef = useRef({ horizDur: 1, totalDur: 1 });
  const lastActiveIdxRef = useRef(0);

  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const jumpToCase = useCallback((idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const { horizDur, totalDur } = timelineMetaRef.current;
    const horizFraction = horizDur / totalDur;
    const panelFraction = (idx + 1) / (PROJECTS.length + 1);
    const targetProgress = panelFraction * horizFraction;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + PROJECTS.length) % PROJECTS.length,
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % PROJECTS.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  useGSAP(
    () => {
      const section = sectionRef.current!;
      const track = trackRef.current!;
      const slide = portalSlideRef.current!;
      const canvas = portalCanvasRef.current!;
      const contact = contactRef.current!;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (SHOW_PROJECTS) {
        gsap.from(".projects-eyebrow, .projects-heading", {
          opacity: 0,
          y: 30,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 80%" },
        });
      }

      const layout = {
        w: 1,
        h: 1,
        dpr: 1,
        displayFont: "sans-serif",
        bodyFont: "sans-serif",
        wordSize: 100,
        wordBaseline: 0,
        focalX: 0,
        focalY: 0,
        radius: 10,
      };
      const zoomState = { p: 0 };

      const setLetterSpacing = (c: CanvasRenderingContext2D, value: string) => {
        if ("letterSpacing" in c) {
          (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = value;
        }
      };

      const readFonts = () => {
        const styles = getComputedStyle(document.documentElement);
        const display = styles.getPropertyValue("--font-chakra-petch").trim();
        const body = styles.getPropertyValue("--font-ibm-plex-sans").trim();
        layout.displayFont = display ? `${display}, sans-serif` : "sans-serif";
        layout.bodyFont = body ? `${body}, sans-serif` : "sans-serif";
      };

      const wordFont = () => `700 ${layout.wordSize}px ${layout.displayFont}`;
      const wordSpacing = () => `${(-layout.wordSize * 0.025).toFixed(2)}px`;

      // Draws the READY? composition in base (unzoomed) CSS-pixel coordinates.
      const drawComposition = (c: CanvasRenderingContext2D, includeLabels: boolean) => {
        const { w, h, wordSize } = layout;
        const cx = w / 2;
        const midY = h / 2;
        c.textAlign = "center";
        c.textBaseline = "alphabetic";
        c.fillStyle = READY_INK;
        c.font = wordFont();
        setLetterSpacing(c, wordSpacing());
        c.fillText("READY?", cx, layout.wordBaseline);
        if (includeLabels) {
          const eyebrowSize = Math.max(10, wordSize * 0.11);
          const sublineSize = Math.max(11, wordSize * 0.135);
          c.textBaseline = "middle";
          c.font = `500 ${eyebrowSize}px ${layout.bodyFont}`;
          setLetterSpacing(c, `${(eyebrowSize * 0.3).toFixed(2)}px`);
          c.fillStyle = "rgba(5, 8, 17, 0.72)";
          c.fillText("WHAT'S NEXT?", cx, midY - wordSize * 0.68);
          c.font = `700 ${sublineSize}px ${layout.bodyFont}`;
          setLetterSpacing(c, `${(sublineSize * 0.38).toFixed(2)}px`);
          c.fillStyle = READY_INK;
          c.fillText("LET'S BUILD THE FUTURE.", cx, midY + wordSize * 0.7);
        }
        setLetterSpacing(c, "0px");
      };

      const measureLayout = () => {
        const w = slide.clientWidth || window.innerWidth;
        const h = slide.clientHeight || window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        layout.w = w;
        layout.h = h;
        layout.dpr = dpr;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        layout.wordSize = Math.min(w * 0.12, h * 0.24);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.font = wordFont();
        setLetterSpacing(ctx, wordSpacing());
        const m = ctx.measureText("READY?");
        const ascent = m.actualBoundingBoxAscent || layout.wordSize * 0.72;
        const descent = m.actualBoundingBoxDescent || 0;
        layout.wordBaseline = h / 2 + (ascent - descent) / 2;
        setLetterSpacing(ctx, "0px");
      };

      // Finds the thickest solid-black point of "READY?" closest to screen center.
      const computeFocal = () => {
        const { w, h } = layout;
        layout.focalX = w / 2;
        layout.focalY = h / 2;
        layout.radius = Math.max(4, layout.wordSize * 0.06);

        const s = Math.min(1, 900 / w);
        const sw = Math.max(1, Math.round(w * s));
        const sh = Math.max(1, Math.round(h * s));
        const off = document.createElement("canvas");
        off.width = sw;
        off.height = sh;
        const oc = off.getContext("2d", { willReadFrequently: true });
        if (!oc) return;
        oc.setTransform(s, 0, 0, s, 0, 0);
        drawComposition(oc, false);
        const data = oc.getImageData(0, 0, sw, sh).data;

        const INF = 1e9;
        const dist = new Float32Array(sw * sh);
        for (let y = 0; y < sh; y++) {
          for (let x = 0; x < sw; x++) {
            const i = y * sw + x;
            if (data[i * 4 + 3] > 200) {
              dist[i] = x === 0 || y === 0 || x === sw - 1 || y === sh - 1 ? 1 : INF;
            }
          }
        }
        const D2 = Math.SQRT2;
        for (let y = 1; y < sh; y++) {
          for (let x = 1; x < sw - 1; x++) {
            const i = y * sw + x;
            if (dist[i] === 0) continue;
            dist[i] = Math.min(
              dist[i],
              dist[i - 1] + 1,
              dist[i - sw] + 1,
              dist[i - sw - 1] + D2,
              dist[i - sw + 1] + D2,
            );
          }
        }
        for (let y = sh - 2; y >= 0; y--) {
          for (let x = sw - 2; x >= 1; x--) {
            const i = y * sw + x;
            if (dist[i] === 0) continue;
            dist[i] = Math.min(
              dist[i],
              dist[i + 1] + 1,
              dist[i + sw] + 1,
              dist[i + sw + 1] + D2,
              dist[i + sw - 1] + D2,
            );
          }
        }

        let maxD = 0;
        for (let i = 0; i < dist.length; i++) {
          if (dist[i] < INF && dist[i] > maxD) maxD = dist[i];
        }
        if (maxD < 2) return;

        const threshold = maxD * 0.85;
        const ccx = sw / 2;
        const ccy = sh / 2;
        let best = -1;
        let bestCenterDist = Infinity;
        for (let i = 0; i < dist.length; i++) {
          if (dist[i] >= threshold && dist[i] < INF) {
            const x = i % sw;
            const y = (i - x) / sw;
            const cd = Math.hypot(x - ccx, y - ccy);
            if (cd < bestCenterDist) {
              bestCenterDist = cd;
              best = i;
            }
          }
        }
        if (best < 0) return;
        const bx = best % sw;
        const by = (best - bx) / sw;
        layout.focalX = (bx + 0.5) / s;
        layout.focalY = (by + 0.5) / s;
        layout.radius = Math.max(2, (dist[best] - 1) / s);
      };

      // Zoom at which the black disc around the focal point covers the whole screen.
      const getCoverZoom = () => {
        const halfDiag = Math.hypot(layout.w, layout.h) / 2;
        return Math.max(2, (halfDiag / (layout.radius * 0.85)) * 1.05);
      };

      const render = (p: number) => {
        const { w, h, dpr } = layout;
        const clamped = Math.min(1, Math.max(0, p));
        const z = Math.pow(getCoverZoom(), clamped);
        const pan = Math.min(1, clamped * 1.6);
        const smoothPan = pan * pan * (3 - 2 * pan);
        const camX = w / 2 + (layout.focalX - w / 2) * smoothPan;
        const camY = h / 2 + (layout.focalY - h / 2) * smoothPan;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const fsx = w / 2 + (layout.focalX - camX) * z;
        const fsy = h / 2 + (layout.focalY - camY) * z;
        const far = Math.max(
          Math.hypot(fsx, fsy),
          Math.hypot(w - fsx, fsy),
          Math.hypot(fsx, h - fsy),
          Math.hypot(w - fsx, h - fsy),
        );
        if (z * layout.radius * 0.85 >= far) {
          ctx.fillStyle = READY_INK;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          return;
        }
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, "#2563eb");
        grad.addColorStop(0.5, "#3b82f6");
        grad.addColorStop(1, "#60a5fa");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(
          dpr * z,
          0,
          0,
          dpr * z,
          dpr * (w / 2 - camX * z),
          dpr * (h / 2 - camY * z),
        );
        drawComposition(ctx, true);
      };

      let cancelled = false;
      const relayout = () => {
        readFonts();
        measureLayout();
        computeFocal();
        render(zoomState.p);
      };
      relayout();

      if (document.fonts) {
        Promise.all([
          document.fonts.load(`700 100px ${layout.displayFont}`),
          document.fonts.load(`700 20px ${layout.bodyFont}`),
          document.fonts.ready,
        ])
          .then(() => {
            if (!cancelled) relayout();
          })
          .catch(() => {});
      }
      ScrollTrigger.addEventListener("refreshInit", relayout);

      gsap.set(contact, { autoAlpha: 0 });
      gsap.set(".contact-line", { y: 24, opacity: 0 });

      const getHorizontalDist = () =>
        Math.max(0, track.scrollWidth - (section.clientWidth || window.innerWidth));
      const getHorizScroll = () =>
        SHOW_PROJECTS ? Math.round(getHorizontalDist() * 0.56) : getHorizontalDist();
      const getZoomDist = () =>
        Math.max(window.innerHeight * 2.0, window.innerWidth * 1.2);
      const getHoldDist = () => Math.round(window.innerHeight * 0.45);

      const horizDur = Math.max(400, getHorizScroll()) / 1000;
      const pauseAfterHoriz = 0.08;
      const zoomStart = horizDur + pauseAfterHoriz;
      const zoomDur = Math.max(800, getZoomDist()) / 1000;
      const contactStart = zoomStart + zoomDur;
      const contactFadeDur = 0.08;
      const contactLinesDur = 0.14;
      const endHoldDur = Math.max(
        0.18,
        Math.max(200, getHoldDist()) / 1000 - contactFadeDur,
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getHorizScroll() + getZoomDist() + getHoldDist()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!SHOW_PROJECTS) return;
            const totalDur = timelineMetaRef.current.totalDur;
            const horizFraction = horizDur / totalDur;
            const horizProgress = Math.min(1, Math.max(0, self.progress / horizFraction));
            const panelFloat = horizProgress * (PROJECTS.length + 1);

            if (railRef.current) {
              const showRail = panelFloat >= 0.45 && panelFloat <= PROJECTS.length + 0.35;
              railRef.current.style.opacity = showRail ? "1" : "0";
              railRef.current.style.pointerEvents = showRail ? "auto" : "none";
            }

            const nextIdx = Math.min(
              PROJECTS.length - 1,
              Math.max(0, Math.round(panelFloat) - 1),
            );
            if (nextIdx !== lastActiveIdxRef.current) {
              lastActiveIdxRef.current = nextIdx;
              setActiveCaseIdx(nextIdx);
            }
          },
        },
      });

      // 1) Horizontal scroll through projects (or About -> READY?), stopping on READY?
      tl.to(track, { x: () => -getHorizontalDist(), ease: "none", duration: horizDur }, 0);

      // 2) Exponential (optically constant) zoom into the thickest black point; at p=1 the screen is fully black
      tl.to(
        zoomState,
        { p: 1, duration: zoomDur, ease: "none", onUpdate: () => render(zoomState.p) },
        zoomStart,
      );

      // 3) Only after the screen is fully black, the next content appears
      tl.to(contact, { autoAlpha: 1, duration: contactFadeDur, ease: "none" }, contactStart);
      tl.to(
        ".contact-line",
        { y: 0, opacity: 1, stagger: 0.02, duration: contactLinesDur, ease: "power2.out" },
        contactStart + 0.01,
      );

      // 4) Short hold, then the pin releases and normal vertical scroll continues
      tl.to({}, { duration: endHoldDur }, contactStart + contactFadeDur);

      timelineMetaRef.current = { horizDur, totalDur: tl.duration() };
      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      return () => {
        cancelled = true;
        ScrollTrigger.removeEventListener("refreshInit", relayout);
      };
    },
    { scope: sectionRef },
  );

  const activeLightbox = lightboxIdx !== null ? PROJECTS[lightboxIdx] : null;
  const activeLightboxItem = activeLightbox ? t.projects.items[activeLightbox.id] : null;

  return (
    <>
      <section
        id={SHOW_PROJECTS ? "projects" : "about"}
        ref={sectionRef}
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          height: "100vh",
          background: "var(--bg)",
        }}
      >
        <div
          ref={trackRef}
          style={{
            display: "flex",
            flexWrap: "nowrap",
            width: "100%",
            height: "100%",
            willChange: "transform",
          }}
        >
          {SHOW_PROJECTS ? (
            <>
              <IntroPanel />

              {PROJECTS.map((p, idx) => {
                const item = t.projects.items[p.id];
                const isFullStack = p.role === "fullstack";
                const indexText = String(idx + 1).padStart(2, "0");
                const totalText = String(PROJECTS.length).padStart(2, "0");

                return (
                  <article key={p.id} className="project-slide">
                    {/* Brand atmospheric glow */}
                    <div
                      aria-hidden="true"
                      className="project-ambient-glow"
                      style={{
                        background: `radial-gradient(ellipse 68% 72% at 72% 48%, ${p.accent}36 0%, rgba(29, 78, 216, 0.16) 46%, transparent 74%)`,
                      }}
                    />

                    {/* Edge-dissolved full-bleed case artwork (no rectangular box) */}
                    <div className="project-bleed-stage" aria-hidden="true">
                      <Image
                        src={p.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 900px) 100vw, 72vw"
                        className="project-bleed-img"
                        style={{
                          objectFit: "cover",
                          objectPosition: p.imagePosition ?? "50% 32%",
                        }}
                      />
                    </div>

                    {/* Seamless atmospheric scrim ensuring high text contrast */}
                    <div aria-hidden="true" className="project-scrim" />

                    {/* Clickable hotspot over right-side showcase to open full preview */}
                    <button
                      type="button"
                      className="project-stage-trigger"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`${t.projects.inspectCase}: ${item.title}`}
                    >
                      <span className="project-stage-pill">
                        {t.projects.inspectCase}
                        <span aria-hidden="true">↗</span>
                      </span>
                    </button>

                    {/* Editorial container */}
                    <div className="project-slide-inner">
                      {/* Giant watermark index */}
                      <span aria-hidden="true" className="project-watermark">
                        {indexText}
                      </span>

                      <div className="project-content">
                        {/* Meta row: counter, role pill, company & year */}
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: "0.65rem",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              color: "var(--text-muted)",
                              letterSpacing: "0.14em",
                            }}
                          >
                            {indexText} / {totalText}
                          </span>

                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.4rem",
                              fontFamily: "var(--font-body)",
                              fontSize: "0.7rem",
                              fontWeight: 600,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              padding: "0.24rem 0.7rem",
                              borderRadius: "100px",
                              backgroundColor: isFullStack
                                ? "rgba(59, 130, 246, 0.16)"
                                : "rgba(147, 197, 253, 0.13)",
                              color: isFullStack ? "#60a5fa" : "#93c5fd",
                              border: isFullStack
                                ? "1px solid rgba(59, 130, 246, 0.45)"
                                : "1px solid rgba(147, 197, 253, 0.38)",
                            }}
                          >
                            <span
                              style={{
                                width: "6px",
                                height: "6px",
                                borderRadius: "50%",
                                backgroundColor: isFullStack ? "#60a5fa" : "#93c5fd",
                                boxShadow: isFullStack
                                  ? "0 0 8px #60a5fa"
                                  : "0 0 8px #93c5fd",
                              }}
                            />
                            {t.projects.roles[p.role]}
                          </span>

                          <span
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "0.75rem",
                              color: "var(--text-muted)",
                              letterSpacing: "0.04em",
                            }}
                          >
                            {p.company} · {p.year}
                          </span>
                        </div>

                        {/* Type label */}
                        <span
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.74rem",
                            fontWeight: 600,
                            color: p.accent,
                            letterSpacing: "0.16em",
                            textTransform: "uppercase",
                          }}
                        >
                          {item.type}
                        </span>

                        {/* Title */}
                        <h3 className="project-title">{item.title}</h3>

                        {/* Description */}
                        <p className="project-description">{item.description}</p>

                        {/* Tech stack */}
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.4rem",
                            marginTop: "0.15rem",
                          }}
                        >
                          {p.tech.map((techName) => (
                            <span key={techName} className="project-tech-pill">
                              {techName}
                            </span>
                          ))}
                        </div>

                        {/* Action buttons */}
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: "0.75rem",
                            marginTop: "0.35rem",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => setLightboxIdx(idx)}
                            className="project-inspect-btn"
                          >
                            <span>{t.projects.inspectCase}</span>
                            <span aria-hidden="true">↗</span>
                          </button>

                          {p.href && p.href !== "#" && (
                            <a
                              href={p.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-link-btn"
                            >
                              {t.projects.viewProject}
                              <span aria-hidden="true">→</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </>
          ) : (
            <div
              data-about-scroll="true"
              style={{
                flex: "0 0 100%",
                width: "100%",
                height: "100vh",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                overflowY: "auto",
                background: "var(--bg)",
              }}
            >
              <AboutSection embedded />
            </div>
          )}

          {/* ── Last slide: READY? canvas portal → contact ── */}
          <div
            ref={portalSlideRef}
            style={{
              flex: "0 0 100%",
              width: "100%",
              height: "100vh",
              position: "relative",
              overflow: "hidden",
              background: READY_PORTAL_BG,
            }}
          >
            <canvas
              ref={portalCanvasRef}
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                display: "block",
                zIndex: 1,
              }}
            />

            {/* Contact content — fades in only once the screen is fully black */}
            <div
              ref={contactRef}
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "6rem clamp(1.5rem, 5vw, 4rem)",
                background: "var(--bg)",
              }}
            >
              <p
                className="contact-line"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--accent)",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginBottom: "1.5rem",
                }}
              >
                {t.projects.contactOverlay.eyebrow}
              </p>

              <h2
                className="contact-line"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 7vw, 6rem)",
                  fontWeight: 700,
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  color: "var(--text)",
                  textTransform: "uppercase",
                  marginBottom: "2.5rem",
                  maxWidth: "900px",
                }}
              >
                {t.projects.contactOverlay.headingLine1}
                <br />
                {t.projects.contactOverlay.headingLine2Prefix}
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
                  {t.projects.contactOverlay.headingItalic}
                </span>
              </h2>

              <p
                className="contact-line"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                  color: "var(--text-muted)",
                  lineHeight: 1.7,
                  maxWidth: "520px",
                  marginBottom: "3rem",
                }}
              >
                {t.projects.contactOverlay.description}
              </p>

              <div
                className="contact-line"
                style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
              >
                <a
                  href="mailto:joji.contato@hotmail.com"
                  className="accent-gradient-btn"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    padding: "0.85rem 2rem",
                    borderRadius: "4px",
                    letterSpacing: "0.03em",
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  {t.projects.contactOverlay.sendMessage}
                </a>

                <a
                  href="https://www.linkedin.com/in/joji-ariki"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    backgroundColor: "transparent",
                    padding: "0.85rem 2rem",
                    borderRadius: "4px",
                    border: "1px solid var(--bg-border)",
                    letterSpacing: "0.03em",
                    display: "inline-block",
                    transition: "border-color 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--text-dim)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--bg-border)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  LinkedIn
                </a>
              </div>

              <div
                className="contact-line"
                style={{
                  marginTop: "auto",
                  paddingTop: "4rem",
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
                  <span>{t.projects.contactOverlay.copyright}</span>
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8rem",
                    color: "var(--text-dim)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {t.projects.contactOverlay.builtWith}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Pinned Quick-Jump Case Rail */}
        {SHOW_PROJECTS && (
          <div ref={railRef} className="projects-rail" style={{ opacity: 0, pointerEvents: "none" }}>
            <div className="projects-rail-info">
              <span className="projects-rail-counter">
                {String(activeCaseIdx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
              </span>
              <span className="projects-rail-name">
                {t.projects.items[PROJECTS[activeCaseIdx].id].title}
              </span>
            </div>

            <div className="projects-rail-dots" role="tablist" aria-label={t.projects.eyebrow}>
              {PROJECTS.map((proj, idx) => {
                const isActive = idx === activeCaseIdx;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${String(idx + 1).padStart(2, "0")} — ${t.projects.items[proj.id].title}`}
                    onClick={() => jumpToCase(idx)}
                    className={`projects-rail-dot ${isActive ? "is-active" : ""}`}
                  />
                );
              })}
            </div>

            <div className="projects-rail-arrows">
              <button
                type="button"
                aria-label={t.projects.previousCase}
                disabled={activeCaseIdx === 0}
                onClick={() => jumpToCase(Math.max(0, activeCaseIdx - 1))}
                className="projects-rail-arrow"
              >
                ←
              </button>
              <button
                type="button"
                aria-label={t.projects.nextCase}
                disabled={activeCaseIdx === PROJECTS.length - 1}
                onClick={() => jumpToCase(Math.min(PROJECTS.length - 1, activeCaseIdx + 1))}
                className="projects-rail-arrow"
              >
                →
              </button>
            </div>
          </div>
        )}

        <style>{`
          .project-slide {
            position: relative;
            flex: 0 0 100%;
            width: 100%;
            height: 100vh;
            overflow: hidden;
            background-color: var(--bg);
            display: flex;
            align-items: center;
          }
          .project-ambient-glow {
            position: absolute;
            inset: 0;
            z-index: 0;
            pointer-events: none;
          }
          .project-bleed-stage {
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            width: 72%;
            z-index: 1;
            overflow: hidden;
            pointer-events: none;
            -webkit-mask-image:
              linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.25) 14%, rgba(0, 0, 0, 0.9) 38%, #000 66%, rgba(0, 0, 0, 0.85) 100%),
              linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.72) 10%, #000 22%, #000 78%, transparent 100%);
            -webkit-mask-composite: source-in;
            mask-image:
              linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.25) 14%, rgba(0, 0, 0, 0.9) 38%, #000 66%, rgba(0, 0, 0, 0.85) 100%),
              linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.72) 10%, #000 22%, #000 78%, transparent 100%);
            mask-composite: intersect;
          }
          .project-bleed-img {
            transform: scale(1.06);
            transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .project-slide:hover .project-bleed-img {
            transform: scale(1.1);
          }
          .project-scrim {
            position: absolute;
            inset: 0;
            z-index: 2;
            pointer-events: none;
            background: linear-gradient(
              90deg,
              #050811 0%,
              rgba(5, 8, 17, 0.96) 24%,
              rgba(5, 8, 17, 0.74) 40%,
              rgba(5, 8, 17, 0.22) 64%,
              rgba(5, 8, 17, 0.26) 100%
            );
          }
          .project-stage-trigger {
            position: absolute;
            top: 88px;
            right: 0;
            bottom: 84px;
            width: 48%;
            z-index: 2;
            background: transparent;
            border: none;
            cursor: zoom-in;
            display: flex;
            align-items: flex-end;
            justify-content: flex-end;
            padding: 1.5rem clamp(1.5rem, 4vw, 3.5rem);
          }
          .project-stage-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.45rem 0.95rem;
            border-radius: 100px;
            background: rgba(5, 8, 17, 0.80);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.14);
            font-family: var(--font-body);
            font-size: 0.74rem;
            font-weight: 600;
            letter-spacing: 0.06em;
            color: var(--text);
            opacity: 0;
            transform: translateY(6px);
            transition: opacity 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
          }
          .project-stage-trigger:hover .project-stage-pill,
          .project-stage-trigger:focus-visible .project-stage-pill {
            opacity: 1;
            transform: translateY(0);
            border-color: rgba(59, 130, 246, 0.6);
          }
          .project-slide-inner {
            position: relative;
            z-index: 3;
            width: 100%;
            max-width: 1360px;
            margin: 0 auto;
            padding: 5.5rem clamp(1.5rem, 5vw, 4rem) 5.5rem;
            pointer-events: none;
          }
          .project-watermark {
            position: absolute;
            top: clamp(2.5rem, 7vh, 4.5rem);
            left: clamp(1rem, 4vw, 3.2rem);
            font-family: var(--font-display);
            font-size: clamp(6.5rem, 15vw, 13rem);
            font-weight: 700;
            line-height: 0.85;
            color: transparent;
            -webkit-text-stroke: 1px rgba(255, 255, 255, 0.055);
            user-select: none;
            pointer-events: none;
          }
          .project-content {
            position: relative;
            max-width: 560px;
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
            pointer-events: auto;
          }
          .project-title {
            font-family: var(--font-display);
            font-size: clamp(1.65rem, 3.5vw, 3rem);
            font-weight: 700;
            color: var(--text);
            letter-spacing: -0.02em;
            line-height: 1.04;
            text-transform: uppercase;
            text-shadow: 0 4px 28px rgba(0, 0, 0, 0.65);
          }
          .project-description {
            font-family: var(--font-body);
            font-size: clamp(0.88rem, 1.15vw, 1.02rem);
            color: #bdbdbd;
            line-height: 1.66;
            max-width: 500px;
          }
          .project-tech-pill {
            font-family: var(--font-body);
            font-size: 0.72rem;
            color: #d4d4d4;
            background-color: rgba(11, 17, 32, 0.76);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.26rem 0.68rem;
            border-radius: 100px;
            letter-spacing: 0.03em;
          }
          .project-inspect-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            font-family: var(--font-body);
            font-size: 0.8rem;
            font-weight: 600;
            letter-spacing: 0.05em;
            color: #93c5fd;
            background: rgba(37, 99, 235, 0.2);
            border: 1px solid rgba(59, 130, 246, 0.45);
            padding: 0.55rem 1.05rem;
            border-radius: 6px;
            cursor: pointer;
            transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
          }
          .project-inspect-btn:hover {
            background: rgba(59, 130, 246, 0.28);
            color: #ffffff;
            border-color: #60a5fa;
            transform: translateY(-1px);
          }
          .project-link-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            font-family: var(--font-body);
            font-size: 0.82rem;
            font-weight: 600;
            color: var(--text);
            letter-spacing: 0.04em;
            padding: 0.55rem 0.9rem;
            border-radius: 6px;
            border: 1px solid rgba(255, 255, 255, 0.14);
            transition: border-color 0.2s ease, color 0.2s ease;
          }
          .project-link-btn:hover {
            border-color: var(--accent);
            color: var(--accent);
          }

          /* Quick-Jump Rail */
          .projects-rail {
            position: absolute;
            left: clamp(1.25rem, 5vw, 4rem);
            right: clamp(1.25rem, 5vw, 4rem);
            bottom: clamp(1rem, 2.6vh, 1.65rem);
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            padding: 0.65rem 1rem;
            border-radius: 12px;
            background: rgba(11, 17, 32, 0.78);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.09);
            transition: opacity 0.25s ease;
          }
          .projects-rail-info {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            min-width: 0;
          }
          .projects-rail-counter {
            font-family: var(--font-body);
            font-size: 0.74rem;
            font-weight: 600;
            color: var(--accent);
            letter-spacing: 0.1em;
            white-space: nowrap;
          }
          .projects-rail-name {
            font-family: var(--font-body);
            font-size: 0.78rem;
            color: var(--text-muted);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 240px;
          }
          .projects-rail-dots {
            display: flex;
            align-items: center;
            gap: 0.45rem;
          }
          .projects-rail-dot {
            width: 8px;
            height: 8px;
            border-radius: 100px;
            border: none;
            padding: 0;
            background: rgba(255, 255, 255, 0.22);
            cursor: pointer;
            transition: width 0.25s ease, background-color 0.25s ease;
          }
          .projects-rail-dot:hover {
            background: rgba(255, 255, 255, 0.5);
          }
          .projects-rail-dot.is-active {
            width: 28px;
            background: var(--accent-gradient);
          }
          .projects-rail-arrows {
            display: flex;
            align-items: center;
            gap: 0.4rem;
          }
          .projects-rail-arrow {
            width: 30px;
            height: 30px;
            border-radius: 6px;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.03);
            color: var(--text);
            font-family: var(--font-body);
            font-size: 0.85rem;
            cursor: pointer;
            display: grid;
            place-items: center;
            transition: border-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;
          }
          .projects-rail-arrow:hover:not(:disabled) {
            border-color: var(--accent);
            color: var(--accent);
          }
          .projects-rail-arrow:disabled {
            opacity: 0.3;
            cursor: default;
          }

          @media (max-width: 900px) {
            .project-slide {
              align-items: flex-end;
            }
            .project-bleed-stage {
              top: 0;
              left: 0;
              right: 0;
              bottom: auto;
              width: 100%;
              height: 54vh;
              -webkit-mask-image: linear-gradient(
                to bottom,
                rgba(0, 0, 0, 0.45) 0%,
                #000 18%,
                #000 54%,
                transparent 100%
              );
              -webkit-mask-composite: source-over;
              mask-image: linear-gradient(
                to bottom,
                rgba(0, 0, 0, 0.45) 0%,
                #000 18%,
                #000 54%,
                transparent 100%
              );
              mask-composite: add;
            }
            .project-scrim {
              background: linear-gradient(
                to top,
                #050811 0%,
                #050811 44%,
                rgba(5, 8, 17, 0.86) 58%,
                rgba(5, 8, 17, 0.22) 82%,
                rgba(5, 8, 17, 0.58) 100%
              );
            }
            .project-stage-trigger {
              display: none;
            }
            .project-slide-inner {
              padding: 0 1.25rem 4.75rem;
            }
            .project-watermark {
              display: none;
            }
            .project-content {
              gap: 0.6rem;
              max-width: 100%;
            }
            .project-title {
              font-size: clamp(1.3rem, 5.5vw, 1.8rem);
            }
            .project-description {
              font-size: 0.84rem;
              line-height: 1.5;
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
            .projects-rail {
              padding: 0.5rem 0.75rem;
              bottom: 0.75rem;
            }
            .projects-rail-name {
              display: none;
            }
          }
        `}</style>
      </section>

      {/* Fullscreen Case Lightbox */}
      {SHOW_PROJECTS && activeLightbox && activeLightboxItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIdx(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            backgroundColor: "rgba(5, 8, 17, 0.92)",
            backdropFilter: "blur(14px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(1rem, 3vw, 2.25rem)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "1080px",
              maxHeight: "92vh",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--bg-border)",
              borderRadius: "14px",
              padding: "clamp(1rem, 2.2vw, 1.5rem)",
              overflowY: "auto",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--accent)",
                    letterSpacing: "0.12em",
                  }}
                >
                  {String(lightboxIdx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    padding: "0.2rem 0.65rem",
                    borderRadius: "100px",
                    backgroundColor:
                      activeLightbox.role === "fullstack"
                        ? "rgba(59, 130, 246, 0.16)"
                        : "rgba(147, 197, 253, 0.13)",
                    color: activeLightbox.role === "fullstack" ? "#60a5fa" : "#93c5fd",
                    border:
                      activeLightbox.role === "fullstack"
                        ? "1px solid rgba(59, 130, 246, 0.45)"
                        : "1px solid rgba(147, 197, 253, 0.38)",
                  }}
                >
                  {t.projects.roles[activeLightbox.role]}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {activeLightbox.company} · {activeLightbox.year}
                </span>
              </div>

              <button
                type="button"
                aria-label={t.projects.closePreview}
                onClick={() => setLightboxIdx(null)}
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  border: "1px solid var(--bg-border)",
                  background: "rgba(255, 255, 255, 0.04)",
                  color: "var(--text)",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                ×
              </button>
            </div>

            {/* Full uncropped artwork */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "clamp(240px, 56vh, 580px)",
                borderRadius: "10px",
                overflow: "hidden",
                backgroundColor: "#050811",
              }}
            >
              <Image
                src={activeLightbox.image}
                alt={activeLightboxItem.title}
                fill
                sizes="(max-width: 1080px) 94vw, 1020px"
                style={{ objectFit: "contain" }}
              />
            </div>

            {/* Details & prev/next controls */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "1.25rem",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.15rem, 2.2vw, 1.65rem)",
                    fontWeight: 700,
                    color: "var(--text)",
                    textTransform: "uppercase",
                  }}
                >
                  {activeLightboxItem.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                  }}
                >
                  {activeLightboxItem.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.25rem" }}>
                  {activeLightbox.tech.map((techName) => (
                    <span key={techName} className="project-tech-pill">
                      {techName}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <button
                  type="button"
                  aria-label={t.projects.previousCase}
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + PROJECTS.length) % PROJECTS.length)
                  }
                  className="projects-rail-arrow"
                  style={{ width: "38px", height: "38px" }}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label={t.projects.nextCase}
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % PROJECTS.length)}
                  className="projects-rail-arrow"
                  style={{ width: "38px", height: "38px" }}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
