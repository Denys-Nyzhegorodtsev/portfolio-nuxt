import { globSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { describe, expect, it } from 'vitest';

// Atoms are the smallest parts, molecules combine atoms, organisms combine both.
const LEVELS = ['atoms', 'molecules', 'organisms'];

const files = globSync('components/**/*.vue');
const levelOf = (f: string) => LEVELS.indexOf(f.split('/')[1]);
const level = new Map(files.map((f) => [basename(f, '.vue'), levelOf(f)]));

describe('Atomic layers', () => {
  it('keeps every component in components/<level>/<Name>/<Name>.vue', () => {
    expect(files.length).toBeGreaterThan(20);
    for (const f of files) {
      expect(f).toMatch(/^components\/(atoms|molecules|organisms)\/(\w+)\/\2\.vue$/);
    }
  });

  it('gives every component a unique name', () => {
    expect(level.size).toBe(files.length);
  });

  it('never uses a component of a higher level, and atoms use only atoms', () => {
    for (const f of files) {
      const template = readFileSync(f, 'utf8').match(/<template>[\s\S]*<\/template>/)?.[0] ?? '';
      for (const [, tag] of template.matchAll(/<([A-Z]\w+)/g)) {
        if (level.has(tag)) expect(level.get(tag), `${f} uses <${tag}>`).toBeLessThanOrEqual(levelOf(f));
      }
    }
  });
});
