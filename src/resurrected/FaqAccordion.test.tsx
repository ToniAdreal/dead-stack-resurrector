// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import FaqAccordion, { type FaqItem } from './FaqAccordion';
import { SAMPLE_FAQ_ITEMS } from './sampleFaqItems';

// React's act() checks this flag at call time; jsdom via Vitest does
// not set it, so set it here to avoid "not configured to support act"
// warnings (the tests pass either way, but the warnings hide real ones).
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/**
 * Generated-test equivalent for M3: every test below mirrors one
 * acceptance criterion from the generated spec at
 * `.kiro/specs/legacy-faq-accordion/modernization-spec.md`.
 * Rendering uses react-dom directly (no testing-library dependency).
 */

const ITEMS: FaqItem[] = [
  { question: 'First question?', answer: 'First answer.' },
  { question: 'Second question?', answer: 'Second answer.' },
  { question: 'Third question?', answer: 'Third answer.' },
];

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function renderAccordion(props: {
  items: FaqItem[];
  openFirst?: boolean;
}) {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root?.render(<FaqAccordion {...props} />);
  });
  return container;
}

function questions(): NodeListOf<Element> {
  return container?.querySelectorAll('.faq-question') ?? document.querySelectorAll('.never-matches');
}

function answers(): NodeListOf<Element> {
  return container?.querySelectorAll('.faq-answer') ?? document.querySelectorAll('.never-matches');
}

function clickQuestion(index: number) {
  const button = questions()[index] as HTMLElement;
  act(() => {
    button.click();
  });
}

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  root = null;
  container?.remove();
  container = null;
});

describe('FaqAccordion (resurrected from faqAccordion spec)', () => {
  it('renders every question and hides all answers by default', () => {
    renderAccordion({ items: ITEMS });
    expect(questions()).toHaveLength(3);
    expect(answers()).toHaveLength(0);
  });

  it('opens only the first item when openFirst is true', () => {
    renderAccordion({ items: ITEMS, openFirst: true });
    expect(answers()).toHaveLength(1);
    expect(answers()[0].textContent).toBe('First answer.');
  });

  it('clicking a question toggles its answer', () => {
    renderAccordion({ items: ITEMS });
    clickQuestion(1);
    expect(answers()).toHaveLength(1);
    expect(answers()[0].textContent).toBe('Second answer.');
    clickQuestion(1);
    expect(answers()).toHaveLength(0);
  });

  it('is one-open-at-a-time: opening an answer closes the others', () => {
    renderAccordion({ items: ITEMS, openFirst: true });
    clickQuestion(2);
    expect(answers()).toHaveLength(1);
    expect(answers()[0].textContent).toBe('Third answer.');
  });

  it('renders nothing for an empty items array', () => {
    renderAccordion({ items: [] });
    expect(questions()).toHaveLength(0);
    expect(answers()).toHaveLength(0);
  });

  it('ships fictional sample items for the demo', () => {
    expect(SAMPLE_FAQ_ITEMS.length).toBeGreaterThan(0);
    for (const item of SAMPLE_FAQ_ITEMS) {
      expect(item.question.length).toBeGreaterThan(0);
      expect(item.answer.length).toBeGreaterThan(0);
    }
  });
});
