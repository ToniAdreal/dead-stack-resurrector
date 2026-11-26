# Requirements: Dead Stack Resurrector

## Problem
Small legacy projects (jQuery plugins, plain-script widgets) still run real
work, but their stacks are unmaintained, untyped, and untested. Rewriting
them by hand is slow, and a plain vibe-coded rewrite has no checkable
definition of "same behavior".

## Solution
A pipeline with a checkable middle step: legacy code in, a modernization
spec out, a resurrected TypeScript/React app out, and a generated test
suite that decides PASS/FAIL. The spec, hooks, and steering files live in
this repo under `.kiro` so a judge can audit the Kiro workflow.

## Requirements
1. The repo ships one small legacy sample under `legacy/` (a jQuery FAQ
   accordion plugin, fictional data only).
2. An analyzer produces a modernization spec from the legacy sample (M2).
3. A resurrection engine produces a working TypeScript/React equivalent
   whose generated tests pass (M3).
4. The UI shows a before/after diff and a one-click test panel (M4).
5. `/.kiro` is committed at the repo root and is never gitignored.
6. All copy is English. All demo data is fictional. No metrics are invented.
