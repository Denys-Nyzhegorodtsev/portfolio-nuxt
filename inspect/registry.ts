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
  ['../components/**/*.vue', '../components/**/*.scss', '../composables/*.ts', '../app.config.ts', '../content/en.ts', '../utils/*.ts', '../pages/*.vue'],
  { query: '?raw', import: 'default' },
) as Record<string, () => Promise<string>>;

export interface InspectBlock {
  /** Component name shown in the label, e.g. <HeroSection /> */
  name: string;
  /** Files shown as tabs, paths relative to the project root */
  files: string[];
}

export const blocks: Record<string, InspectBlock> = {
  nav: { name: 'SiteNav', files: ['components/SiteNav/index.vue', 'components/SiteNav/SiteNav.scss', 'components/ThemeSwitcher/index.vue', 'components/ThemeSwitcher/ThemeSwitcher.scss', 'components/LangSwitcher/index.vue'] },
  framework: { name: 'FrameworkSwitcher', files: ['components/FrameworkSwitcher/index.vue', 'components/FrameworkSwitcher/FrameworkSwitcher.scss', 'composables/useFramework.ts', 'app.config.ts'] },
  hero: { name: 'HeroSection', files: ['components/Hero/HeroSection.vue', 'components/Hero/HeroSection.scss', 'components/Hero/VectorField.vue', 'components/Hero/VectorField.scss'] },
  typing: { name: 'TypedRole', files: ['components/Hero/TypedRole.vue', 'components/Hero/TypedRole.scss', 'composables/useTypingEffect.ts'] },
  button: { name: 'MagneticButton', files: ['components/MagneticButton/index.vue', 'components/MagneticButton/MagneticButton.scss', 'composables/useMagnetic.ts'] },
  stats: { name: 'HeroStats', files: ['components/Hero/HeroStats.vue', 'components/Hero/HeroStats.scss', 'composables/useCountUp.ts'] },
  marquee: { name: 'TechMarquee', files: ['components/TechMarquee/index.vue', 'components/TechMarquee/TechMarquee.scss'] },
  converter: { name: 'ConverterDemo', files: ['components/SvgForce/ConverterDemo.vue', 'components/SvgForce/ConverterDemo.scss', 'components/SvgForce/snippets.ts', 'utils/highlight.ts'] },
  svgforce: { name: 'SvgForceSection', files: ['components/SvgForce/SvgForceSection.vue', 'components/SvgForce/SvgForceSection.scss'] },
  work: { name: 'WorkSection', files: ['components/Work/WorkSection.vue', 'components/Work/WorkSection.scss', 'content/en.ts'] },
  card: { name: 'ProjectCard', files: ['components/Work/ProjectCard.vue', 'components/Work/ProjectCard.scss', 'composables/useTilt.ts'] },
  ticker: { name: 'LiveTicker', files: ['components/Realtime/LiveTicker.vue', 'components/Realtime/LiveTicker.scss', 'components/Realtime/SparkLine.vue', 'components/Realtime/SparkLine.scss'] },
  skills: { name: 'SkillsSection', files: ['components/Skills/SkillsSection.vue', 'components/Skills/SkillsSection.scss'] },
  contact: { name: 'ContactSection', files: ['components/Contact/ContactSection.vue', 'components/Contact/ContactSection.scss'] },
  footer: { name: 'SiteFooter', files: ['components/SiteFooter/index.vue', 'components/SiteFooter/SiteFooter.scss'] },
  inspect: { name: 'InspectPanel', files: ['components/Inspect/InspectPanel.vue', 'components/Inspect/InspectPanel.scss', 'inspect/registry.ts', 'composables/useInspect.ts'] },
};

// registry.ts can't glob itself without a cycle, so it is added by hand
const self = () => import('./registry.ts?raw').then((m) => m.default as string);

export async function loadSource(file: string): Promise<string> {
  if (file === 'inspect/registry.ts') return self();
  const load = sources[`../${file}`];
  if (!load) return `// ${file} is not in the Inspect registry`;
  return (await load()).replace(/\s+$/, '');
}
