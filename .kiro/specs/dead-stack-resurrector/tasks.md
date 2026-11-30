# Tasks: Dead Stack Resurrector

- [x] M1: Scaffold (Vite + React + TS + Vitest), `.kiro` structure, legacy
  jQuery sample, README skeleton, MIT LICENSE, Kiro tooling check logged.
- [x] M2: Analyzer + spec generator producing a modernization spec from
  the legacy sample.
- [x] M3: Resurrection engine: legacy sample to working TS/React app,
  generated tests green.
- [x] M4: UI: before/after diff viewer + one-click test panel, full loop
  demoable.
- [x] M5: Hosted demo (zero-key, judge-runnable), full README, demo
  script, BUILD_LOG marked READY.
  Hosted URL: https://toniadreal.github.io/dead-stack-resurrector/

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
- M5 was left unchecked in that first pass: no hosted demo URL was
  recorded and no `BUILD_LOG.md` existed. Superseded by the entry below.

### M5 entry (2026-11-30, second authenticated Kiro CLI session)

- `npm test`: 9 test files, 43 tests, all passed. `npm run lint`: 0
  warnings, 0 errors, 24 files. `npm run build`: succeeded.
- Hosted URL https://toniadreal.github.io/dead-stack-resurrector/ returned
  HTTP 200. Its JS and CSS assets (`index-C6kG4l6D.js`,
  `index-DGNrK5qb.css`) each returned HTTP 200. The hosted JS is
  byte-identical to the local `dist/` JS and contains `Before / after diff`
  and `Run verification checks`.
- `grep` for `fetch`, `axios`, `import.meta.env`, `process.env` and
  `XMLHttpRequest` in `src` found nothing.
- `BUILD_LOG.md` created and ends with `Status: READY`. M5 ticked.
- Not verified: the hosted page was not driven in a browser. The stale
  `DEMO_SCRIPT.md` honesty note was updated afterwards to match `BUILD_LOG.md`.
