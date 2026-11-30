# Tasks: Dead Stack Resurrector

- [x] M1: Scaffold (Vite + React + TS + Vitest), `.kiro` structure, legacy
  jQuery sample, README skeleton, MIT LICENSE, Kiro tooling check logged.
- [x] M2: Analyzer + spec generator producing a modernization spec from
  the legacy sample.
- [x] M3: Resurrection engine: legacy sample to working TS/React app,
  generated tests green.
- [x] M4: UI: before/after diff viewer + one-click test panel, full loop
  demoable.
- [ ] M5: Hosted demo (zero-key, judge-runnable), full README, demo
  script, BUILD_LOG marked READY.

## Verification log

- Date: 2026-11-30.
- Ran in an authenticated Kiro CLI session (`kiro-cli whoami` reported a
  logged-in Google account).
- `npm test`: 9 test files, 43 tests, all passed.
- `npm run lint` (oxlint): 0 warnings, 0 errors, 24 files.
- `npm run build`: succeeded.
- M1 checked: `legacy/`, `.kiro` (specs, hooks, steering), MIT `LICENSE`,
  README, Vite/React/TS/Vitest scaffold present; tests and lint green.
- M2 checked: `src/analyzer` (analyzer + spec generator, 13 tests) and
  `.kiro/specs/legacy-faq-accordion/modernization-spec.md` exist.
- M3 checked: `src/resurrected` (component, `resurrect.ts`, 10 tests) exists
  and its tests pass.
- M4 checked: `src/diff` and `src/testpanel` plus the app shell
  (`src/App.tsx`) exist, with tests passing. The full loop was not driven
  in a browser in this session; the evidence is the component and shell tests.
- M5 left unchecked: `DEMO_SCRIPT.md`, `LICENSE`, and a static build exist,
  but no hosted demo URL is recorded anywhere, so a hosted, judge-runnable
  demo cannot be verified, and no `BUILD_LOG` file exists to mark READY.
