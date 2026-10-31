import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { analyzeLegacy } from './analyzeLegacy';

const sampleSource = readFileSync(
  new URL('../../legacy/jquery-faq-accordion.js', import.meta.url),
  'utf8',
);

describe('analyzeLegacy on the shipped jQuery sample', () => {
  const analysis = analyzeLegacy(sampleSource, 'legacy/jquery-faq-accordion.js');

  it('detects the jQuery plugin name and framework', () => {
    expect(analysis.framework).toBe('jquery');
    expect(analysis.pluginName).toBe('faqAccordion');
  });

  it('parses the openFirst option default', () => {
    expect(analysis.options).toEqual([{ name: 'openFirst', defaultValue: false }]);
  });

  it('collects the item, question, and answer selectors', () => {
    expect(analysis.selectors).toEqual(['.faq-item', '.faq-answer', '.faq-question']);
  });

  it('detects one-open-at-a-time and the click interaction', () => {
    expect(analysis.behaviors).toContain(
      'One-open-at-a-time: opening an answer closes every other answer.',
    );
    expect(analysis.interactions).toEqual([
      {
        event: 'click',
        triggerSelector: '.faq-question',
        effect: 'Toggles its own answer and hides all other answers.',
      },
    ]);
  });

  it('derives the openFirst initial state and legacy markers', () => {
    expect(analysis.initialState).toBe(
      'All answers hidden, except the first item when openFirst is true.',
    );
    expect(analysis.legacyMarkers).toContain(
      'Global jQuery dependency (no import).',
    );
    expect(analysis.legacyMarkers).toContain(
      'No ES modules: the code attaches to a global.',
    );
  });
});

describe('analyzeLegacy edge cases', () => {
  it('reports unknown for empty input without crashing', () => {
    const analysis = analyzeLegacy('', 'empty.js');
    expect(analysis.framework).toBe('unknown');
    expect(analysis.pluginName).toBeNull();
    expect(analysis.options).toEqual([]);
    expect(analysis.behaviors).toEqual([]);
  });

  it('parses string and number option defaults from a synthetic plugin', () => {
    const source = [
      '(function ($) {',
      '  $.fn.demoWidget = function (options) {',
      "    var settings = $.extend({ label: 'hello', count: 3 }, options);",
      '  };',
      '})(jQuery);',
    ].join('\n');
    const analysis = analyzeLegacy(source, 'demo.js');
    expect(analysis.pluginName).toBe('demoWidget');
    expect(analysis.options).toEqual([
      { name: 'label', defaultValue: 'hello' },
      { name: 'count', defaultValue: 3 },
    ]);
  });

  it('classifies a non-jQuery script as plain-script', () => {
    const analysis = analyzeLegacy(
      'document.querySelectorAll(".item").forEach((el) => el.classList.add("on"));',
      'plain.js',
    );
    expect(analysis.framework).toBe('plain-script');
    expect(analysis.pluginName).toBeNull();
  });
});
