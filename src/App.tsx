import FaqAccordion from './resurrected/FaqAccordion';
import { SAMPLE_FAQ_ITEMS } from './resurrected/sampleFaqItems';
import { PIPELINE_STAGES } from './stages';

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
        Milestones 1 to 3 are complete: scaffold, analyzer/spec generator,
        and resurrection engine. The diff viewer lands in M4.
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
    </main>
  );
}
