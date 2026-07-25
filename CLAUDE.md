# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the dev server (Turbopack).
- `npm run build` — production build.
- `npm run start` — serve the production build.
- `npm run lint` — ESLint (flat config, `eslint.config.mjs`).

No test runner is configured yet (deliberately deferred — see "Current implementation state" below).

## Current implementation state

Scaffolded with `create-next-app@latest` (Next.js 16, React 19, TypeScript, Tailwind v4, App Router, no `src/` dir). The app is being built MVP-first against **local mock data**, not a live Supabase project — see `lib/data/questionsRepository.ts`. Real Supabase integration and Vercel deployment are intentionally deferred; only that one repository function's implementation should change when that happens, per the abstraction boundary described below.

**Tailwind v4 note:** there is no `tailwind.config.ts`. Theme customization (colors, keyframes/animations) lives in `app/globals.css` inside an `@theme inline { ... }` block — add new design tokens there, not in a JS config file.

## What This Project Is

A "Verdadeiro ou Falso" (True or False) quiz web app about **Claude Code** — a portfolio piece demonstrating Next.js + Supabase skills, not a production SaaS. Full spec lives in `prd.md`; read it before implementing features. Key points to keep in mind while building:

- **No auth, no accounts** in the MVP — the game is fully anonymous. Supabase is used only as a read-only content store for quiz questions.
- **~30 questions**, split into 3 sequential difficulty levels (10 each): `iniciante` (concepts/business), `intermediario` (CLI/workflow), `avancado` (hooks/MCP/subagents/SDK). Players progress through levels in order; there is no free category selection in the MVP.
- Example seed questions in `prd.md` §12 are drafts — any new questions must be technically validated against current Claude Code docs before being treated as authoritative, since the tool evolves quickly.

## Architecture

- **Stack:** Next.js (App Router) + TypeScript, Tailwind CSS v4, Supabase (Postgres, read-only content, not yet wired up), deployed on Vercel (not yet deployed).
- **Data access abstraction:** `lib/data/questionsRepository.ts` exports the single async `getQuestions()` function that every caller (Server Components today, a future Supabase-backed implementation later) must go through. Nothing outside `lib/data/` imports `lib/data/mockQuestions.ts` directly — that's what makes the eventual Supabase swap a one-file change.
- **Data fetching:** `app/quiz/page.tsx` (Server Component) calls `getQuestions()` on load and passes the result into the client-side game. Game state (score, lives, streak, current question, timer) lives in a Client Component (`components/QuizGame.tsx`, `useReducer`) — it is *not* persisted to the backend in the MVP.
- **Result screen is in-game state, not a route** — `finished` is one of the statuses in the game state machine, rendered in place inside `QuizGame.tsx`, matching the PRD's explicit allowance for this.
- **Structure:**
  ```
  /app
    page.tsx                  → landing screen
    quiz/page.tsx              → fetches questions, renders QuizGame
  /components
    QuizGame.tsx               → client component, useReducer game state machine
    QuestionCard.tsx / Timer.tsx / LivesIndicator.tsx / ScoreBoard.tsx
    FeedbackPanel.tsx / LevelTransition.tsx / ResultScreen.tsx / ProgressBar.tsx
  /lib
    quizLogic.ts               → pure functions: scoring, streak, lives, level progression
    data/
      questionsRepository.ts   → the only data-access entry point (getQuestions())
      mockQuestions.ts         → current data source; will be replaced by Supabase later
  /types
    question.ts
  ```

### Supabase schema — `questions` table (target shape once wired up)

| Column | Type | Notes |
|---|---|---|
| `id` | uuid (PK) | |
| `statement` | text | the T/F affirmation |
| `is_true` | boolean | correct answer |
| `level` | text/enum | `iniciante` \| `intermediario` \| `avancado` |
| `category` | text | e.g. `conceitos`, `cli`, `hooks`, `mcp`, `sdk` |
| `explanation` | text | shown after the player answers |
| `order_index` | int | deterministic ordering within a level |
| `created_at` | timestamp | |

Public read-only `SELECT` access; enable basic RLS to block anonymous writes (no need for per-user RLS since there's no auth).

## Core Game Rules (implemented as pure functions in `lib/quizLogic.ts`)

- `INITIAL_LIVES = 3`, `QUESTION_TIME_LIMIT_MS = 15000`.
- Scoring per correct answer: `BASE_POINTS (100) + speedBonus + streakBonus`. Wrong/timeout = 0 points and resets streak.
  - Speed bonus: up to `MAX_SPEED_BONUS (50)`, scaled linearly by time remaining.
  - Streak bonus: **additive with a cap** — `+10` per consecutive correct answer, capped at 5 (`+50` max) — not a multiplier. This was a deliberate resolution of ambiguous wording in `prd.md` §7.
- Timeout counts as an automatic wrong answer (`userAnswer: null` in the answer record).
- 3 lives; hitting 0 ends the quiz immediately → `status: 'finished'`.
- Level only advances after all questions in the current level are completed (or lives run out first); crossing into a new level triggers a `'level-transition'` status before resuming play.
- Every answer shows immediate visual right/wrong feedback (`status: 'answered'`) plus the explanation before the player explicitly advances to the next question — advancing is a separate action from submitting the answer, not automatic.
- Keep `lib/quizLogic.ts` framework-free (no React, no timers, no DOM) — it's the highest-value file for correctness and the one most worth showcasing in this portfolio piece.

## Design Direction (PRD §10)

Mobile-first responsive layout, "modern game" visual style (vibrant colors, light animations/microinteractions on answer feedback, e.g. confetti/shake). Always-visible in-game indicators: lives (hearts), score, current streak, level progress.
