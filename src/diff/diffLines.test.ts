import { describe, expect, it } from 'vitest';
import { diffLines, diffSummary } from './diffLines';

describe('diffLines', () => {
  it('marks identical inputs as all unchanged with matching line numbers', () => {
    const lines = diffLines('a\nb', 'a\nb');
    expect(lines).toEqual([
      { kind: 'same', beforeLine: 1, afterLine: 1, text: 'a' },
      { kind: 'same', beforeLine: 2, afterLine: 2, text: 'b' },
    ]);
    expect(diffSummary(lines)).toEqual({
      added: 0,
      removed: 0,
      unchanged: 2,
    });
  });

  it('marks every line added when the before text is empty', () => {
    const lines = diffLines('', 'x\ny');
    expect(lines.map((line) => line.kind)).toEqual(['added', 'added']);
    expect(lines[0].afterLine).toBe(1);
    expect(lines[1].afterLine).toBe(2);
  });

  it('marks every line removed when the after text is empty', () => {
    const lines = diffLines('x\ny', '');
    expect(lines.map((line) => line.kind)).toEqual(['removed', 'removed']);
    expect(lines[0].beforeLine).toBe(1);
    expect(lines[1].beforeLine).toBe(2);
  });

  it('renders a changed line as removed then added, keeping context', () => {
    const lines = diffLines('a\nb\nc', 'a\nB\nc');
    expect(lines.map((line) => line.kind)).toEqual([
      'same',
      'removed',
      'added',
      'same',
    ]);
    expect(lines[1]).toEqual({
      kind: 'removed',
      beforeLine: 2,
      afterLine: null,
      text: 'b',
    });
    expect(lines[2]).toEqual({
      kind: 'added',
      beforeLine: null,
      afterLine: 2,
      text: 'B',
    });
    expect(diffSummary(lines)).toEqual({
      added: 1,
      removed: 1,
      unchanged: 2,
    });
  });

  it('keeps line numbers correct around an inserted line', () => {
    const lines = diffLines('a\nc', 'a\nb\nc');
    expect(lines.map((line) => line.kind)).toEqual([
      'same',
      'added',
      'same',
    ]);
    expect(lines[2]).toEqual({
      kind: 'same',
      beforeLine: 2,
      afterLine: 3,
      text: 'c',
    });
  });

  it('treats a trailing newline as a terminator, not an extra line', () => {
    expect(diffLines('a\n', 'a\n')).toHaveLength(1);
    expect(diffLines('a\n', 'a')).toHaveLength(1);
  });

  it('returns no lines for two empty inputs', () => {
    expect(diffLines('', '')).toEqual([]);
  });
});
