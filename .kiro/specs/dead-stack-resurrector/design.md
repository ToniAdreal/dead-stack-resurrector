# Design: Dead Stack Resurrector

## Stack
TypeScript + React + Vite + Vitest. No backend, no keys, no network calls
at runtime: the demo must be judge-runnable with zero configuration.

## Pipeline
1. Legacy sample (`legacy/jquery-faq-accordion.js`).
2. Analyzer + spec generator (M2): extracts behaviors (open-first option,
   one-open-at-a-time, click toggles) into a spec document.
3. Resurrection engine (M3): emits a React component plus Vitest tests
   covering each spec behavior.
4. UI (M4): diff viewer for legacy vs. resurrected source, and a test-run
   panel reporting PASS/FAIL per behavior.

## Out of scope
No general-purpose transpiler, no multi-file projects, no backend
migration. One sample, done end to end and demonstrably correct.
