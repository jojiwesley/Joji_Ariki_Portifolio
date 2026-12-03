# Development Rules

## Commands
Run from repo root (`/Users/jojiariki/www/pessoal/Joji_Ariki_Portifolio`) or inside `portifolio-joji/`:
- **Install**: `npm --prefix portifolio-joji install`
- **Dev**: `npm --prefix portifolio-joji run dev`
- **Lint**: `npm --prefix portifolio-joji run lint`
- **Typecheck**: `cd portifolio-joji && npx tsc --noEmit`
- **Build**: `npm --prefix portifolio-joji run build`
- **Test**: No automated test runner configured yet; verify changes with `lint`, `tsc --noEmit`, `build`, and manual browser/API verification.

## Coding Conventions
- **Path Alias**: `@/*` resolves to `portifolio-joji/*` (`tsconfig.json`).
- **Next.js 16 Docs**: Before using unfamiliar Next.js APIs, check `portifolio-joji/node_modules/next/dist/docs/`.
- **SSR & Client Components**: Default to Server Components; mark interactive or GSAP-animated leaves with `"use client"`.
- **GSAP Motion**: Always use `useGSAP(..., { scope })` from `@gsap/react` for automatic cleanup; animate `transform`/`opacity` rather than layout properties.
- **Assets & Fonts**: Use `next/image` and the root `next/font/google` font variables (`--font-chakra-petch`, `--font-ibm-plex-sans`).
- **i18n Sync**: Keep all 3 locales (`pt`, `en`, `es`) in `portifolio-joji/app/i18n/translations.ts` aligned whenever updating copy or `portifolio-joji/app/data/projects.ts`.
- **Additional Reference**: `portifolio-joji/CLAUDE.md` documents GSAP and Next.js SSR patterns (skip sections for uninstalled libraries: Three.js, Lenis, Swup).

## Memory & Documentation Rules
- Always start sessions from [[PROJECT_OVERVIEW]] and [[SYSTEM_INDEX]].
- Update docs only on meaningful architectural, module, decision, or bug changes.
- Zero source dumps and zero secrets/env values in Markdown.

## Git Safety
- Inspect `git status` and `git diff` before and after edits; preserve unrelated user work.
- Never auto-commit, push, reset, or discard changes without explicit authorization.
