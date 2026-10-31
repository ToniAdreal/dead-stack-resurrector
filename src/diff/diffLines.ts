/**
 * Line-based diff for the M4 before/after viewer (pure function, no DOM).
 *
 * Compares the legacy source (before) with the resurrected source
 * (after) line by line using a longest-common-subsequence table, so a
 * changed line renders as a removal followed by an addition, and
 * unchanged lines keep both line numbers. Inputs are never executed;
 * this is a text comparison for display only.
 */

export type DiffKind = 'same' | 'added' | 'removed';

export interface DiffLine {
  kind: DiffKind;
  /** 1-based line number in the before text, or null for added lines. */
  beforeLine: number | null;
  /** 1-based line number in the after text, or null for removed lines. */
  afterLine: number | null;
  text: string;
}

export interface DiffSummary {
  added: number;
  removed: number;
  unchanged: number;
}

function splitLines(text: string): string[] {
  if (text === '') {
    return [];
  }
  const lines = text.split('\n');
  // A trailing newline terminates the last line; it is not an extra
  // empty line.
  if (text.endsWith('\n')) {
    lines.pop();
  }
  return lines;
}

export function diffLines(before: string, after: string): DiffLine[] {
  const beforeLines = splitLines(before);
  const afterLines = splitLines(after);

  // dp[i][j] = LCS length of beforeLines[0..i) and afterLines[0..j).
  const dp: number[][] = Array.from(
    { length: beforeLines.length + 1 },
    () => new Array<number>(afterLines.length + 1).fill(0),
  );
  for (let i = beforeLines.length - 1; i >= 0; i--) {
    for (let j = afterLines.length - 1; j >= 0; j--) {
      dp[i][j] =
        beforeLines[i] === afterLines[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  // Forward walk from the start. On a substitution the strict `>`
  // below prefers the removal on ties, so a changed line renders in
  // the conventional removed-then-added order.
  const lines: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < beforeLines.length || j < afterLines.length) {
    if (
      i < beforeLines.length &&
      j < afterLines.length &&
      beforeLines[i] === afterLines[j]
    ) {
      lines.push({
        kind: 'same',
        beforeLine: i + 1,
        afterLine: j + 1,
        text: beforeLines[i],
      });
      i++;
      j++;
    } else if (
      j < afterLines.length &&
      (i === beforeLines.length || dp[i][j + 1] > dp[i + 1][j])
    ) {
      lines.push({
        kind: 'added',
        beforeLine: null,
        afterLine: j + 1,
        text: afterLines[j],
      });
      j++;
    } else {
      lines.push({
        kind: 'removed',
        beforeLine: i + 1,
        afterLine: null,
        text: beforeLines[i],
      });
      i++;
    }
  }
  return lines;
}

export function diffSummary(lines: DiffLine[]): DiffSummary {
  let added = 0;
  let removed = 0;
  let unchanged = 0;
  for (const line of lines) {
    if (line.kind === 'added') {
      added++;
    } else if (line.kind === 'removed') {
      removed++;
    } else {
      unchanged++;
    }
  }
  return { added, removed, unchanged };
}
