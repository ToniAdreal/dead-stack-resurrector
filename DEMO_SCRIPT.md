# Dead Stack Resurrector — demo script (≤ 3 minutes)

Screen recording only. No on-camera appearance. Run the demo from a
local build (`npm run dev`, or `npm run build && npm run preview`)
or from the hosted static build once the main agent publishes it.
No keys, no accounts, no backend: the app makes no network calls and
reads no environment variables. All demo data is fictional.

## Beat sheet

| Time | Show | Say |
| --- | --- | --- |
| 0:00–0:20 | App title and pipeline stages | Small legacy projects still run real work, but their stacks are unmaintained, untyped, and untested. A vibe-coded rewrite has no checkable definition of "same behavior". |
| 0:20–0:50 | `legacy/jquery-faq-accordion.js` and `.kiro/specs/legacy-faq-accordion/modernization-spec.md` | The input is a small jQuery FAQ plugin. The analyzer reads it without executing it and produces a modernization spec: options, elements, behaviors, and acceptance criteria. |
| 0:50–1:30 | Resurrected accordion section | The resurrected React component, live. Click a question to open it, click another and only one stays open, click the open one to close it. Same behavior, typed props, no jQuery. |
| 1:30–2:10 | Before/after diff viewer | Every legacy line, mapped to its replacement or marked removed. Nothing is hidden: the diff is the evidence the rewrite is complete. |
| 2:10–2:45 | Test panel, one click | One click runs the spec's acceptance criteria against the shown sources and reports PASS/FAIL per criterion. The full Vitest suite covers the same criteria with behavior tests. |
| 2:45–3:00 | `.kiro` tree (specs, hooks, steering) | The Kiro workflow is auditable in the repo: specs, a test-and-lint hook, and steering documents. See the honesty note below before recording this beat. |

## Honesty note for the narrator (read before recording)

Say only what is true. Two logged-in Kiro CLI sessions (v3.7.1) ran in
this repo on 2026-11-30: a verification pass and an M5 packaging pass,
both recorded in `BUILD_LOG.md`. The `.kiro` spec, hook, and steering
files were authored as repo files before those sessions, and the
sessions were not a full build from the specs. Say the workflow is
"spec, hooks, and steering, auditable under `.kiro`, plus two real Kiro
CLI verification and packaging sessions" and nothing stronger. The
Devpost "Kiro usage" writeup matches this note in substance.

## Recording checklist

- [ ] `npm test` green on the recorded commit before recording.
- [ ] Browser window shows only the demo app (no personal tabs).
- [ ] Clicks are slow enough to read; the test panel verdicts are
      visible before the video ends.
- [ ] Final video is ≤ 3:00, public on YouTube, screen recording only.
