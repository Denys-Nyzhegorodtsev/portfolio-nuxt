import type Prism from 'prismjs';

export type Lang = 'vue' | 'typescript' | 'tsx' | 'scss' | 'markup';

let prism: typeof Prism | null = null;

/** Loads Prism and the grammars this site needs, once, on the client only. */
export async function loadPrism() {
  if (prism) return prism;
  const { default: P } = await import('prismjs');
  await import('prismjs/components/prism-typescript');
  await import('prismjs/components/prism-jsx');
  await import('prismjs/components/prism-tsx');
  await import('prismjs/components/prism-scss');
  // A .vue file is HTML whose <script> is TypeScript and <style> is SCSS.
  P.languages.markup.tag.addInlined('script', 'typescript');
  P.languages.markup.tag.addInlined('style', 'scss');
  prism = P;
  return P;
}

const escape = (s: string) =>
  s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);

/** Returns highlighted HTML. Falls back to escaped text until Prism is loaded. */
export function highlight(code: string, lang: Lang) {
  if (!prism) return escape(code);
  const grammar = prism.languages[lang === 'vue' ? 'markup' : lang];
  return grammar ? prism.highlight(code, grammar, lang) : escape(code);
}

export function langOf(file: string): Lang {
  if (file.endsWith('.vue')) return 'vue';
  if (file.endsWith('.scss')) return 'scss';
  if (file.endsWith('.tsx')) return 'tsx';
  return 'typescript';
}

export const langLabel: Record<Lang, string> = {
  vue: 'Vue SFC',
  typescript: 'TypeScript',
  tsx: 'TypeScript React',
  scss: 'SCSS',
  markup: 'SVG',
};
