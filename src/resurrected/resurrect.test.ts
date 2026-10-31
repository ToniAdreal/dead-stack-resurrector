import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { analyzeLegacy, type LegacyAnalysis } from '../analyzer/analyzeLegacy';
import {
  buildResurrectionPlan,
  generateComponentSource,
} from './resurrect';

function shippedAnalysis(): LegacyAnalysis {
  const repoRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '../..',
  );
  const source = readFileSync(
    path.join(repoRoot, 'legacy', 'jquery-faq-accordion.js'),
    'utf8',
  );
  return analyzeLegacy(source, 'legacy/jquery-faq-accordion.js');
}

describe('resurrection engine', () => {
  it('derives the component name and props from the analysis', () => {
    const plan = buildResurrectionPlan(shippedAnalysis());
    expect(plan.componentName).toBe('FaqAccordion');
    expect(plan.pluginName).toBe('faqAccordion');
    expect(plan.props).toContainEqual({
      name: 'openFirst',
      defaultValue: false,
      type: 'boolean',
    });
  });

  it('preserves every detected behavior and lists legacy markers to remove', () => {
    const plan = buildResurrectionPlan(shippedAnalysis());
    expect(plan.preservedBehaviors).toContain(
      'One-open-at-a-time: opening an answer closes every other answer.',
    );
    expect(plan.removedLegacyMarkers).toContain(
      'Global jQuery dependency (no import).',
    );
  });

  it('generates React source with no legacy markers in it', () => {
    const source = generateComponentSource(shippedAnalysis());
    expect(source).toContain('FaqAccordion');
    expect(source).toContain('useState');
    expect(source).toContain('onClick');
    expect(source).toContain('openFirst = false');
    expect(source).not.toContain('jQuery');
    expect(source).not.toContain('.hide');
    expect(source).not.toContain('.toggle');
    expect(source).not.toContain('.on(');
    expect(source).not.toContain('$(');
  });

  it('does not invent props for an unknown, option-less plugin', () => {
    const analysis: LegacyAnalysis = {
      sourceFile: 'legacy/unknown.js',
      framework: 'plain-script',
      pluginName: null,
      options: [],
      selectors: [],
      behaviors: [],
      legacyMarkers: [],
      interactions: [],
      initialState: 'Initial state could not be determined from static analysis.',
    };
    const plan = buildResurrectionPlan(analysis);
    expect(plan.componentName).toBe('ResurrectedWidget');
    expect(plan.props).toHaveLength(0);
    expect(generateComponentSource(analysis)).toContain('ResurrectedWidget');
  });
});
