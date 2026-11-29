import { existsSync, globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Read the registry as text: it uses import.meta.glob, which only Vite resolves.
const registry = readFileSync('inspect/registry.ts', 'utf8');
const files = [...registry.matchAll(/'((?:components|composables|content|utils|inspect|pages)\/[^']+|app\.config\.ts)'/g)].map((m) => m[1]);
const keys = [...registry.matchAll(/^\s{2}(\w+): \{ name:/gm)].map((m) => m[1]);

describe('Inspect registry', () => {
  it('points only at files that exist', () => {
    expect(files.length).toBeGreaterThan(10);
    for (const f of files) expect(existsSync(f), f).toBe(true);
  });

  it('has an entry for every data-inspect key used in components', () => {
    const used = new Set<string>();
    for (const f of globSync('components/**/*.vue')) {
      for (const m of readFileSync(f, 'utf8').matchAll(/data-inspect="(\w+)"/g)) used.add(m[1]);
    }
    for (const k of used) expect(keys, k).toContain(k);
  });
});
