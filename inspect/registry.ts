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
  ['../components/**/*.vue', '../components/**/*.scss', '../composables/*.ts', '../app.config.ts', '../content/en.ts', '../content/cv.ts', '../content/snippets.ts', '../utils/*.ts', '../pages/*.vue'],
  { query: '?raw', import: 'default' },
) as Record<string, () => Promise<string>>;

export interface InspectBlock {
  /** Component name shown in the label, e.g. <HeroSection /> */
  name: string;
  /** Files shown as tabs, paths relative to the project root */
  files: string[];
}

export const blocks: Record<string, InspectBlock> = {
  nav: { name: 'SiteNav', files: ['components/organisms/SiteNav/SiteNav.vue', 'components/organisms/SiteNav/SiteNav.scss', 'components/molecules/ThemeSwitcher/ThemeSwitcher.vue', 'components/molecules/ThemeSwitcher/ThemeSwitcher.scss', 'components/molecules/LangSwitcher/LangSwitcher.vue'] },
  framework: { name: 'FrameworkSwitcher', files: ['components/organisms/FrameworkSwitcher/FrameworkSwitcher.vue', 'components/organisms/FrameworkSwitcher/FrameworkSwitcher.scss', 'composables/useFramework.ts', 'app.config.ts'] },
  hero: { name: 'HeroSection', files: ['components/organisms/HeroSection/HeroSection.vue', 'components/organisms/HeroSection/HeroSection.scss', 'components/atoms/VectorField/VectorField.vue', 'components/atoms/VectorField/VectorField.scss'] },
  avatar: { name: 'HeroAvatar', files: ['components/molecules/HeroAvatar/HeroAvatar.vue', 'components/molecules/HeroAvatar/HeroAvatar.scss'] },
  portrait: { name: 'HeroPortrait', files: ['components/molecules/HeroPortrait/HeroPortrait.vue', 'components/molecules/HeroPortrait/HeroPortrait.scss'] },
  typing: { name: 'TypedRole', files: ['components/molecules/TypedRole/TypedRole.vue', 'components/molecules/TypedRole/TypedRole.scss', 'composables/useTypingEffect.ts'] },
  button: { name: 'MagneticButton', files: ['components/atoms/MagneticButton/MagneticButton.vue', 'components/atoms/MagneticButton/MagneticButton.scss', 'composables/useMagnetic.ts'] },
  stats: { name: 'HeroStats', files: ['components/organisms/HeroStats/HeroStats.vue', 'components/organisms/HeroStats/HeroStats.scss', 'composables/useCountUp.ts'] },
  marquee: { name: 'TechMarquee', files: ['components/organisms/TechMarquee/TechMarquee.vue', 'components/organisms/TechMarquee/TechMarquee.scss'] },
  converter: { name: 'ConverterDemo', files: ['components/organisms/ConverterDemo/ConverterDemo.vue', 'components/organisms/ConverterDemo/ConverterDemo.scss', 'content/snippets.ts', 'components/atoms/IconPreview/IconPreview.vue', 'composables/useTypedCode.ts'] },
  svgforce: { name: 'SvgForceSection', files: ['components/organisms/SvgForceSection/SvgForceSection.vue', 'components/organisms/SvgForceSection/SvgForceSection.scss'] },
  work: { name: 'WorkSection', files: ['components/organisms/WorkSection/WorkSection.vue', 'components/organisms/WorkSection/WorkSection.scss', 'content/en.ts'] },
  card: { name: 'ProjectCard', files: ['components/molecules/ProjectCard/ProjectCard.vue', 'components/molecules/ProjectCard/ProjectCard.scss', 'composables/useTilt.ts'] },
  ticker: { name: 'LiveTicker', files: ['components/organisms/LiveTicker/LiveTicker.vue', 'components/organisms/LiveTicker/LiveTicker.scss', 'components/atoms/SparkLine/SparkLine.vue', 'components/atoms/SparkLine/SparkLine.scss'] },
  skills: { name: 'SkillsSection', files: ['components/organisms/SkillsSection/SkillsSection.vue', 'components/organisms/SkillsSection/SkillsSection.scss'] },
  contact: { name: 'ContactSection', files: ['components/organisms/ContactSection/ContactSection.vue', 'components/organisms/ContactSection/ContactSection.scss', 'content/cv.ts'] },
  footer: { name: 'SiteFooter', files: ['components/organisms/SiteFooter/SiteFooter.vue', 'components/organisms/SiteFooter/SiteFooter.scss'] },
  inspect: { name: 'InspectPanel', files: ['components/organisms/InspectPanel/InspectPanel.vue', 'components/organisms/InspectPanel/InspectPanel.scss', 'inspect/registry.ts', 'composables/useInspect.ts'] },
};

// registry.ts can't glob itself without a cycle, so it is added by hand
const self = () => import('./registry.ts?raw').then((m) => m.default as string);

export async function loadSource(file: string): Promise<string> {
  if (file === 'inspect/registry.ts') return self();
  const load = sources[`../${file}`];
  if (!load) return `// ${file} is not in the Inspect registry`;
  return (await load()).replace(/\s+$/, '');
}
