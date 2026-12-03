# Known Issues & Gotchas

- **Nested App Directory**: The Git root is `Joji_Ariki_Portifolio/`, while `package.json` lives in `portifolio-joji/`. Running `npm` at the repo root fails unless `--prefix portifolio-joji` or `cd portifolio-joji` is used.
- **No Automated Test Suite**: `portifolio-joji/package.json` has no `test` script; verify changes via `lint`, `tsc --noEmit`, `build`, and manual testing.
- **`SHOW_PROJECTS` Flag Target**: In `portifolio-joji/app/page.tsx`, `SHOW_PROJECTS` (`app/config/features.ts`) currently gates `<AboutSection />` rather than `<ProjectsSection />`, which renders unconditionally.
- **Hardcoded GTM Fallback**: `portifolio-joji/app/layout.tsx` falls back to `GTM-WHW4WZC4` when `NEXT_PUBLIC_GTM_ID` is unset.
- **Optional reCAPTCHA Enforcement**: `portifolio-joji/app/api/contact/route.ts` skips server-side reCAPTCHA verification if `RECAPTCHA_SECRET_KEY` is unset (honeypot, consent, and input validation still run).
- **Unused Library Docs in `CLAUDE.md`**: `portifolio-joji/CLAUDE.md` includes guidance for Three.js, Lenis, and Swup.js, none of which are installed in `package.json`.
- **Untracked Root `.DS_Store`**: `portifolio-joji/.gitignore` ignores `.DS_Store` inside `portifolio-joji/`, not at the repository root.
