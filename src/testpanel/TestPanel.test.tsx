// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import TestPanel from './TestPanel';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const BEFORE = '$.fn.faqAccordion = function () {};';
const AFTER = `export default function FaqAccordion({ items, openFirst = false }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section>
      {items.map((item, index) => (
        <div key={item.question}>
          <button type="button" onClick={() => setOpenIndex(index)}>
            {item.question}
          </button>
          {openIndex === index && <div>{item.answer}</div>}
        </div>
      ))}
    </section>
  );
}`;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function renderPanel(before: string, after: string) {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root?.render(<TestPanel before={before} after={after} />);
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

describe('TestPanel', () => {
  it('shows no verdict before the button is clicked', () => {
    const el = renderPanel(BEFORE, AFTER);
    expect(el.textContent).toContain('Run verification checks');
    expect(el.querySelector('.test-results')).toBeNull();
  });

  it('reports all checks passed after one click on a clean pair', () => {
    const el = renderPanel(BEFORE, AFTER);
    act(() => {
      el.querySelector('button')?.click();
    });
    const results = el.querySelector('.test-results');
    expect(results?.textContent).toContain('All');
    expect(results?.textContent).toContain('checks passed');
    expect(el.querySelectorAll('.check-pass').length).toBeGreaterThan(0);
    expect(el.querySelectorAll('.check-fail')).toHaveLength(0);
  });

  it('reports a failure after one click when a marker survives', () => {
    const el = renderPanel(BEFORE, `${AFTER}\n$(root).hide();`);
    act(() => {
      el.querySelector('button')?.click();
    });
    expect(el.querySelectorAll('.check-fail').length).toBeGreaterThan(0);
    expect(el.querySelector('.test-results')?.textContent).toContain(
      'of',
    );
  });
});
