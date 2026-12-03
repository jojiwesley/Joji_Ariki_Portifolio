# Architecture

## Directory & Layer Layout
- `/` (Git root): `AGENTS.md`, `docs/ai/` (persistent AI memory), `.gitignore` (Obsidian local UI state).
- `portifolio-joji/`: Next.js 16 application root (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`).
- `portifolio-joji/app/`: App Router pages (`page.tsx`, `privacy/page.tsx`), root shell (`layout.tsx`, `globals.css`), metadata routes (`robots.ts`, `sitemap.ts`, `icon.tsx`, `apple-icon.tsx`), and `api/contact/route.ts`.
- `portifolio-joji/app/components/`: `"use client"` interactive UI sections, navbar, modal, language switcher, cookie banner, and privacy content.
- `portifolio-joji/app/context/` & `app/i18n/`: `LanguageProvider` (`useLanguage`) and `pt`/`en`/`es` translation dictionaries.
- `portifolio-joji/app/data/` & `app/config/`: Typed project list (`PROJECTS`) and feature flags (`SHOW_PROJECTS`).
- `portifolio-joji/app/lib/`: Utilities (`recaptcha.ts`, `logoDataUri.ts`).
- `portifolio-joji/public/`: Case imagery, portraits, OG logo, `llms.txt`, and PDF resumes.

## Request / Data Flow
- **Page Rendering**: Server Component shells (`app/layout.tsx`, `app/page.tsx`, `app/privacy/page.tsx`) mount `LanguageProvider` (`"use client"`), `Navbar`, page sections, and `CookieBanner`.
- **Contact Submission**: `ContactSection` -> `executeRecaptchaV3` (`app/lib/recaptcha.ts`, when `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` is configured) -> `POST /api/contact` (`app/api/contact/route.ts`) -> honeypot check (`website`), input length/format & `consent === true` validation -> Google `siteverify` (if `RECAPTCHA_SECRET_KEY` is set) -> `Resend` email dispatch to `CONTACT_TO_EMAIL`.

## Key Patterns & Boundaries
- **SSR vs. Client Boundary**: Keep `layout.tsx`, `page.tsx`, `privacy/page.tsx`, and metadata files as Server Components; isolate GSAP (`useGSAP` + `ScrollTrigger`), React Context, and DOM/browser APIs inside `"use client"` components.
- **Styling & Typography**: Tailwind CSS v4 `@theme inline` tokens in `app/globals.css` (dark cobalt palette `#050811` / `#3b82f6`) paired with `next/font/google` CSS variables (`--font-chakra-petch`, `--font-ibm-plex-sans`).
- **External Integrations**:
  - **Resend**: Transactional email from `RESEND_FROM_EMAIL` to `CONTACT_TO_EMAIL` using `RESEND_API_KEY`.
  - **Google reCAPTCHA v3**: Optional invisible bot scoring (`action === "contact"`, minimum score `0.5`).
  - **Google Tag Manager**: Loaded via `next/script` (`afterInteractive`) using `NEXT_PUBLIC_GTM_ID`.
- **Persistence**: Stateless frontend and API (no database); user language and cookie consent live in client browser state/storage only.
