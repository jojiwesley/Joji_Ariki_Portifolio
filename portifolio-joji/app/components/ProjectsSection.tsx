"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../context/LanguageContext";
import type { ProjectNumber } from "../i18n/translations";
import AboutSection from "./AboutSection";
import { SHOW_PROJECTS } from "../config/features";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects: { number: ProjectNumber; tech: string[]; href: string }[] = [
  {
    number: "01",
    tech: ["Next.js", "PostgreSQL", "Stripe", "Tailwind"],
    href: "#",
  },
  {
    number: "02",
    tech: ["React", "Node.js", "TypeScript", "AWS"],
    href: "#",
  },
  {
    number: "03",
    tech: ["TypeScript", "React", "Radix UI", "Storybook"],
    href: "#",
  },
  {
    number: "04",
    tech: ["Node.js", "Docker", "GitHub Actions", "Shell"],
    href: "#",
  },
];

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
          style={{
            fontFamily: "var(--font-italic)",
            fontSize: "1.15em",
            color: "var(--accent)",
            textTransform: "none",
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
        {t.projects.scrollHint}
      </p>
    </div>
  );
}

const READY_GREEN = "#cef441";
const READY_INK = "#050505";

export default function ProjectsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const portalSlideRef = useRef<HTMLDivElement>(null);
  const portalCanvasRef = useRef<HTMLCanvasElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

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
        const display = styles.getPropertyValue("--font-unbounded").trim();
        const body = styles.getPropertyValue("--font-space-grotesk").trim();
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
          c.fillStyle = "rgba(5, 5, 5, 0.72)";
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
        ctx.fillStyle = READY_GREEN;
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
      const getZoomDist = () =>
        Math.max(window.innerHeight * 2.2, window.innerWidth * 1.4);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getHorizontalDist() + getZoomDist()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const horizDur = SHOW_PROJECTS ? 0.5 : 0.28;
      const zoomStart = SHOW_PROJECTS ? 0.52 : 0.32;
      const zoomDur = SHOW_PROJECTS ? 0.36 : 0.52;
      const contactStart = zoomStart + zoomDur;

      // 1) Horizontal scroll through projects (or About -> READY?), stopping on READY?
      tl.to(track, { x: () => -getHorizontalDist(), ease: "none", duration: horizDur }, 0);

      // 2) Exponential (optically constant) zoom into the thickest black point; at p=1 the screen is fully black
      tl.to(
        zoomState,
        { p: 1, duration: zoomDur, ease: "none", onUpdate: () => render(zoomState.p) },
        zoomStart,
      );

      // 3) Only after the screen is fully black, the next content appears
      tl.to(contact, { autoAlpha: 1, duration: 0.04, ease: "none" }, contactStart);
      tl.to(
        ".contact-line",
        { y: 0, opacity: 1, stagger: 0.012, duration: 0.06, ease: "power2.out" },
        contactStart + 0.005,
      );

      // 4) Short hold, then the pin releases and normal vertical scroll continues
      tl.to({}, { duration: 0.04 }, 0.96);

      return () => {
        cancelled = true;
        ScrollTrigger.removeEventListener("refreshInit", relayout);
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      id={SHOW_PROJECTS ? "projects" : "about"}
      ref={sectionRef}
      style={{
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

            {projects.map((p) => {
              const item = t.projects.items[p.number];
              return (
                <a
                  key={p.number}
                  href={p.href}
                  style={{
                    flex: "0 0 100%",
                    width: "100%",
                    height: "100vh",
                    backgroundColor: "var(--bg-card)",
                    padding: "6rem clamp(1.5rem, 5vw, 4rem)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: "1.5rem",
                    transition: "background-color 0.25s",
                    textDecoration: "none",
                    borderLeft: "1px solid var(--bg-border)",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor = "var(--bg-border)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor = "var(--bg-card)")
                  }
                >
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: "var(--text-dim)",
                      letterSpacing: "0.12em",
                    }}
                  >
                    {p.number}
                  </span>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                      fontWeight: 700,
                      color: "var(--text)",
                      letterSpacing: "-0.01em",
                      lineHeight: 1.05,
                      textTransform: "uppercase",
                      maxWidth: "700px",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)",
                      color: "var(--text-muted)",
                      lineHeight: 1.75,
                      maxWidth: "560px",
                    }}
                  >
                    {item.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {p.tech.map((techName) => (
                      <span
                        key={techName}
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.72rem",
                          color: "var(--text-dim)",
                          border: "1px solid var(--bg-border)",
                          padding: "0.2rem 0.6rem",
                          borderRadius: "100px",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {techName}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--accent)",
                      letterSpacing: "0.06em",
                      marginTop: "1rem",
                    }}
                  >
                    {t.projects.viewProject}
                    <span style={{ fontSize: "1rem" }}>→</span>
                  </div>
                </a>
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
            backgroundColor: READY_GREEN,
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
                  style={{
                    fontFamily: "var(--font-italic)",
                    fontSize: "1.15em",
                    color: "var(--accent)",
                    textTransform: "none",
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
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--bg)",
                    backgroundColor: "var(--accent)",
                    padding: "0.85rem 2rem",
                    borderRadius: "4px",
                    letterSpacing: "0.03em",
                    display: "inline-block",
                    transition: "background-color 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "var(--accent-light)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "var(--accent)";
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
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8rem",
                    color: "var(--text-dim)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {t.projects.contactOverlay.copyright}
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
    </section>
  );
}
