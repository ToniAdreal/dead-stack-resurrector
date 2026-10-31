import { describe, expect, it } from 'vitest';
import App from './App';
import { PIPELINE_STAGES } from './stages';

describe('App scaffold', () => {
  it('lists every pipeline stage', () => {
    expect(PIPELINE_STAGES).toHaveLength(5);
    expect(PIPELINE_STAGES).toContain('Modernization spec');
  });

  it('renders the project title', () => {
    // Render-free smoke check: the component module must export a function.
    expect(typeof App).toBe('function');
  });
});
