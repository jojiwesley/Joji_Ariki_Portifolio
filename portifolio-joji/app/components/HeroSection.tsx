"use client";

import { useCallback, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../context/LanguageContext";
import HiringModal from "./HiringModal";
import heroPortrait1 from "@/public/images/joji-hero-portrait.png";
import heroPortrait2 from "@/public/images/joji-hero-portrait-2.png";
import heroPortrait3 from "@/public/images/joji-hero-portrait-3.png";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface HeroPortrait {
  image: StaticImageData;
  offsetX: number;
  offsetY: number;
  scale: number;
}

const heroPortraits: HeroPortrait[] = [
  {
    image: heroPortrait1,
    offsetX: 7.8,
    offsetY: 0,
    scale: 1,
  },
  {
    image: heroPortrait2,
    offsetX: 0,
    offsetY: 4.0,
    scale: 1.03,
  },
  {
    image: heroPortrait3,
    offsetX: 0.2,
    offsetY: 4.2,
    scale: 1.04,
  },
];

const STATIC_W = 240;
const STATIC_H = 216;

const socialLinks = [
  { label: "GitHub", href: "https://github.com/jojiwesley" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/joji-ariki" },
  { label: "WhatsApp", href: "https://wa.me/5516988347995" },
];

export default function HeroSection() {
  const { t } = useLanguage();
  const [hiringOpen, setHiringOpen] = useState(false);
  const handleCloseHiring = useCallback(() => setHiringOpen(false), []);
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const noiseCanvasRef = useRef<HTMLCanvasElement>(null);
  const scanlineRef = useRef<HTMLDivElement>(null);
  const firstDecodeRef = useRef<HTMLSpanElement>(null);
  const lastDecodeRef = useRef<HTMLSpanElement>(null);
  const triggerDecodeRef = useRef<(() => void) | null>(null);

  useGSAP(
    () => {
      layerRefs.current.forEach((el, idx) => {
        if (el) {
          gsap.set(el, { opacity: idx === 0 ? 1 : 0, x: 0, filter: "none" });
        }
      });
      if (noiseCanvasRef.current) {
        gsap.set(noiseCanvasRef.current, { opacity: 0 });
      }
      if (scanlineRef.current) {
        gsap.set(scanlineRef.current, { opacity: 0, y: 0 });
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]#@*+";
      let decodeTween: gsap.core.Tween | null = null;

      const renderDecoded = (
        el: HTMLSpanElement | null,
        target: string,
        progress: number,
        isGradient: boolean,
      ) => {
        if (!el) return;
        const len = target.length;
        const frag = document.createDocumentFragment();
        for (let i = 0; i < len; i++) {
          const span = document.createElement("span");
          const revealAt = ((i + 1) / len) * 0.78;
          if (progress >= revealAt) {
            span.textContent = target[i];
            if (isGradient) {
              span.className = "accent-gradient-text";
            }
          } else {
            const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            span.textContent = glyph;
            span.style.color = "#93c5fd";
            span.style.webkitTextFillColor = "#93c5fd";
            span.style.textShadow = "0 0 14px rgba(59, 130, 246, 0.7)";
          }
          frag.appendChild(span);
        }
        el.replaceChildren(frag);
      };

      const runTextDecode = () => {
        if (reducedMotion) return;
        if (decodeTween && decodeTween.isActive()) return;
        const state = { p: 0 };
        let lastFrame = 0;
        decodeTween = gsap.to(state, {
          p: 1,
          duration: 1.15,
          ease: "power2.out",
          onUpdate: () => {
            const now = performance.now();
            if (state.p < 1 && now - lastFrame < 38) return;
            lastFrame = now;
            renderDecoded(firstDecodeRef.current, "Joji", state.p, false);
            renderDecoded(lastDecodeRef.current, "Ariki", Math.max(0, (state.p - 0.12) / 0.88), true);
          },
          onComplete: () => {
            renderDecoded(firstDecodeRef.current, "Joji", 1, false);
            renderDecoded(lastDecodeRef.current, "Ariki", 1, true);
          },
        });
      };

      triggerDecodeRef.current = runTextDecode;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-badge", { opacity: 0, y: 18, duration: 0.65 })
        .from(".hero-headline-lead", { opacity: 0, y: 34, duration: 0.75 }, "-=0.45")
        .from(".hero-name-line", { opacity: 0, y: 44, stagger: 0.12, duration: 0.85 }, "-=0.45")
        .call(runTextDecode, undefined, "-=0.75")
        .from(".hero-desc", { opacity: 0, y: 24, duration: 0.65 }, "-=0.5")
        .from(
          ".hero-cta",
          { opacity: 0, y: 18, stagger: 0.1, duration: 0.55, clearProps: "transform" },
          "-=0.4",
        )
        .from(
          ".hero-social",
          { opacity: 0, y: 10, stagger: 0.07, duration: 0.45 },
          "-=0.35",
        )
        .from(
          ".hero-portrait-wrap",
          { opacity: 0, y: 20, scale: 0.98, duration: 1.0, ease: "power3.out" },
          0.15,
        );

      if (!reducedMotion && containerRef.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          })
          .to(
            ".hero-name-scroll-first",
            { xPercent: 8, y: -26, opacity: 0.35, ease: "none" },
            0,
          )
          .to(
            ".hero-name-scroll-last",
            { xPercent: -6, y: -48, opacity: 0.25, ease: "none" },
            0,
          );
      }

      if (reducedMotion || !stageRef.current || !noiseCanvasRef.current) return;

      const canvas = noiseCanvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = STATIC_W;
      offscreen.height = STATIC_H;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const imgData = offCtx.createImageData(STATIC_W, STATIC_H);
      const buf32 = new Uint32Array(imgData.data.buffer);
      const isLittleEndian =
        new Uint8Array(new Uint32Array([0x11223344]).buffer)[0] === 0x44;

      const packPixel = (r: number, g: number, b: number, a: number) =>
        isLittleEndian
          ? ((a & 0xff) << 24) |
            ((b & 0xff) << 16) |
            ((g & 0xff) << 8) |
            (r & 0xff)
          : ((r & 0xff) << 24) |
            ((g & 0xff) << 16) |
            ((b & 0xff) << 8) |
            (a & 0xff);

      const drawPortraitMask = (idx: number, alpha: number) => {
        const img = imgRefs.current[idx];
        const p = heroPortraits[idx];
        if (!img || !img.complete || img.naturalWidth === 0) return false;

        const fitScale = Math.min(STATIC_W / p.image.width, STATIC_H / p.image.height);
        const drawW = p.image.width * fitScale;
        const drawH = p.image.height * fitScale;
        const baseX = (STATIC_W - drawW) / 2;
        const baseY = STATIC_H - drawH;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate((p.offsetX / 100) * STATIC_W, (p.offsetY / 100) * STATIC_H);
        ctx.translate(STATIC_W * 0.5, STATIC_H);
        ctx.scale(p.scale, p.scale);
        ctx.translate(-STATIC_W * 0.5, -STATIC_H);
        ctx.drawImage(img, baseX, baseY, drawW, drawH);
        ctx.restore();
        return true;
      };

      const drawStaticFrame = (
        intensity: number,
        progress: number,
        fromIdx: number,
        toIdx: number,
      ) => {
        if (intensity <= 0.01) {
          ctx.clearRect(0, 0, STATIC_W, STATIC_H);
          return;
        }

        const band1 = ((progress * 1.45) % 1) * STATIC_H;
        const band2 = ((progress * 2.15 + 0.42) % 1) * STATIC_H;
        const band3 = ((progress * 0.9 + 0.72) % 1) * STATIC_H;

        for (let y = 0; y < STATIC_H; y++) {
          const scanlineDim = (y & 1) === 0 ? 0.65 : 1.0;
          const inBand =
            Math.abs(y - band1) < 9 ||
            Math.abs(y - band2) < 5 ||
            Math.abs(y - band3) < 3.5;
          const bandBoost = inBand ? 1.38 : 1.0;
          const rowShift = inBand ? Math.floor((Math.random() - 0.5) * 10) : 0;

          const rowOffset = y * STATIC_W;
          for (let x = 0; x < STATIC_W; x++) {
            const sx = (x + rowShift + STATIC_W) % STATIC_W;
            const grain = Math.random();
            if (inBand && grain > 0.948) {
              // Subtle Electric & Ice Blue phosphor specks inside CRT tracking bands
              const alpha = Math.min(255, Math.round(230 * intensity));
              buf32[rowOffset + sx] =
                grain > 0.974
                  ? packPixel(147, 197, 253, alpha)
                  : packPixel(59, 130, 246, alpha);
            } else {
              const lum = Math.min(
                255,
                Math.round(grain * 235 * scanlineDim * bandBoost),
              );
              const alpha = Math.min(
                255,
                Math.round((95 + grain * 150) * intensity * (inBand ? 1.15 : 0.9)),
              );
              buf32[rowOffset + sx] = packPixel(lum, lum, lum, alpha);
            }
          }
        }

        offCtx.putImageData(imgData, 0, 0);

        ctx.clearRect(0, 0, STATIC_W, STATIC_H);
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(offscreen, 0, 0);

        // Mask the static onto the portrait silhouette so it never shows a box
        ctx.globalCompositeOperation = "destination-in";
        let masked = false;
        if (progress < 0.32) {
          masked = drawPortraitMask(fromIdx, 1);
        } else if (progress <= 0.68) {
          const blend = (progress - 0.32) / 0.36;
          const m1 = drawPortraitMask(fromIdx, Math.max(0.3, 1 - blend));
          const m2 = drawPortraitMask(toIdx, Math.max(0.3, blend));
          masked = m1 || m2;
        } else {
          masked = drawPortraitMask(toIdx, 1);
        }

        if (!masked) {
          const grad = ctx.createRadialGradient(
            STATIC_W * 0.5,
            STATIC_H * 0.5,
            STATIC_W * 0.08,
            STATIC_W * 0.5,
            STATIC_H * 0.5,
            STATIC_W * 0.45,
          );
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, STATIC_W, STATIC_H);
        }

        ctx.globalCompositeOperation = "source-over";
      };

      let isHeroVisible = true;
      const observer = new IntersectionObserver(
        ([entry]) => {
          isHeroVisible = entry?.isIntersecting ?? true;
        },
        { threshold: 0.1 },
      );
      if (containerRef.current) {
        observer.observe(containerRef.current);
      }

      let currentIdx = 0;
      let nextTimer: gsap.core.Tween | null = null;
      let swapTl: gsap.core.Timeline | null = null;

      const scheduleSwap = (delaySeconds: number) => {
        nextTimer = gsap.delayedCall(delaySeconds, () => {
          if (!stageRef.current || !noiseCanvasRef.current) return;
          if (!isHeroVisible || document.hidden) {
            scheduleSwap(1.0);
            return;
          }

          const fromIdx = currentIdx;
          const toIdx = (currentIdx + 1) % heroPortraits.length;
          const fromLayer = layerRefs.current[fromIdx];
          const toLayer = layerRefs.current[toIdx];
          if (!fromLayer || !toLayer) return;

          const fx = { progress: 0, intensity: 0 };
          const stageH = stageRef.current.clientHeight || 600;

          swapTl = gsap.timeline({
            onComplete: () => {
              ctx.clearRect(0, 0, STATIC_W, STATIC_H);
              gsap.set(fromLayer, { opacity: 0, x: 0, filter: "none" });
              gsap.set(toLayer, { opacity: 1, x: 0, filter: "none" });
              if (noiseCanvasRef.current) {
                gsap.set(noiseCanvasRef.current, { opacity: 0 });
              }
              if (scanlineRef.current) {
                gsap.set(scanlineRef.current, { opacity: 0, y: 0 });
              }
              currentIdx = toIdx;
              scheduleSwap(3.4);
            },
          });

          // Drive CRT static canvas frames smoothly across the 0.46s transition
          swapTl
            .to(
              fx,
              {
                progress: 1,
                duration: 0.46,
                ease: "none",
                onUpdate: () =>
                  drawStaticFrame(fx.intensity, fx.progress, fromIdx, toIdx),
              },
              0,
            )
            // Phase 1: signal instability + static rise (0.00s -> 0.10s)
            .to(
              fx,
              { intensity: 1, duration: 0.1, ease: "power2.in" },
              0,
            )
            .to(
              noiseCanvasRef.current,
              { opacity: 0.9, duration: 0.09, ease: "power2.in" },
              0,
            )
            .to(
              fromLayer,
              {
                x: -4,
                filter: "contrast(1.32) brightness(1.12)",
                duration: 0.05,
                ease: "power1.inOut",
              },
              0.02,
            )
            .to(
              fromLayer,
              { x: 3, duration: 0.05, ease: "power1.inOut" },
              0.07,
            )
            // Phase 2: CRT scanline sweep + crossfade (0.10s -> 0.24s)
            .fromTo(
              scanlineRef.current,
              { y: stageH * 0.08, opacity: 0 },
              {
                y: stageH * 0.92,
                keyframes: [
                  { opacity: 0.55, duration: 0.04 },
                  { opacity: 0.5, duration: 0.08 },
                  { opacity: 0, duration: 0.06 },
                ],
                duration: 0.18,
                ease: "none",
              },
              0.08,
            )
            .to(
              fromLayer,
              { opacity: 0, duration: 0.11, ease: "power1.inOut" },
              0.12,
            )
            .fromTo(
              toLayer,
              {
                opacity: 0,
                x: 5,
                filter: "contrast(1.28) brightness(1.16)",
              },
              {
                opacity: 1,
                x: -2,
                duration: 0.11,
                ease: "power1.inOut",
              },
              0.12,
            )
            // Phase 3: signal lock + static decay (0.24s -> 0.46s)
            .to(
              toLayer,
              {
                x: 0,
                filter: "contrast(1) brightness(1)",
                duration: 0.18,
                ease: "power2.out",
              },
              0.23,
            )
            .to(
              fx,
              { intensity: 0, duration: 0.22, ease: "power2.out" },
              0.24,
            )
            .to(
              noiseCanvasRef.current,
              { opacity: 0, duration: 0.22, ease: "power2.out" },
              0.24,
            );
        });
      };

      scheduleSwap(3.0);

      return () => {
        observer.disconnect();
        nextTimer?.kill();
        swapTl?.kill();
        decodeTween?.kill();
      };
    },
    { scope: containerRef },
  );

  return (
    <>
    <section
      id="home"
      ref={containerRef}
      className="hero-section"
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8rem clamp(1.5rem, 5vw, 4rem) 4rem",
        width: "100%",
      }}
    >
      {/* Subtle Electric Blue ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(ellipse 56% 62% at 74% 55%, rgba(29, 78, 216, 0.34) 0%, rgba(59, 130, 246, 0.16) 40%, rgba(96, 165, 250, 0.06) 64%, transparent 78%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
      {/* Available badge */}
      <div
        className="hero-badge"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          marginBottom: "2rem",
          width: "fit-content",
        }}
      >
        <span
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "var(--accent-gradient)",
            boxShadow: "0 0 10px rgba(59, 130, 246, 0.75)",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: "var(--accent)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {t.hero.badge}
        </span>
      </div>

      {/* Main unified heading ending with animated name */}
      <h1
        className="hero-name"
        aria-label={`${t.hero.rolePrefix}${t.hero.roleItalic}${t.hero.roleSuffix} Joji Ariki`}
        onMouseEnter={() => triggerDecodeRef.current?.()}
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          color: "var(--text)",
          textTransform: "uppercase",
          maxWidth: "700px",
          marginBottom: "1.6rem",
          cursor: "default",
        }}
      >
        <span
          className="hero-headline-lead"
          style={{
            display: "block",
            fontSize: "clamp(1.65rem, 3.6vw, 3.05rem)",
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            marginBottom: "0.75rem",
          }}
        >
          {t.hero.rolePrefix}
          <span
            style={{
              fontFamily: "var(--font-italic)",
              fontStyle: "italic",
              color: "var(--accent-light)",
            }}
          >
            {t.hero.roleItalic}
          </span>
          {t.hero.roleSuffix}
        </span>

        <span
          style={{
            display: "block",
            fontSize: "clamp(2.85rem, 7.6vw, 6.25rem)",
            lineHeight: 0.94,
            letterSpacing: "-0.025em",
          }}
        >
          <span
            className="hero-name-scroll-first"
            style={{ display: "inline-block", willChange: "transform, opacity" }}
          >
            <span
              className="hero-name-line"
              style={{ position: "relative", display: "inline-block" }}
            >
              <span aria-hidden="true" style={{ visibility: "hidden" }}>
                Joji
              </span>
              <span
                ref={firstDecodeRef}
                aria-hidden="true"
                style={{ position: "absolute", inset: 0, whiteSpace: "nowrap" }}
              >
                Joji
              </span>
            </span>
          </span>{" "}
          <span
            className="hero-name-scroll-last"
            style={{ display: "inline-block", willChange: "transform, opacity" }}
          >
            <span
              className="hero-name-line"
              style={{ position: "relative", display: "inline-block" }}
            >
              <span aria-hidden="true" style={{ visibility: "hidden" }}>
                Ariki
              </span>
              <span
                ref={lastDecodeRef}
                aria-hidden="true"
                style={{ position: "absolute", inset: 0, whiteSpace: "nowrap" }}
              >
                <span className="accent-gradient-text">Ariki</span>
              </span>
            </span>
          </span>
        </span>
      </h1>

      {/* Description */}
      <p
        className="hero-desc"
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "clamp(0.95rem, 1.5vw, 1.05rem)",
          color: "var(--text-muted)",
          lineHeight: 1.7,
          maxWidth: "520px",
          marginBottom: "2.5rem",
        }}
      >
        {t.hero.description}
      </p>

      {/* CTA buttons */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "3.5rem",
        }}
      >
        <button
          type="button"
          onClick={() => setHiringOpen(true)}
          className="hero-cta accent-gradient-btn"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.9rem",
            fontWeight: 600,
            padding: "0.75rem 1.75rem",
            borderRadius: "4px",
            border: "none",
            letterSpacing: "0.03em",
            cursor: "pointer",
            display: "inline-block",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          }}
        >
          {t.hero.hireMe}
        </button>
        <a
          href="#contact"
          className="hero-cta"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "var(--text)",
            backgroundColor: "transparent",
            padding: "0.75rem 1.75rem",
            borderRadius: "4px",
            border: "1px solid var(--bg-border)",
            letterSpacing: "0.03em",
            transition: "border-color 0.2s, transform 0.2s",
            display: "inline-block",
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
          {t.hero.contactMe}
        </a>
      </div>

      {/* Social links */}
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        {socialLinks.map((s) => (
          <a
            key={s.href}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.8rem",
              color: "var(--text-dim)",
              letterSpacing: "0.05em",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-dim)")}
          >
            {s.label}
          </a>
        ))}
      </div>
      </div>

      {/* Right-side grayscale cutout portrait with CRT static transition */}
      <div
        className="hero-portrait-wrap"
        style={{
          position: "absolute",
          left: "44%",
          right: "clamp(1rem, 3vw, 3.5rem)",
          bottom: 0,
          justifyContent: "center",
          alignItems: "flex-end",
          zIndex: 1,
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        <div
          ref={stageRef}
          className="hero-portrait-stage"
          style={{
            position: "relative",
            height: "min(90vh, 820px, 48vw)",
            aspectRatio: "655 / 590",
            maxWidth: "100%",
            overflow: "hidden",
            maskImage:
              "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.88) 8%, black 18%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.88) 8%, black 18%, black 100%)",
          }}
        >
          {heroPortraits.map((portrait, idx) => (
            <div
              key={portrait.image.src}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              data-portrait-idx={idx}
              className="hero-portrait-layer"
              style={{
                position: "absolute",
                inset: 0,
                willChange: "opacity, transform",
              }}
            >
              <Image
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={portrait.image}
                alt="Joji Ariki"
                sizes="(max-width: 900px) 92vw, 48vw"
                preload={idx === 0}
                loading={idx === 0 ? undefined : "lazy"}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "bottom center",
                  transformOrigin: "50% 100%",
                  transform: `translate(${portrait.offsetX}%, ${portrait.offsetY}%) scale(${portrait.scale})`,
                }}
              />
            </div>
          ))}

          <canvas
            ref={noiseCanvasRef}
            width={STATIC_W}
            height={STATIC_H}
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              imageRendering: "pixelated",
              pointerEvents: "none",
              opacity: 0,
              zIndex: 2,
            }}
          />

          <div
            ref={scanlineRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: "6%",
              right: "6%",
              height: "10px",
              background:
                "linear-gradient(to bottom, transparent 0%, rgba(29, 78, 216, 0.5) 28%, rgba(59, 130, 246, 0.55) 45%, rgba(255, 255, 255, 0.52) 50%, rgba(147, 197, 253, 0.45) 65%, transparent 100%)",
              mixBlendMode: "screen",
              pointerEvents: "none",
              opacity: 0,
              zIndex: 3,
              willChange: "transform, opacity",
            }}
          />
        </div>
      </div>
    </section>

    <HiringModal open={hiringOpen} onClose={handleCloseHiring} />
    </>
  );
}
