import type { FaqItem } from './FaqAccordion';

/** Fictional demo data for the shipped sample; not a real FAQ. */
export const SAMPLE_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does the Resurrector do?',
    answer:
      'It turns a small legacy project into a modern TypeScript/React app, with a spec and tests deciding whether the behavior survived.',
  },
  {
    question: 'What is the spec for?',
    answer:
      'The spec is the checkable middle step: it lists the behaviors the resurrection must preserve, so a rewrite cannot silently drop one.',
  },
  {
    question: 'How do I know the resurrection worked?',
    answer:
      'The generated test suite runs against the resurrected component and reports PASS or FAIL for each preserved behavior.',
  },
];
