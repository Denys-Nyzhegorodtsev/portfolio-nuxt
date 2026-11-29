/**
 * Inspect mode shows the real source of this build (the Nuxt one).
 * The keys below are a contract shared with the React and Angular builds:
 * the same `data-inspect` key maps to that framework's own files there.
 *
 * Vite's `?raw` query turns every file below into a string at build time.
 * The loaders are lazy, so the sources are only downloaded the first time
 * someone opens Inspect mode.
 */
const sources = import.meta.glob(
  ['../components/**/*.vue', '../composables/*.ts', '../app.config.ts', '../content/en.ts', '../utils/*.ts', '../pages/*.vue'],
  { query: '?raw', import: 'default' },
) as Record<string, () => Promise<string>>;

export interface InspectBlock {
  /** Component name shown in the label, e.g. <HeroSection /> */
  name: string;
  /** Files shown as tabs, paths relative to the project root */
  files: string[];
}

export const blocks: Record<string, InspectBlock> = {
  nav: { name: 'SiteNav', files: ['components/SiteNav/index.vue', 'components/ThemeSwitcher/index.vue', 'components/LangSwitcher/index.vue'] },
  framework: { name: 'FrameworkSwitcher', files: ['components/FrameworkSwitcher/index.vue', 'composables/useFramework.ts', 'app.config.ts'] },
  hero: { name: 'HeroSection', files: ['components/Hero/HeroSection.vue', 'components/Hero/VectorField.vue'] },
  typing: { name: 'TypedRole', files: ['components/Hero/TypedRole.vue', 'composables/useTypingEffect.ts'] },
  button: { name: 'MagneticButton', files: ['components/MagneticButton/index.vue', 'composables/useMagnetic.ts'] },
  stats: { name: 'HeroStats', files: ['components/Hero/HeroStats.vue', 'composables/useCountUp.ts'] },
  marquee: { name: 'TechMarquee', files: ['components/TechMarquee/index.vue'] },
  converter: { name: 'ConverterDemo', files: ['components/SvgForce/ConverterDemo.vue', 'components/SvgForce/snippets.ts', 'utils/highlight.ts'] },
  svgforce: { name: 'SvgForceSection', files: ['components/SvgForce/SvgForceSection.vue'] },
  work: { name: 'WorkSection', files: ['components/Work/WorkSection.vue', 'content/en.ts'] },
  card: { name: 'ProjectCard', files: ['components/Work/ProjectCard.vue', 'composables/useTilt.ts'] },
  ticker: { name: 'LiveTicker', files: ['components/Realtime/LiveTicker.vue', 'components/Realtime/SparkLine.vue'] },
  skills: { name: 'SkillsSection', files: ['components/Skills/SkillsSection.vue'] },
  contact: { name: 'ContactSection', files: ['components/Contact/ContactSection.vue'] },
  footer: { name: 'SiteFooter', files: ['components/SiteFooter/index.vue'] },
  inspect: { name: 'InspectPanel', files: ['components/Inspect/InspectPanel.vue', 'inspect/registry.ts', 'composables/useInspect.ts'] },
};

// registry.ts can't glob itself without a cycle, so it is added by hand
const self = () => import('./registry.ts?raw').then((m) => m.default as string);

export async function loadSource(file: string): Promise<string> {
  if (file === 'inspect/registry.ts') return self();
  const load = sources[`../${file}`];
  if (!load) return `// ${file} is not in the Inspect registry`;
  return (await load()).replace(/\s+$/, '');
}
