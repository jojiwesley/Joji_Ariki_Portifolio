# System Index

> Locate modules, entry points, and verification commands here before searching the codebase.

| Module / Domain | Entry Point | Key Files | Responsibility | Dependencies | How to Test | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **App Shell & SEO** | `portifolio-joji/app/layout.tsx` | `globals.css`, `robots.ts`, `sitemap.ts`, `icon.tsx`, `apple-icon.tsx`, `lib/logoDataUri.ts`, `public/llms.txt` | Root layout, Google Fonts (`Chakra_Petch`, `IBM_Plex_Sans`), GTM, JSON-LD, OpenGraph/Twitter metadata, icons | Next.js 16, Tailwind v4, `LanguageProvider` | `npm --prefix portifolio-joji run build` | Active |
| **Landing Page & Sections** | `portifolio-joji/app/page.tsx` | `components/HeroSection.tsx`, `AboutSection.tsx`, `ProjectsSection.tsx`, `TechMatrixSection.tsx`, `ContactSection.tsx`, `TechIconList.tsx`, `config/features.ts` | Composes main portfolio sections with GSAP animations | GSAP 3, `@gsap/react`, `LanguageContext`, `data/projects.ts` | `npm --prefix portifolio-joji run lint` + dev check | Active |
| **Navigation, Modals & Consent** | `portifolio-joji/app/components/Navbar.tsx` | `BrandLogo.tsx`, `HiringModal.tsx`, `LanguageSwitcher.tsx`, `CookieBanner.tsx`, `WhatsAppWidget.tsx` | Top nav, shared immutable logo mark, language selector, portaled hiring modal, cookie consent banner, floating WhatsApp chat | `LanguageContext`, React DOM | `npm --prefix portifolio-joji run lint` + dev check | Active |
| **Internationalization (i18n)** | `portifolio-joji/app/context/LanguageContext.tsx` | `i18n/translations.ts` | `pt`/`en`/`es` locale state, `useLanguage()` hook, translation dictionary (`Translations`, `TechId`) | React Context, browser storage | `cd portifolio-joji && npx tsc --noEmit` | Active |
| **Portfolio Cases Data** | `portifolio-joji/app/data/projects.ts` | `public/images/cases/*.jpg` | Centralized array of 9 `PROJECTS` (`ProjectId`, `ProjectRole`, `ProjectItem`, `href`) with static `StaticImageData` imports | Static image assets | `cd portifolio-joji && npx tsc --noEmit` | Active |
| **Projects Catalog Page** | `portifolio-joji/app/projects/page.tsx` | `components/ProjectsCatalogContent.tsx`, `components/TechIconList.tsx`, `data/projects.ts` | Standalone `/projects` grid with centered thank-you hero, role filters, production links, and circular tech tooltips | GSAP, `@gsap/react`, `LanguageContext` | `npm --prefix portifolio-joji run build` | Active |
| **Contact API & Anti-Spam** | `portifolio-joji/app/api/contact/route.ts` | `lib/recaptcha.ts`, `components/ContactSection.tsx` | `POST /api/contact` validation, honeypot, consent check, optional reCAPTCHA v3 verification, Resend email dispatch | `resend`, Google reCAPTCHA v3 API | `npm --prefix portifolio-joji run build` + `POST /api/contact` check | Active |
| **Privacy Page** | `portifolio-joji/app/privacy/page.tsx` | `components/PrivacyContent.tsx` | Localized privacy policy route (`/privacy`) | `LanguageContext` | `npm --prefix portifolio-joji run build` | Active |

## Shared Infrastructure & Entry Config
- **App Root & Manifest**: `portifolio-joji/package.json`, `portifolio-joji/next.config.ts`, `portifolio-joji/tsconfig.json`, `portifolio-joji/eslint.config.mjs`
- **Feature Flags**: `portifolio-joji/app/config/features.ts` (`SHOW_PROJECTS`)
- **Static Assets & Resumes**: `portifolio-joji/public/images/`, `portifolio-joji/public/resume{,-pt,-en,-es}.pdf`
- **Environment Example**: `portifolio-joji/.env.example` (never read or store `.env.local`)
