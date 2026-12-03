# Project Overview — Joji Ariki Portfolio

## Purpose & Domain
Personal portfolio website for Joji Ariki (J.A), Full-Stack Developer (.NET, React, Next.js, TypeScript), showcasing 9 enterprise/product case studies, a tech stack matrix, multilingual resumes (`pt`/`en`/`es`), a hiring inquiry modal, a privacy policy page, and a contact form.

## Stack & Runtime
- **Language / Runtime**: TypeScript `^5` (`strict: true`), Node `v22.22.1`, React `19.2.4`
- **Framework**: Next.js `16.2.6` (App Router)
- **Styling & Motion**: Tailwind CSS `^4` (`@tailwindcss/postcss`), GSAP `^3.15.0`, `@gsap/react` `^2.1.2`
- **Email & Tooling**: Resend `^6.40.1`, ESLint `^9` (`eslint-config-next`)
- **Package Manager**: `npm` (`10.9.4`) inside `portifolio-joji/`

## Core Workflows
1. **Multilingual Portfolio & Resumes**: Single-page landing route (`/`) with Hero, About, 9 full-bleed Projects, Tech Matrix, and Contact sections in `pt`, `en`, and `es`, plus `/privacy` and static PDF resumes (`public/resume-{pt,en,es}.pdf`).
2. **Contact Form Delivery**: Client submission to `POST /api/contact` with honeypot check, explicit consent validation, optional Google reCAPTCHA v3 verification, and email delivery via Resend.
3. **SEO & Analytics**: App Router `metadata`, OpenGraph/Twitter meta tags, JSON-LD structured data, dynamic `icon.tsx`/`apple-icon.tsx`, `robots.ts`, `sitemap.ts`, `public/llms.txt`, and Google Tag Manager (`NEXT_PUBLIC_GTM_ID`).

## Constraints & Boundaries
- **Nested App Root**: Git repository root is `Joji_Ariki_Portifolio/`, while the Next.js app lives in `portifolio-joji/`.
- **Next.js 16 Compatibility**: Check `portifolio-joji/node_modules/next/dist/docs/` before modifying framework-level APIs (`portifolio-joji/AGENTS.md`).
- **Stateless Architecture**: No database or user authentication; secrets stay exclusively in untracked `.env.local`.

## Navigation
- [[SYSTEM_INDEX]] — Module & entry-point map
- [[ARCHITECTURE]] — Layers, data flow, and external integrations
- [[DEVELOPMENT_RULES]] — Commands, conventions, and Git safety
- [[TECHNICAL_DECISIONS]] — Architectural Decision Records
- [[CURRENT_TASK]] — Active work & next steps
- [[KNOWN_ISSUES]] — Verified quirks & caveats
