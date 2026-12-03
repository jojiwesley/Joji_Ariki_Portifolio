# Project Instructions — Joji Ariki Portfolio

Stack: TypeScript 5, Next.js 16.2.6 (App Router), React 19.2.4, Tailwind CSS v4, GSAP 3.15, Resend | Repo Root: `.` | App Root: `portifolio-joji/`
Core principle: **Maximize engineering quality, minimize context waste.**

## 1. Verified Commands
Run from repo root (`--prefix portifolio-joji`) or inside `portifolio-joji/`:
- **Dev**: `npm --prefix portifolio-joji run dev`
- **Test**: None configured (verify via lint + typecheck + build + manual check)
- **Lint**: `npm --prefix portifolio-joji run lint`
- **Typecheck**: `cd portifolio-joji && npx tsc --noEmit`
- **Build**: `npm --prefix portifolio-joji run build`

## 2. Persistent Memory (`docs/ai/`)
- **Session Start**: Read `docs/ai/PROJECT_OVERVIEW.md` and `docs/ai/SYSTEM_INDEX.md` first.
- **On Demand Only**: Read `ARCHITECTURE.md`, `DEVELOPMENT_RULES.md`, `TECHNICAL_DECISIONS.md`, `CURRENT_TASK.md`, or `KNOWN_ISSUES.md` only when relevant to the task.
- **Never** load all docs at once, duplicate source files into Markdown, or read/store `.env.local` secrets.
- **Keep Synced**: Update `SYSTEM_INDEX.md`, `CURRENT_TASK.md`, `TECHNICAL_DECISIONS.md`, or `KNOWN_ISSUES.md` when modules, dependencies, decisions, or bugs change.

## 3. Engineering & Validation Rules
- Inspect `docs/ai/SYSTEM_INDEX.md` before running broad `find`/`grep` searches.
- Read only relevant functions/sections instead of entire large files (e.g., `app/i18n/translations.ts`).
- Check `portifolio-joji/node_modules/next/dist/docs/` before modifying Next.js 16 APIs.
- Follow conventions in `docs/ai/DEVELOPMENT_RULES.md` and SSR/GSAP rules in `portifolio-joji/CLAUDE.md`.
- Run lint, typecheck, and build proportional to the change; never claim checks pass without running them.

## 4. Git Safety
- Check `git status` and `git diff` before/after significant changes; preserve unrelated user work.
- **Never** auto-commit, push, reset, discard changes, rewrite history, or delete branches without explicit authorization.
