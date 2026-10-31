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
- `src/` — the React app (diff UI in M4).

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
(6 component behavior tests, 4 engine tests). M4 adds the
diff/test-panel UI.

## Demo

The full loop (legacy in, spec out, resurrected app out, diff, test run)
becomes demoable in M4. A hosted zero-key demo and a 3-minute video land
in M5.

## Scope honesty

Built new inside the Kiroween 2026 submission window (2026-10-30 to
2026-12-04). Only general engineering patterns are reused; no code is
copied from earlier projects. Demo data is fictional. No metrics are
claimed.
