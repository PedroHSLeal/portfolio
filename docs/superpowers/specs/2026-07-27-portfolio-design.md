# Portfolio — Design Spec

**Date:** 2026-07-27
**Status:** Approved

## Goal

A single-page portfolio for a **mid-level fullstack developer**, general-purpose (job hunting, freelance, personal brand). Because no design style was chosen upfront, the same portfolio is implemented in **three visual styles**, each in its own git worktree/branch, so they can be compared live and a winner picked later.

## Decisions

| Topic | Decision |
|---|---|
| Stack | React 19 + Vite + TypeScript (existing scaffold), Tailwind CSS v4 (`@tailwindcss/vite`) |
| GitHub data | Build-time fetch script → `src/data/repos.json`, fallback to committed JSON |
| Styling divergence | Style branches edit theme tokens + component classes/markup; never touch `src/data/` |
| Worktrees | `.worktrees/minimal`, `.worktrees/terminal`, `.worktrees/brutalist` (gitignored) |
| Per-style docs | Root `STYLE.md` in each style branch (shared README.md untouched) |
| Content | Typed placeholder data in `src/data/`, marked TODO for the user to replace |

## Architecture

### Data layer (`src/data/`)

- `types.ts` — `Profile`, `TimelineEntry`, `SkillGroup`, `ContactLink`, `Repo`, `ReposData`
- `profile.ts`, `timeline.ts`, `skills.ts`, `contact.ts` — placeholder content
- `repos.json` + `repos.ts` — generated repo data with typed accessor

### Build-time fetch (`scripts/fetch-repos.ts`)

- Reads `GITHUB_USERNAME` (required to fetch) and optional `GITHUB_TOKEN`
- Fetches owner repos, filters forks/archived, sorts by stars, takes top 6
- Writes `src/data/repos.json` with `fetchedAt` timestamp
- On missing username or fetch failure: keeps existing JSON (or writes placeholder), exits 0 — builds never break
- Wired as `prebuild`; also runnable via `bun run fetch-repos`

### Sections (components, all data-driven)

`Nav` → `Hero` → `Repos` (#repos) → `Timeline` (#experience) → `Skills` (#skills, hard + soft) → `Contact` (#contact) → `Footer`

Base styling on `main` is deliberately neutral (grays, simple layout) — a clean canvas for style branches.

## The three styles

### 1. Refined Minimal — `style/minimal`, port 5173

Off-white background, strict grid, one accent color, typography-led (sans, tight tracking), hairline borders, subtle hover states. Think Linear/Vercel.
**Trade-offs:** safe, timeless, recruiter-friendly, accessible — risks looking generic if type details are weak.

### 2. Terminal / CLI — `style/terminal`, port 5174

Dark UI, monospace type, prompt motifs (`$ whoami`, `~/repos`), blinking cursor, ASCII dividers, one phosphor accent (green or amber).
**Trade-offs:** memorable, on-brand for a GitHub-heavy dev portfolio — dark-only, polarizing with non-technical recruiters, can turn gimmicky if overdone.

### 3. Neo-Brutalist — `style/brutalist`, port 5175

White base, raw black borders, hard offset shadows, saturated block colors, big display type, sticker-style badges, visible layout seams.
**Trade-offs:** maximum personality, distinctive — loudest option, hardest to keep readable/accessible, can feel chaotic.

## Workflow

1. ~~Base on `main`~~ (done)
2. `git worktree add` per style; implement style + `STYLE.md`; commit per branch
3. `bun install` per worktree; dev servers on ports 5173/5174/5175 for side-by-side comparison
4. User picks a winner → merge that branch into `main`, prune other worktrees/branches

## i18n (added 2026-07-27, second iteration)

- **Languages:** English (default) and Portuguese (pt-BR).
- **Library:** react-i18next + i18next + i18next-browser-languagedetector (localStorage-only detection — no browser sniffing, English stays default until the user switches).
- **UI chrome strings** live in `src/i18n/en.json` / `pt.json`, consumed via `useTranslation()`/`t()`; keys are type-augmented from `en.json` (`src/i18n/i18next.d.ts`), so invalid keys are compile errors.
- **Structured content** (profile, timeline, skill groups) lives in typed TS modules `src/data/content.en.ts` / `content.pt.ts` implementing `PortfolioContent` (`src/data/content.ts`); `getContent()` selects by active locale. Contact links and GitHub repo data stay language-agnostic.
- **Switcher:** `src/components/LanguageSwitcher.tsx` in the navbar — button + dropdown (English / Português), `aria-haspopup="menu"`, `menuitemradio` items, Escape/outside-click close, checkmark on active; persists via localStorage; `<html lang>` updates reactively; date ranges format via `toLocaleDateString` in the active locale.
- **Rollout:** implemented on `main`, then merged into all three style branches with the switcher re-themed per style.

## Decision log

- **2026-07-27 — Terminal/CLI adopted as the official style.** Merged into `main` with `--no-ff`
  (commit "merge: adopt terminal/cli as the official portfolio style"); all three worktrees removed
  and `style/terminal` deleted (fully contained in main). Refined Minimal and Neo-Brutalist are
  archived as source zips (excluding node_modules/dist) and retained as git branches
  (`style/minimal`, `style/brutalist`). Terminal's `STYLE.md` is now the canonical style doc at
  the repo root. Components/ideas from the archived styles may be ported later on demand.

## Out of scope

Real content entry (user fills placeholders), deployment, extra pages, heavy animation, test infrastructure (no test runner in project; verification = build + lint + visual check), URL-based locales (no router), translating GitHub repo descriptions.
