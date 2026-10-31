/**
 * Static analyzer for the legacy resurrection input.
 *
 * Deliberately heuristic and deterministic: it reads the legacy source as
 * text with regular expressions and never executes it. A plugin too
 * complex for these patterns still gets a spec, but with fewer detected
 * behaviors, which is exactly what the generated spec says. This module
 * is the M2 checkable middle step: legacy code in, structured facts out,
 * and the spec generator in generateSpec.ts turns those facts into prose.
 */

export type LegacyFramework = 'jquery' | 'plain-script' | 'unknown';

export interface LegacyOption {
  name: string;
  defaultValue: string | number | boolean | null;
}

export interface LegacyInteraction {
  event: string;
  triggerSelector: string;
  effect: string;
}

export interface LegacyAnalysis {
  sourceFile: string;
  framework: LegacyFramework;
  pluginName: string | null;
  options: LegacyOption[];
  selectors: string[];
  behaviors: string[];
  legacyMarkers: string[];
  interactions: LegacyInteraction[];
  initialState: string;
}

function parseLiteral(raw: string): string | number | boolean | null {
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
  const quoted = /^'(.*)'$/.exec(raw) ?? /^"(.*)"$/.exec(raw);
  if (quoted) return quoted[1];
  return null;
}

function parseOptions(source: string): LegacyOption[] {
  const extendMatch = /\$\.extend\(\s*\{([^}]*)\}\s*,\s*options\s*\)/.exec(source);
  if (!extendMatch) return [];
  const options: LegacyOption[] = [];
  for (const entry of extendMatch[1].split(',')) {
    const match =
      /([A-Za-z_$][\w$]*)\s*:\s*(true|false|-?\d+(?:\.\d+)?|'[^']*'|"[^"]*")/.exec(
        entry,
      );
    if (match) {
      options.push({ name: match[1], defaultValue: parseLiteral(match[2]) });
    }
  }
  return options;
}

function parseSelectors(source: string): string[] {
  const selectors: string[] = [];
  const pattern = /\.find\(\s*['"]([^'"]+)['"]\s*\)/g;
  for (const match of source.matchAll(pattern)) {
    if (!selectors.includes(match[1])) selectors.push(match[1]);
  }
  return selectors;
}

function parseInteractions(source: string): LegacyInteraction[] {
  const interactions: LegacyInteraction[] = [];
  const pattern =
    /\.find\(\s*['"]([^'"]+)['"]\s*\)\s*\.on\(\s*['"]([^'"]+)['"]\s*,/g;
  for (const match of source.matchAll(pattern)) {
    const rest = source.slice(match.index + match[0].length, match.index + 400);
    const closesOthers = /\.not\([^)]*\)\.hide\(\)/.test(rest);
    const toggles = /\.toggle\(\)/.test(rest);
    const effect =
      closesOthers && toggles
        ? 'Toggles its own answer and hides all other answers.'
        : toggles
          ? 'Toggles its own answer.'
          : 'Handles the event.';
    interactions.push({
      event: match[2],
      triggerSelector: match[1],
      effect,
    });
  }
  return interactions;
}

export function analyzeLegacy(source: string, sourceFile: string): LegacyAnalysis {
  const isJquery = /\$\.fn\.|jQuery/.test(source);
  const pluginMatch = /\$\.fn\.([A-Za-z_$][\w$]*)/.exec(source);
  const options = parseOptions(source);
  const selectors = parseSelectors(source);
  const interactions = parseInteractions(source);

  const closesOthers = /\.not\([^)]*\)\.hide\(\)/.test(source);
  const toggles = /\.toggle\(\)/.test(source);
  const hidesOnInit = /\.hide\(\)/.test(source);
  const hasClick = /\.on\(\s*['"]click['"]/.test(source);

  const behaviors: string[] = [];
  if (hasClick) behaviors.push('Clicking a question toggles its answer.');
  if (closesOthers && toggles) {
    behaviors.push(
      'One-open-at-a-time: opening an answer closes every other answer.',
    );
  }
  if (/\.each\(/.test(source)) {
    behaviors.push('The plugin iterates over each item in the root container.');
  }

  const openFirst = options.find((option) => option.name === 'openFirst');
  const initialState =
    hidesOnInit && openFirst
      ? 'All answers hidden, except the first item when openFirst is true.'
      : hidesOnInit
        ? 'All answers hidden on initialization.'
        : 'Initial state could not be determined from static analysis.';

  const legacyMarkers: string[] = [];
  if (isJquery) legacyMarkers.push('Global jQuery dependency (no import).');
  if (!/^\s*import\s/m.test(source) && !/^\s*export\s/m.test(source)) {
    legacyMarkers.push('No ES modules: the code attaches to a global.');
  }
  if (/\.hide\(\)|\.show\(\)|\.toggle\(\)/.test(source)) {
    legacyMarkers.push(
      'Direct DOM visibility manipulation (.hide / .show / .toggle).',
    );
  }
  if (/\.on\(/.test(source)) {
    legacyMarkers.push('Direct DOM event binding (.on).');
  }

  return {
    sourceFile,
    framework: source.trim() === '' ? 'unknown' : isJquery ? 'jquery' : 'plain-script',
    pluginName: pluginMatch ? pluginMatch[1] : null,
    options,
    selectors,
    behaviors,
    legacyMarkers,
    interactions,
    initialState,
  };
}
