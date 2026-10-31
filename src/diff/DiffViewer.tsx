import { useMemo } from 'react';
import { diffLines, diffSummary } from './diffLines';

/**
 * M4 before/after diff viewer: renders the line diff between the
 * legacy source and the resurrected source as a unified view with
 * per-side line numbers and a counts summary. Pure display; the
 * inputs are source text passed in by the caller, never executed.
 */

export interface DiffViewerProps {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
}

const SIGN = { same: ' ', added: '+', removed: '-' } as const;

export default function DiffViewer({
  before,
  after,
  beforeLabel,
  afterLabel,
}: DiffViewerProps) {
  const lines = useMemo(() => diffLines(before, after), [before, after]);
  const summary = useMemo(() => diffSummary(lines), [lines]);

  return (
    <div className="diff-viewer">
      <p>
        Before: {beforeLabel} — After: {afterLabel}
      </p>
      <p>
        {summary.added} lines added, {summary.removed} lines removed,{' '}
        {summary.unchanged} lines unchanged.
      </p>
      <div className="diff-lines" role="list">
        {lines.map((line, index) => (
          <div
            key={`${line.kind}-${line.beforeLine ?? ''}-${line.afterLine ?? ''}-${index}`}
            className={`diff-line diff-${line.kind}`}
            role="listitem"
          >
            <span className="diff-lineno">
              {line.beforeLine ?? ''}
            </span>
            <span className="diff-lineno">
              {line.afterLine ?? ''}
            </span>
            <span className="diff-sign">{SIGN[line.kind]}</span>
            <code>{line.text === '' ? '\u00A0' : line.text}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
