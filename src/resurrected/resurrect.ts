import type { LegacyAnalysis, LegacyOption } from '../analyzer/analyzeLegacy';

/**
 * The M3 resurrection engine: deterministic, spec-driven, no model call.
 *
 * It consumes a LegacyAnalysis (M2 output) and produces two things:
 *
 * 1. A resurrection plan: the component name, the typed props derived
 *    from the legacy options, the behaviors that must be preserved, and
 *    the legacy markers that must be gone from the resurrected code.
 * 2. A generated component source string for the sample class this
 *    engine supports (a jQuery plugin with an openFirst-style boolean
 *    option and a one-open-at-a-time click interaction). The shipped
 *    `FaqAccordion` component is the hand-checked instance of that
 *    generated shape; the generated source is verified by tests to
 *    contain the React equivalents and none of the legacy markers.
 *
 * Anything the analysis does not detect is not invented: an unknown
 * plugin gets the generic component name, and undetected options yield
 * no props. The plan says exactly what the engine knows.
 */

export interface ResurrectedProp {
  name: string;
  defaultValue: string | number | boolean | null;
  type: string;
}

export interface ResurrectionPlan {
  componentName: string;
  pluginName: string | null;
  props: ResurrectedProp[];
  preservedBehaviors: string[];
  removedLegacyMarkers: string[];
  initialOpenIndex: string;
}

function toPascalCase(name: string): string {
  return name
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function propType(option: LegacyOption): string {
  if (typeof option.defaultValue === 'boolean') return 'boolean';
  if (typeof option.defaultValue === 'number') return 'number';
  if (typeof option.defaultValue === 'string') return 'string';
  return 'unknown';
}

function formatDefault(value: string | number | boolean | null): string {
  if (typeof value === 'string') return `"${value}"`;
  if (value === null) return 'undefined';
  return String(value);
}

export function buildResurrectionPlan(
  analysis: LegacyAnalysis,
): ResurrectionPlan {
  const componentName = analysis.pluginName
    ? toPascalCase(analysis.pluginName)
    : 'ResurrectedWidget';
  const openFirst = analysis.options.find(
    (option) => option.name === 'openFirst',
  );
  return {
    componentName,
    pluginName: analysis.pluginName,
    props: analysis.options.map((option) => ({
      name: option.name,
      defaultValue: option.defaultValue,
      type: propType(option),
    })),
    preservedBehaviors: [...analysis.behaviors],
    removedLegacyMarkers: [...analysis.legacyMarkers],
    initialOpenIndex:
      openFirst && openFirst.defaultValue === true
        ? 'First item open when openFirst is true.'
        : 'No item open initially, except the first item when openFirst is true.',
  };
}

export function generateComponentSource(analysis: LegacyAnalysis): string {
  const plan = buildResurrectionPlan(analysis);
  const openFirst = analysis.options.find(
    (option) => option.name === 'openFirst',
  );
  const propLines = plan.props
    .map(
      (prop) =>
        `  ${prop.name}?: ${prop.type};`,
    )
    .join('\n');
  const destructured = plan.props
    .map(
      (prop) =>
        `  ${prop.name} = ${formatDefault(prop.defaultValue)},`,
    )
    .join('\n');
  const initialState = openFirst
    ? 'openFirst && items.length > 0 ? 0 : null'
    : 'null';

  return [
    `import { useState } from 'react';`,
    ``,
    `export interface ${plan.componentName}Item {`,
    `  question: string;`,
    `  answer: string;`,
    `}`,
    ``,
    `export interface ${plan.componentName}Props {`,
    `  items: ${plan.componentName}Item[];`,
    propLines,
    `}`,
    ``,
    `export default function ${plan.componentName}({`,
    `  items,`,
    destructured,
    `}: ${plan.componentName}Props) {`,
    `  const [openIndex, setOpenIndex] = useState<number | null>(${initialState});`,
    ``,
    `  return (`,
    `    <section>`,
    `      {items.map((item, index) => (`,
    `        <div key={item.question}>`,
    `          <button type="button" onClick={() => setOpenIndex(openIndex === index ? null : index)}>`,
    `            {item.question}`,
    `          </button>`,
    `          {openIndex === index && <div>{item.answer}</div>}`,
    `        </div>`,
    `      ))}`,
    `    </section>`,
    `  );`,
    `}`,
    ``,
  ].join('\n');
}
