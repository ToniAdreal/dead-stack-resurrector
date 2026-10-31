import { useState } from 'react';

/**
 * The resurrected FAQ accordion (M3 output).
 *
 * This is the modern equivalent of the legacy jQuery plugin
 * `faqAccordion` in `legacy/jquery-faq-accordion.js`, built to the
 * generated spec at `.kiro/specs/legacy-faq-accordion/modernization-spec.md`:
 *
 * - Legacy `$.extend({ openFirst: false }, options)` becomes the typed
 *   `openFirst` prop with the same default.
 * - Legacy `.hide` / `.show` / `.toggle` becomes conditional rendering
 *   driven by `useState`: a closed answer is not rendered at all.
 * - Legacy `.on("click")` becomes an `onClick` handler.
 * - Legacy `.each` over DOM items becomes mapping over an items array.
 * - One-open-at-a-time is preserved: opening an answer closes the
 *   previously open one; clicking the open question closes it.
 *
 * No jQuery, no global dependency, no direct DOM manipulation.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqAccordionProps {
  items: FaqItem[];
  openFirst?: boolean;
}

export default function FaqAccordion({
  items,
  openFirst = false,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    openFirst && items.length > 0 ? 0 : null,
  );

  return (
    <section className="faq-accordion">
      {items.map((item, index) => (
        <div key={item.question} className="faq-item">
          <button
            type="button"
            className="faq-question"
            aria-expanded={openIndex === index}
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
          >
            {item.question}
          </button>
          {openIndex === index && (
            <div className="faq-answer">{item.answer}</div>
          )}
        </div>
      ))}
    </section>
  );
}
