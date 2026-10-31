// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import DiffViewer from './DiffViewer';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function renderViewer(before: string, after: string) {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root?.render(
      <DiffViewer
        before={before}
        after={after}
        beforeLabel="legacy.js"
        afterLabel="Component.tsx"
      />,
    );
  });
  return container;
}

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  root = null;
  container?.remove();
  container = null;
});

describe('DiffViewer', () => {
  it('shows the counts summary and one row per diff line', () => {
    const el = renderViewer('a\nb', 'a\nB');
    expect(el.textContent).toContain('1 lines added');
    expect(el.textContent).toContain('1 lines removed');
    expect(el.textContent).toContain('1 lines unchanged');
    expect(el.querySelectorAll('.diff-line')).toHaveLength(3);
    expect(el.querySelectorAll('.diff-removed')).toHaveLength(1);
    expect(el.querySelectorAll('.diff-added')).toHaveLength(1);
    expect(el.querySelectorAll('.diff-same')).toHaveLength(1);
  });

  it('labels both sides so the viewer reads as before/after', () => {
    const el = renderViewer('a', 'a');
    expect(el.textContent).toContain('Before: legacy.js');
    expect(el.textContent).toContain('After: Component.tsx');
  });

  it('renders an unchanged line with both line numbers', () => {
    const el = renderViewer('a', 'a');
    const row = el.querySelector('.diff-same');
    expect(row?.textContent).toContain('a');
    // Both line-number cells hold "1".
    expect(row?.querySelectorAll('.diff-lineno')[0].textContent).toBe('1');
    expect(row?.querySelectorAll('.diff-lineno')[1].textContent).toBe('1');
  });
});
