import DiffViewer from './diff/DiffViewer';
import FaqAccordion from './resurrected/FaqAccordion';
import { SAMPLE_FAQ_ITEMS } from './resurrected/sampleFaqItems';
import { PIPELINE_STAGES } from './stages';
import TestPanel from './testpanel/TestPanel';
// Raw source text for the M4 diff viewer and test panel. Vite serves
// these as strings at build time; nothing here executes legacy code.
import legacySource from '../legacy/jquery-faq-accordion.js?raw';
import resurrectedSource from './resurrected/FaqAccordion.tsx?raw';

export default function App() {
  return (
    <main>
      <h1>Dead Stack Resurrector</h1>
      <p>
        Resurrect a small legacy project as a modern TypeScript / React
        application, driven by a Kiro spec, hooks, and steering workflow.
      </p>
      <ol>
        {PIPELINE_STAGES.map((stage) => (
          <li key={stage}>{stage}</li>
        ))}
      </ol>
      <p>
        Milestones 1 to 5 are complete: scaffold, analyzer/spec generator,
        resurrection engine, and the diff viewer plus test panel below; M5 is this hosted demo.
        Together they demo the full loop end to end.
      </p>
      <section>
        <h2>Resurrected app: FAQ accordion</h2>
        <p>
          The legacy jQuery plugin, resurrected as a React component.
          Click a question to toggle its answer; only one answer stays
          open at a time.
        </p>
        <FaqAccordion items={SAMPLE_FAQ_ITEMS} />
      </section>
      <section>
        <h2>Before / after diff</h2>
        <p>
          The legacy plugin source on the left of each line number pair,
          the resurrected React component on the right. Removed lines
          are the legacy code that is gone; added lines are its modern
          replacement.
        </p>
        <DiffViewer
          before={legacySource}
          after={resurrectedSource}
          beforeLabel="legacy/jquery-faq-accordion.js"
          afterLabel="src/resurrected/FaqAccordion.tsx"
        />
      </section>
      <section>
        <h2>Test panel</h2>
        <p>
          One click verifies the resurrection against the spec&apos;s
          acceptance criteria, using the sources shown above.
        </p>
        <TestPanel before={legacySource} after={resurrectedSource} />
      </section>
    </main>
  );
}
