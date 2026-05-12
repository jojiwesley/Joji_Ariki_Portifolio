@AGENTS.md

# Next.js / React — SSR & Component Rules

## Component model (App Router)

- Default to **Server Components**. Add `'use client'` only when you need browser APIs, event handlers, hooks, or animation libraries.
- Never import GSAP, Three.js, Lenis, or Swup at the module level of a Server Component — they are client-only. Wrap them in a `'use client'` component and lazy-import with `next/dynamic` when needed.
- Keep data-fetching in Server Components (`async/await` at component level). Pass serialisable props down to Client Components.
- Use `Suspense` + `loading.tsx` for async boundaries; never block the server render waiting for non-critical data.

## Client Component patterns

```tsx
"use client";
// Good: browser-only lib in a leaf Client Component
import { useEffect, useRef } from "react";
```

## Dynamic imports for heavy libs

```tsx
const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });
```

## Image & font

- Always use `next/image` — never raw `<img>`.
- Load fonts via `next/font` in the root layout, not CSS `@import`.

---

# GSAP v3

## Setup (React / Next.js)

```tsx
"use client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);
```

## Always use `useGSAP` — never raw `useEffect` for animations

```tsx
const container = useRef<HTMLDivElement>(null);

useGSAP(
  () => {
    gsap.from(".box", { opacity: 0, y: 40, duration: 1 });
  },
  { scope: container },
); // scope keeps selectors local
```

## Cleanup is automatic with `useGSAP` — no manual `revert()` needed

- For imperative code outside React use `gsap.context()`:

```ts
const ctx = gsap.context(() => {
  /* animations */
}, rootElement);
// later:
ctx.revert();
```

## ScrollTrigger

```tsx
useGSAP(
  () => {
    gsap.to(".panel", {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: ".container",
        pin: true,
        scrub: 1,
        snap: 1 / (panels.length - 1),
      },
    });
  },
  { scope: container },
);
```

- Call `ScrollTrigger.refresh()` after layout changes (fonts loaded, images resized).
- Integrate with Lenis: add `ScrollTrigger.scrollerProxy` or use the GSAP ticker approach (see Lenis section).

## Performance

- Animate `transform` / `opacity` — never `top`/`left`/`width`.
- Use `will-change: transform` sparingly (apply at animation start, remove on complete).
- Prefer `gsap.set()` over CSS for initial states that JS controls.
- `stagger` batches DOM reads; use it instead of looping `gsap.to()`.

## matchMedia for responsiveness

```ts
const mm = gsap.matchMedia();
mm.add("(min-width: 768px)", () => {
  /* desktop anim */
});
mm.add("(max-width: 767px)", () => {
  /* mobile anim */
});
// revert all on unmount if needed: mm.revert()
```

---

# Three.js

## Scene setup in a Client Component

```tsx
"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current!;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      el.clientWidth / el.clientHeight,
      0.1,
      1000,
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      scene.traverse((child) => {
        if ((child as THREE.Mesh).geometry)
          (child as THREE.Mesh).geometry.dispose();
        const mat = (child as THREE.Mesh).material;
        if (mat)
          Array.isArray(mat) ? mat.forEach((m) => m.dispose()) : mat.dispose();
      });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}
```

## Performance rules

- **Always** dispose geometry, material, and textures when removing objects.
- Use `InstancedMesh` for repeated objects (>~50 copies); never add individual meshes in a loop.
- Cap pixel ratio: `Math.min(devicePixelRatio, 2)`.
- Use `BufferGeometry` — never legacy `Geometry`.
- Limit draw calls; merge static geometry with `BufferGeometryUtils.mergeGeometries`.
- Prefer `MeshStandardMaterial` / `MeshPhysicalMaterial` for PBR. Use `MeshBasicMaterial` for unlit elements to save shader cost.

## Textures

```ts
const loader = new THREE.TextureLoader();
const tex = loader.load("/texture.webp");
tex.colorSpace = THREE.SRGBColorSpace;
// dispose when done:
tex.dispose();
```

---

# Lenis (smooth scroll)

## Setup — root layout Client Component

```tsx
"use client";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
}
```

## GSAP ScrollTrigger integration

```ts
// Disable GSAP lag smoothing, then tick Lenis inside GSAP's RAF
gsap.ticker.lagSmoothing(0);

const lenis = new Lenis();
gsap.ticker.add((time) => lenis.raf(time * 1000));

// Don't forget cleanup:
// gsap.ticker.remove(...)
// lenis.destroy()
```

## Scroll events

```ts
lenis.on("scroll", ({ scroll, progress }) => {
  // scroll = current pixel offset, progress = 0–1
});
```

## Rules

- **Never** mix Lenis with native `scroll` event listeners for animation drivers — use `lenis.on('scroll', ...)` instead.
- Import the CSS (`lenis/dist/lenis.css`) or override manually — missing it causes layout jank.
- Call `lenis.destroy()` on unmount — leaks event listeners otherwise.
- For modals/drawers that lock scroll: `lenis.stop()` / `lenis.start()`.

---

# Swup.js (page transitions)

## Setup

```ts
import Swup from "swup";

const swup = new Swup();
// destroy on SPA teardown if needed:
// swup.destroy()
```

## Required markup

```html
<!-- Wrap page content that swaps -->
<main id="swup" class="transition-fade">
  <!-- page content -->
</main>
```

## CSS transition (fade example)

```css
.transition-fade {
  transition: opacity 0.3s;
  opacity: 1;
}
html.is-animating .transition-fade {
  opacity: 0;
}
```

## Hooks for re-initialising JS after navigation

```ts
swup.hooks.on("page:view", () => {
  // re-init GSAP animations, Lenis, etc. for the new page
  ScrollTrigger.refresh();
});

swup.hooks.on("visit:start", () => {
  // kill running animations before transition
  gsap.globalTimeline.clear();
  ScrollTrigger.getAll().forEach((t) => t.kill());
});
```

## Plugins

```ts
import SwupHeadPlugin from "@swup/head-plugin";
import SwupScrollPlugin from "@swup/scroll-plugin";
import SwupA11yPlugin from "@swup/a11y-plugin";

const swup = new Swup({
  plugins: [new SwupHeadPlugin(), new SwupScrollPlugin(), new SwupA11yPlugin()],
});
```

## Rules

- Re-initialise **all** JS (GSAP, Lenis, Three.js) on `page:view` — Swup only swaps the DOM, it doesn't re-run scripts.
- Kill ScrollTrigger instances on `visit:start` to prevent ghost triggers on the old DOM.
- Use `swup.hooks.on` (not addEventListener) — Swup's hook system handles ordering and async correctly.
- With Next.js App Router, prefer Next.js's built-in page transitions (View Transitions API / `next/navigation`) over Swup — Swup is best for vanilla or non-framework setups.
