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
  ['../components/**/*.vue', '../components/**/*.scss', '../composables/*.ts', '../app.config.ts', '../content/en.ts', '../content/cv.ts', '../utils/*.ts', '../pages/*.vue'],
  { query: '?raw', import: 'default' },
) as Record<string, () => Promise<string>>;

export interface InspectBlock {
  /** Component name shown in the label, e.g. <HeroSection /> */
  name: string;
  /** Files shown as tabs, paths relative to the project root */
  files: string[];
}

export const blocks: Record<string, InspectBlock> = {
  nav: { name: 'SiteNav', files: ['components/SiteNav/SiteNav.vue', 'components/SiteNav/SiteNav.scss', 'components/ThemeSwitcher/ThemeSwitcher.vue', 'components/ThemeSwitcher/ThemeSwitcher.scss', 'components/LangSwitcher/LangSwitcher.vue'] },
  framework: { name: 'FrameworkSwitcher', files: ['components/FrameworkSwitcher/FrameworkSwitcher.vue', 'components/FrameworkSwitcher/FrameworkSwitcher.scss', 'composables/useFramework.ts', 'app.config.ts'] },
  hero: { name: 'HeroSection', files: ['components/Hero/HeroSection/HeroSection.vue', 'components/Hero/HeroSection/HeroSection.scss', 'components/Hero/VectorField/VectorField.vue', 'components/Hero/VectorField/VectorField.scss'] },
  avatar: { name: 'HeroAvatar', files: ['components/Hero/HeroAvatar/HeroAvatar.vue', 'components/Hero/HeroAvatar/HeroAvatar.scss'] },
  portrait: { name: 'HeroPortrait', files: ['components/Hero/HeroPortrait/HeroPortrait.vue', 'components/Hero/HeroPortrait/HeroPortrait.scss'] },
  typing: { name: 'TypedRole', files: ['components/Hero/TypedRole/TypedRole.vue', 'components/Hero/TypedRole/TypedRole.scss', 'composables/useTypingEffect.ts'] },
  button: { name: 'MagneticButton', files: ['components/MagneticButton/MagneticButton.vue', 'components/MagneticButton/MagneticButton.scss', 'composables/useMagnetic.ts'] },
  stats: { name: 'HeroStats', files: ['components/Hero/HeroStats/HeroStats.vue', 'components/Hero/HeroStats/HeroStats.scss', 'composables/useCountUp.ts'] },
  marquee: { name: 'TechMarquee', files: ['components/TechMarquee/TechMarquee.vue', 'components/TechMarquee/TechMarquee.scss'] },
  converter: { name: 'ConverterDemo', files: ['components/SvgForce/ConverterDemo/ConverterDemo.vue', 'components/SvgForce/ConverterDemo/ConverterDemo.scss', 'components/SvgForce/ConverterDemo/snippets.ts', 'components/SvgForce/IconPreview/IconPreview.vue', 'composables/useTypedCode.ts'] },
  svgforce: { name: 'SvgForceSection', files: ['components/SvgForce/SvgForceSection/SvgForceSection.vue', 'components/SvgForce/SvgForceSection/SvgForceSection.scss'] },
  work: { name: 'WorkSection', files: ['components/Work/WorkSection/WorkSection.vue', 'components/Work/WorkSection/WorkSection.scss', 'content/en.ts'] },
  card: { name: 'ProjectCard', files: ['components/Work/ProjectCard/ProjectCard.vue', 'components/Work/ProjectCard/ProjectCard.scss', 'composables/useTilt.ts'] },
  ticker: { name: 'LiveTicker', files: ['components/Realtime/LiveTicker/LiveTicker.vue', 'components/Realtime/LiveTicker/LiveTicker.scss', 'components/Realtime/SparkLine/SparkLine.vue', 'components/Realtime/SparkLine/SparkLine.scss'] },
  skills: { name: 'SkillsSection', files: ['components/Skills/SkillsSection/SkillsSection.vue', 'components/Skills/SkillsSection/SkillsSection.scss'] },
  contact: { name: 'ContactSection', files: ['components/Contact/ContactSection/ContactSection.vue', 'components/Contact/ContactSection/ContactSection.scss', 'content/cv.ts'] },
  footer: { name: 'SiteFooter', files: ['components/SiteFooter/SiteFooter.vue', 'components/SiteFooter/SiteFooter.scss'] },
  inspect: { name: 'InspectPanel', files: ['components/Inspect/InspectPanel/InspectPanel.vue', 'components/Inspect/InspectPanel/InspectPanel.scss', 'inspect/registry.ts', 'composables/useInspect.ts'] },
};

// registry.ts can't glob itself without a cycle, so it is added by hand
const self = () => import('./registry.ts?raw').then((m) => m.default as string);

export async function loadSource(file: string): Promise<string> {
  if (file === 'inspect/registry.ts') return self();
  const load = sources[`../${file}`];
  if (!load) return `// ${file} is not in the Inspect registry`;
  return (await load()).replace(/\s+$/, '');
}
