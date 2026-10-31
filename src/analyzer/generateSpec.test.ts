import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { analyzeLegacy } from './analyzeLegacy';
import { generateSpecMarkdown } from './generateSpec';

const sampleSource = readFileSync(
  new URL('../../legacy/jquery-faq-accordion.js', import.meta.url),
  'utf8',
);

describe('generateSpecMarkdown', () => {
  const spec = generateSpecMarkdown(
    analyzeLegacy(sampleSource, 'legacy/jquery-faq-accordion.js'),
  );

  it('names the plugin, its options, and its selectors', () => {
    expect(spec).toContain('Modernization spec: faqAccordion');
    expect(spec).toContain('`openFirst`');
    expect(spec).toContain('`.faq-question`');
  });

  it('carries the preserved behaviors into acceptance criteria', () => {
    expect(spec).toContain('One-open-at-a-time');
    expect(spec).toContain('Acceptance criteria');
    expect(spec).toContain('No jQuery, no global `$`');
  });

  it('maps jQuery patterns to React equivalents', () => {
    expect(spec).toContain('Conditional rendering driven by `useState`');
    expect(spec).toContain('`onClick` handler');
  });

  it('states its own limits instead of overstating the analysis', () => {
    expect(spec).toContain('never executes it');
  });

  it('still renders a usable spec for undetected input', () => {
    const emptySpec = generateSpecMarkdown(analyzeLegacy('', 'empty.js'));
    expect(emptySpec).toContain('none detected');
    expect(emptySpec).toContain('No options detected.');
  });
});
