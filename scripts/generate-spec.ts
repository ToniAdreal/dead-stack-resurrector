/**
 * Regenerates the checked-in modernization spec for the shipped legacy
 * sample: `npm run generate-spec` writes
 * `.kiro/specs/legacy-faq-accordion/modernization-spec.md`.
 *
 * Run with Node 24 type stripping (no build step): the imports below use
 * explicit `.ts` extensions so Node can resolve them directly.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeLegacy } from '../src/analyzer/analyzeLegacy.ts';
import { generateSpecMarkdown } from '../src/analyzer/generateSpec.ts';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const legacyPath = path.join(repoRoot, 'legacy', 'jquery-faq-accordion.js');
const outputDir = path.join(repoRoot, '.kiro', 'specs', 'legacy-faq-accordion');
const outputPath = path.join(outputDir, 'modernization-spec.md');

const source = readFileSync(legacyPath, 'utf8');
const analysis = analyzeLegacy(source, 'legacy/jquery-faq-accordion.js');
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, generateSpecMarkdown(analysis));
console.log(`Wrote ${path.relative(repoRoot, outputPath)}`);
console.log(
  `Plugin: ${analysis.pluginName ?? 'none'}, behaviors: ${analysis.behaviors.length}, selectors: ${analysis.selectors.length}`,
);
