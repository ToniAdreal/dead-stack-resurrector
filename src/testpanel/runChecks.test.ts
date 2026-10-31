import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { runResurrectionChecks } from './runChecks';

const BEFORE = `$.fn.faqAccordion = function (options) {
  $answer.hide();
  $item.find('.faq-question').on('click', function () {
    $answer.toggle();
  });
};`;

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

describe('runResurrectionChecks', () => {
  it('passes every check for a clean resurrection', () => {
    const result = runResurrectionChecks(BEFORE, AFTER);
    expect(result.allPassed).toBe(true);
    expect(result.passedCount).toBe(result.total);
    expect(result.total).toBeGreaterThan(0);
  });

  it('fails the jQuery check when a legacy marker survives', () => {
    const result = runResurrectionChecks(BEFORE, `${AFTER}\n$(root).hide();`);
    expect(result.allPassed).toBe(false);
    const check = result.checks.find((item) => item.id === 'no-jquery');
    expect(check?.passed).toBe(false);
    expect(check?.detail).toContain('$(');
  });

  it('ignores legacy APIs named only in a doc comment', () => {
    const withComment = `/* Legacy .on("click") becomes onClick. */\n${AFTER}`;
    const result = runResurrectionChecks(BEFORE, withComment);
    const check = result.checks.find((item) => item.id === 'click-handler');
    expect(check?.passed).toBe(true);
  });

  it('fails the diff-is-real check when the before source has no markers', () => {
    const result = runResurrectionChecks('const x = 1;', AFTER);
    const check = result.checks.find((item) => item.id === 'diff-is-real');
    expect(check?.passed).toBe(false);
  });

  it('passes every check for the real shipped before/after sources', () => {
    const before = readFileSync(
      new URL('../../legacy/jquery-faq-accordion.js', import.meta.url),
      'utf8',
    );
    const after = readFileSync(
      new URL('../resurrected/FaqAccordion.tsx', import.meta.url),
      'utf8',
    );
    const result = runResurrectionChecks(before, after);
    expect(
      result.checks.filter((check) => !check.passed).map((check) => check.id),
    ).toEqual([]);
    expect(result.allPassed).toBe(true);
  });
});
