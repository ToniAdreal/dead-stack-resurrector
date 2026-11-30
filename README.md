# Dead Stack Resurrector

Resurrect a small legacy project as a modern TypeScript/React application,
driven by a Kiro spec, hooks, and steering workflow.

## Problem

Small legacy projects (jQuery plugins, plain-script widgets) still run real
work, but their stacks are unmaintained, untyped, and untested. A plain
vibe-coded rewrite has no checkable definition of "same behavior".

## Solution

A pipeline with a checkable middle step: legacy code in, a modernization
spec out, a resurrected TypeScript/React app out, and a generated test
suite that decides PASS/FAIL. Specs, hooks, and steering documents live in
this repo under `.kiro` so the Kiro workflow is auditable.

## Architecture

- `legacy/` — the resurrection input: a small, fictional jQuery FAQ
  accordion plugin, written new for this project.
- `.kiro/specs/dead-stack-resurrector/` — requirements, design, tasks.
- `.kiro/hooks/` — test-and-lint hook (save/commit).
- `.kiro/steering/` — product and technical constraints.
- `src/analyzer/` — the M2 analyzer and spec generator (static, never
  executes the legacy source).
- `.kiro/specs/legacy-faq-accordion/modernization-spec.md` — the
  generated spec for the shipped sample; regenerate with
  `npm run generate-spec`.
- `src/resurrected/` — the M3 resurrection engine: `FaqAccordion`
  (the resurrected component, wired into the app shell), `resurrect.ts`
  (plan + generated component source derived from the M2 analysis),
  and behavior tests mirroring the spec's acceptance criteria.
- `src/diff/` — the M4 line diff engine (LCS-based, pure function)
  and the before/after diff viewer (unified view, per-side line
  numbers, added/removed/unchanged counts).
- `src/testpanel/` — the M4 one-click test panel: a button runs
  in-browser verification checks against the before/after sources
  (mirroring the spec's acceptance criteria; comments are stripped
  before matching so doc mentions of legacy APIs do not count as
  surviving code) and reports a PASS/FAIL verdict per criterion.
  The full Vitest suite (`npm test`) covers the same criteria with
  behavior tests.
- `src/` — the React app shell, wiring the resurrected accordion, the
  diff viewer, and the test panel into one demoable loop (the
  before/after sources reach the UI via Vite `?raw` imports).

## Quick start

```sh
npm install
npm run dev
npm test
npm run lint
```

## Tests

```sh
npm test
```

M1 ships a scaffold smoke test. M2 adds 13 analyzer/spec tests
(8 analyzer, 5 spec generator). M3 adds 10 resurrection tests
(6 component behavior tests, 4 engine tests). M4 adds 18 diff and
test-panel tests (7 diff engine, 3 diff viewer, 5 verification
checks, 3 test panel), for 43 total.

## Demo

The full loop (legacy in, spec out, resurrected app out, diff, test run)
is demoable in `npm run dev` since M4. The ≤3-minute screen recording
follows `DEMO_SCRIPT.md` (beat sheet, honesty note, recording
checklist).

### Hosted demo (zero-key, judge-runnable)

The app is a fully static Vite build: no backend, no network calls,
no environment variables, no accounts. Any static host serving `dist/`
works, and so does a local run:

```sh
npm run build
npm run preview
```

Verified in the M5 demo-package round: the production bundle contains
the diff section, the test-panel button, and the legacy source text,
and no source file references `fetch`, `axios`, or environment
variables. Judges need nothing but the URL.

## How Kiro was used (honest account)

- Specs: `.kiro/specs/dead-stack-resurrector/` (requirements, design,
  tasks) and the generated
  `.kiro/specs/legacy-faq-accordion/modernization-spec.md`.
- Hooks: `.kiro/hooks/test-and-lint.json` plus a pre-commit hook that
  runs tests and lint on commit.
- Steering: `.kiro/steering/` (product and technical constraints).
- Real Kiro session: on 2026-11-30 a logged-in Kiro CLI (3.7.1,
  Google sign-in, Kiroween credits account) ran `kiro-cli chat` in this
  repo. It verified the work (43 tests passing, lint at 0 errors,
  build succeeding), ticked tasks M2 to M4 in
  `.kiro/specs/dead-stack-resurrector/tasks.md`, and added a dated
  "Verification log" there.
- Second real Kiro session: later on 2026-11-30 a second logged-in Kiro
  CLI session re-ran tests, lint and build, checked the hosted demo at
  https://toniadreal.github.io/dead-stack-resurrector/ (HTTP 200, assets
  200, bundle identical to the local build), wrote `BUILD_LOG.md`, and
  ticked M5. `BUILD_LOG.md` records the exact results.
- Honest limit: the specs, hooks and steering files were authored as
  repo files before those sessions. Only the two 2026-11-30 sessions are
  logged-in Kiro agent runs, and they were verification, task-tracking
  and packaging work, not a full build from the specs.

## Repository setup (for the main agent, November)

- Public repo, root contains `/.kiro` (never gitignored) and the MIT
  LICENSE, so the license is detectable in About.
- Suggested topics: `kiro`, `kiroween`, `hackathon`, `typescript`,
  `react`, `vite`, `vitest`, `legacy-modernization`, `refactoring`,
  `jquery-to-react`.
- Suggested About description: "Dead Stack Resurrector: resurrect a
  legacy jQuery plugin as a modern TypeScript/React app, driven by a
  Kiro spec, hooks, and steering workflow, with a before/after diff
  viewer and a one-click test panel."

## Scope honesty

Built new inside the Kiroween 2026 submission window (2026-10-30 to
2026-12-04). Only general engineering patterns are reused; no code is
copied from earlier projects. Demo data is fictional. No metrics are
claimed.
