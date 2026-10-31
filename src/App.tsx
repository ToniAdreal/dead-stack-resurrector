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
        Milestone 1 (scaffold) is complete. The analyzer, resurrection engine,
        and diff viewer land in M2, M3, and M4.
      </p>
    </main>
  );
}
