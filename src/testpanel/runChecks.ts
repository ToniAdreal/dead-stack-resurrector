/**
 * One-click verification checks for the M4 test panel (pure function).
 *
 * These checks run in the browser against the actual before/after
 * source text shown in the diff viewer. They mirror the acceptance
 * criteria of the generated modernization spec: each legacy marker
 * must be gone and each preserved behavior must have a React
 * equivalent. They are a fast in-browser verdict, not a substitute
 * for the full Vitest suite (`npm test`), which the panel also
 * points to. No source is executed; all checks are string matches.
 */

export interface VerificationCheck {
  id: string;
  criterion: string;
  passed: boolean;
  detail: string;
}

export interface VerificationResult {
  checks: VerificationCheck[];
  passedCount: number;
  total: number;
  allPassed: boolean;
}

const LEGACY_MARKERS = [/\$\(/, /jQuery\(/, /\$\.fn/, /\.hide\(/, /\.toggle\(/, /\.each\(/];

function hasLegacyMarker(source: string): string | null {
  for (const marker of LEGACY_MARKERS) {
    const match = source.match(marker);
    if (match) {
      return match[0];
    }
  }
  return null;
}

/**
 * Strip line and block comments before matching. The resurrected
 * component's doc comment names the legacy APIs it replaces (for
 * example `.on("click")`), and those mentions must not count as
 * surviving legacy code. Only code lines are checked.
 */
function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|\s)\/\/.*$/gm, '$1');
}

export function runResurrectionChecks(
  before: string,
  after: string,
): VerificationResult {
  after = stripComments(after);
  const leftover = hasLegacyMarker(after);
  const checks: VerificationCheck[] = [
    {
      id: 'no-jquery',
      criterion: 'No jQuery or direct DOM manipulation in the resurrected source',
      passed: leftover === null,
      detail:
        leftover === null
          ? 'No jQuery marker found in the resurrected source.'
          : `Legacy marker still present: ${leftover}`,
    },
    {
      id: 'open-first-preserved',
      criterion: 'openFirst option preserved with the same false default',
      passed: after.includes('openFirst') && after.includes('= false'),
      detail: after.includes('openFirst')
        ? 'openFirst prop found with a false default.'
        : 'openFirst prop missing from the resurrected source.',
    },
    {
      id: 'click-handler',
      criterion: 'Click interaction uses onClick, not .on("click")',
      passed: after.includes('onClick') && !after.includes('.on('),
      detail: after.includes('onClick')
        ? 'onClick handler present.'
        : 'No onClick handler found in the resurrected source.',
    },
    {
      id: 'conditional-rendering',
      criterion: 'Show/hide uses conditional rendering, not .hide/.show/.toggle',
      passed:
        after.includes('&&') &&
        !after.includes('.hide(') &&
        !after.includes('.toggle('),
      detail: after.includes('&&')
        ? 'Conditional rendering present.'
        : 'No conditional rendering found in the resurrected source.',
    },
    {
      id: 'single-open-state',
      criterion: 'One-open-at-a-time kept in a single open-state value',
      passed: after.includes('useState') && after.includes('openIndex'),
      detail:
        after.includes('useState') && after.includes('openIndex')
          ? 'Single openIndex state drives which answer renders.'
          : 'Single open-state value not found in the resurrected source.',
    },
    {
      id: 'items-mapping',
      criterion: 'Item iteration uses array mapping, not .each over DOM nodes',
      passed: after.includes('.map(') && !after.includes('.each('),
      detail: after.includes('.map(')
        ? 'Array mapping over items present.'
        : 'No array mapping found in the resurrected source.',
    },
    {
      id: 'diff-is-real',
      criterion: 'The before source actually carries the legacy markers',
      passed: before.includes('$.fn') || before.includes('jQuery'),
      detail:
        before.includes('$.fn') || before.includes('jQuery')
          ? 'Legacy markers confirmed in the before source.'
          : 'Before source shows no legacy marker; the diff would be trivial.',
    },
  ];

  const passedCount = checks.filter((check) => check.passed).length;
  return {
    checks,
    passedCount,
    total: checks.length,
    allPassed: passedCount === checks.length,
  };
}
