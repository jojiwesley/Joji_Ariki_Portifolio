# Technical Decisions (ADR Log)

## ADR-001: Next.js 16 App Router + Tailwind CSS v4 CSS-First Theme
- **Decision**: Build the portfolio on Next.js 16 App Router with Tailwind CSS v4 `@theme inline` tokens in `portifolio-joji/app/globals.css`.
- **Reason**: Provides first-class metadata/OpenGraph/sitemap generation, API routes, and zero-config CSS variable theming.
- **Impact**: Follow Next.js 16 server/client boundaries and consult `portifolio-joji/node_modules/next/dist/docs/` for framework changes.

## ADR-002: Client-Side i18n Context (`pt` / `en` / `es`)
- **Decision**: Manage localization via `LanguageContext` (`portifolio-joji/app/context/LanguageContext.tsx`) and strongly typed dictionaries in `portifolio-joji/app/i18n/translations.ts`.
- **Reason**: Keeps a single `/` and `/privacy` route tree with instant client-side language switching.
- **Impact**: Every new UI string or project entry must be defined for all three `Locale` keys (`pt`, `en`, `es`).

## ADR-003: Stateless Contact API with Resend + Optional reCAPTCHA v3
- **Decision**: Handle contact submissions in `portifolio-joji/app/api/contact/route.ts` using input validation, a `website` honeypot, `consent === true` enforcement, optional Google reCAPTCHA v3 verification (`score >= 0.5`), and Resend delivery.
- **Reason**: Avoids maintaining a backend database while protecting against spam and respecting LGPD/GDPR consent.
- **Impact**: Requires `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env.local`; reCAPTCHA is skipped only when `RECAPTCHA_SECRET_KEY` is unset.

## ADR-004: GSAP v3 + `@gsap/react` for Animations
- **Decision**: Drive scroll and entrance animations in `"use client"` components with `gsap` and `useGSAP` / `ScrollTrigger`.
- **Reason**: Scoped `useGSAP` hooks handle cleanup automatically across React renders.
- **Impact**: Never import GSAP at the module level of Server Components.

## ADR-005: Repository-Root Persistent AI Memory (`docs/ai/` + `AGENTS.md`)
- **Decision**: Store `git-tracked`, Obsidian-compatible memory docs in `docs/ai/` and the router `AGENTS.md` at the repository root, while preserving `portifolio-joji/AGENTS.md`.
- **Reason**: Keeps AI navigation docs outside Next.js ESLint/TypeScript scan roots and preserves `@AGENTS.md` import compatibility in `portifolio-joji/CLAUDE.md`.
- **Impact**: Future sessions load `docs/ai/PROJECT_OVERVIEW.md` and `docs/ai/SYSTEM_INDEX.md` first instead of scanning `portifolio-joji/`.

## ADR-006: Immutable Image & Public Asset Caching Policies
- **Decision**: Configure AVIF/WebP image optimization (`formats: ["image/avif", "image/webp"]`), 1-year `minimumCacheTTL` (`31536000`), tightened `deviceSizes`/`imageSizes`/`qualities`, and explicit `Cache-Control` headers for `/images/*`, `/resume*.pdf`, and `/llms.txt` in `portifolio-joji/next.config.ts`; convert UI images (hero portraits, project cases, and `BrandLogo`) to static imports; preload only the primary hero portrait (`idx === 0`) with explicit `sizes`.
- **Reason**: Reduces Vercel Fast Data Transfer by eliminating short 4-hour `/_next/image` revalidations, `max-age=0` `/public` responses, oversized responsive breakpoints, and redundant preloads.
- **Impact**: UI images resolve to content-hashed `/_next/static/media/*` assets cached `immutable` for 1 year, while `public/` assets (`logo-joji-og.png`, PDFs, `llms.txt`) retain explicit `s-maxage` and `stale-while-revalidate` headers.
