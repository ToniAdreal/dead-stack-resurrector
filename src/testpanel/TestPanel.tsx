import { useState } from 'react';
import {
  runResurrectionChecks,
  type VerificationResult,
} from './runChecks';

/**
 * M4 one-click test panel: a single button runs the in-browser
 * verification checks against the before/after sources shown in the
 * diff viewer and reports a PASS/FAIL verdict per spec criterion.
 * The full Vitest suite (`npm test`) covers the same criteria with
 * behavior tests; this panel is the demoable one-click version.
 */

export interface TestPanelProps {
  before: string;
  after: string;
}

export default function TestPanel({ before, after }: TestPanelProps) {
  const [result, setResult] = useState<VerificationResult | null>(null);

  return (
    <div className="test-panel">
      <p>
        One click runs the verification checks against the sources
        shown above. The full Vitest suite ({'`'}npm test{'`'}) covers
        the same criteria with behavior tests.
      </p>
      <button
        type="button"
        onClick={() => setResult(runResurrectionChecks(before, after))}
      >
        Run verification checks
      </button>
      {result !== null && (
        <div className="test-results">
          <p>
            {result.allPassed
              ? `All ${result.total} checks passed.`
              : `${result.passedCount} of ${result.total} checks passed.`}
          </p>
          <ul>
            {result.checks.map((check) => (
              <li key={check.id} className={check.passed ? 'check-pass' : 'check-fail'}>
                {check.passed ? 'PASS' : 'FAIL'} — {check.criterion} (
                {check.detail})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
