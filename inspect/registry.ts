/**
 * Inspect mode shows the real source of this build (the Nuxt one).
 * The keys below are a contract shared with the Next and Angular builds:
 * the same `data-inspect` key maps to that framework's own files there.
 *
 * Vite's `?raw` query turns every file below into a string at build time.
 * The loaders are lazy, so the sources are only downloaded the first time
 * someone opens Inspect mode.
 */
const sources = import.meta.glob(
  ['../components/**/*.vue', '../components/**/*.scss', '../composables/*.ts', '../app.config.ts', '../content/en.ts', '../content/contacts.ts', '../content/cv.ts', '../content/snippets.ts', '../utils/*.ts', '../pages/*.vue'],
  { query: '?raw', import: 'default' },
) as Record<string, () => Promise<string>>;

export interface InspectBlock {
  /** Component name shown in the label, e.g. <HeroSection /> */
  name: string;
  /** Files shown as tabs, paths relative to the project root */
  files: string[];
}

export const blocks: Record<string, InspectBlock> = {
  nav: { name: 'SiteNav', files: [
    'components/organisms/SiteNav/SiteNav.vue',
    'components/organisms/SiteNav/SiteNav.scss',
    'components/atoms/IconButton/IconButton.vue',
    'components/atoms/IconButton/IconButton.scss',
    'components/atoms/NavLink/NavLink.vue',
    'components/atoms/NavLink/NavLink.scss',
    'components/molecules/ThemeSwitcher/ThemeSwitcher.vue',
    'components/molecules/ThemeSwitcher/ThemeSwitcher.scss',
    'components/molecules/LangSwitcher/LangSwitcher.vue',
    'components/molecules/Logo/Logo.vue',
    'components/molecules/Logo/Logo.scss',
    'utils/icons.ts',
  ] },
  framework: { name: 'FrameworkSwitcher', files: [
    'components/organisms/FrameworkSwitcher/FrameworkSwitcher.vue',
    'components/organisms/FrameworkSwitcher/FrameworkSwitcher.scss',
    'components/molecules/FrameworkOption/FrameworkOption.vue',
    'components/molecules/FrameworkOption/FrameworkOption.scss',
    'components/atoms/FrameworkLogo/FrameworkLogo.vue',
    'components/atoms/FrameworkLogo/FrameworkLogo.scss',
    'components/atoms/SoonBadge/SoonBadge.vue',
    'components/atoms/SoonBadge/SoonBadge.scss',
    'composables/useFramework.ts',
    'app.config.ts',
  ] },
  hero: { name: 'HeroSection', files: [
    'components/organisms/HeroSection/HeroSection.vue',
    'components/organisms/HeroSection/HeroSection.scss',
    'components/molecules/StatusPill/StatusPill.vue',
    'components/molecules/StatusPill/StatusPill.scss',
    'components/atoms/VectorField/VectorField.vue',
    'components/atoms/VectorField/VectorField.scss',
  ] },
  cvMenu: { name: 'CvMenu', files: [
    'components/molecules/CvMenu/CvMenu.vue',
    'components/molecules/CvMenu/CvMenu.scss',
    'components/atoms/MagneticButton/MagneticButton.vue',
    'components/atoms/MagneticButton/MagneticButton.scss',
    'content/cv.ts',
  ] },
  avatar: { name: 'HeroAvatar', files: [
    'components/molecules/HeroAvatar/HeroAvatar.vue',
    'components/molecules/HeroAvatar/HeroAvatar.scss',
    'components/molecules/PhotoDialog/PhotoDialog.vue',
    'components/molecules/PhotoDialog/PhotoDialog.scss',
    'components/atoms/PhotoPicture/PhotoPicture.vue',
  ] },
  portrait: { name: 'HeroPortrait', files: [
    'components/molecules/HeroPortrait/HeroPortrait.vue',
    'components/molecules/HeroPortrait/HeroPortrait.scss',
    'components/atoms/PhotoPicture/PhotoPicture.vue',
  ] },
  typing: { name: 'TypedRole', files: [
    'components/molecules/TypedRole/TypedRole.vue',
    'components/molecules/TypedRole/TypedRole.scss',
    'composables/useTypingEffect.ts',
  ] },
  button: { name: 'MagneticButton', files: [
    'components/atoms/MagneticButton/MagneticButton.vue',
    'components/atoms/MagneticButton/MagneticButton.scss',
    'composables/useMagnetic.ts',
  ] },
  stats: { name: 'HeroStats', files: [
    'components/organisms/HeroStats/HeroStats.vue',
    'components/organisms/HeroStats/HeroStats.scss',
    'components/molecules/StatCard/StatCard.vue',
    'components/molecules/StatCard/StatCard.scss',
    'components/atoms/StatValue/StatValue.vue',
    'components/atoms/StatValue/StatValue.scss',
    'composables/useCountUp.ts',
  ] },
  marquee: { name: 'TechMarquee', files: [
    'components/organisms/TechMarquee/TechMarquee.vue',
    'components/organisms/TechMarquee/TechMarquee.scss',
    'components/atoms/MarqueeItem/MarqueeItem.vue',
    'components/atoms/MarqueeItem/MarqueeItem.scss',
  ] },
  converter: { name: 'ConverterDemo', files: [
    'components/organisms/ConverterDemo/ConverterDemo.vue',
    'components/organisms/ConverterDemo/ConverterDemo.scss',
    'components/molecules/WindowBar/WindowBar.vue',
    'components/molecules/WindowBar/WindowBar.scss',
    'components/molecules/StepNav/StepNav.vue',
    'components/molecules/StepNav/StepNav.scss',
    'components/atoms/CodeTab/CodeTab.vue',
    'components/atoms/CodeTab/CodeTab.scss',
    'components/atoms/IconPreview/IconPreview.vue',
    'components/atoms/IconPreview/IconPreview.scss',
    'content/snippets.ts',
    'composables/useTypedCode.ts',
  ] },
  svgforce: { name: 'SvgForceSection', files: [
    'components/organisms/SvgForceSection/SvgForceSection.vue',
    'components/organisms/SvgForceSection/SvgForceSection.scss',
    'components/atoms/CheckItem/CheckItem.vue',
    'components/atoms/CheckItem/CheckItem.scss',
    'components/molecules/ChipList/ChipList.vue',
    'components/molecules/ChipList/ChipList.scss',
    'components/atoms/TechChip/TechChip.vue',
    'components/atoms/TechChip/TechChip.scss',
  ] },
  work: { name: 'WorkSection', files: [
    'components/organisms/WorkSection/WorkSection.vue',
    'components/organisms/WorkSection/WorkSection.scss',
    'components/molecules/SectionHead/SectionHead.vue',
    'components/molecules/SectionHead/SectionHead.scss',
    'components/molecules/EarlierJob/EarlierJob.vue',
    'components/molecules/EarlierJob/EarlierJob.scss',
    'content/en.ts',
  ] },
  card: { name: 'ProjectCard', files: [
    'components/molecules/ProjectCard/ProjectCard.vue',
    'components/molecules/ProjectCard/ProjectCard.scss',
    'components/atoms/PeriodLabel/PeriodLabel.vue',
    'components/atoms/PeriodLabel/PeriodLabel.scss',
    'components/atoms/TechChip/TechChip.vue',
    'components/atoms/TechChip/TechChip.scss',
    'composables/useTilt.ts',
  ] },
  ticker: { name: 'LiveTicker', files: [
    'components/organisms/LiveTicker/LiveTicker.vue',
    'components/organisms/LiveTicker/LiveTicker.scss',
    'components/molecules/TickerRow/TickerRow.vue',
    'components/molecules/TickerRow/TickerRow.scss',
    'components/atoms/PriceChange/PriceChange.vue',
    'components/atoms/PriceChange/PriceChange.scss',
    'components/atoms/SparkLine/SparkLine.vue',
    'components/atoms/SparkLine/SparkLine.scss',
  ] },
  skills: { name: 'SkillsSection', files: [
    'components/organisms/SkillsSection/SkillsSection.vue',
    'components/organisms/SkillsSection/SkillsSection.scss',
    'components/molecules/SkillCard/SkillCard.vue',
    'components/molecules/SkillCard/SkillCard.scss',
    'components/atoms/CodeTag/CodeTag.vue',
    'components/atoms/CodeTag/CodeTag.scss',
    'components/atoms/TechChip/TechChip.vue',
    'components/atoms/TechChip/TechChip.scss',
  ] },
  contact: { name: 'ContactSection', files: [
    'components/organisms/ContactSection/ContactSection.vue',
    'components/organisms/ContactSection/ContactSection.scss',
    'components/molecules/ContactCard/ContactCard.vue',
    'components/molecules/ContactCard/ContactCard.scss',
    'components/atoms/MiniButton/MiniButton.vue',
    'components/atoms/MiniButton/MiniButton.scss',
    'components/atoms/AppIcon/AppIcon.vue',
    'content/contacts.ts',
    'content/cv.ts',
  ] },
  footer: { name: 'SiteFooter', files: [
    'components/organisms/SiteFooter/SiteFooter.vue',
    'components/organisms/SiteFooter/SiteFooter.scss',
    'components/molecules/FooterColumn/FooterColumn.vue',
    'components/molecules/FooterColumn/FooterColumn.scss',
    'components/molecules/SocialLink/SocialLink.vue',
    'components/molecules/SocialLink/SocialLink.scss',
    'components/atoms/AppIcon/AppIcon.vue',
    'content/contacts.ts',
  ] },
  inspect: { name: 'InspectPanel', files: [
    'components/organisms/InspectPanel/InspectPanel.vue',
    'components/organisms/InspectPanel/InspectPanel.scss',
    'components/molecules/WindowControls/WindowControls.vue',
    'components/molecules/WindowControls/WindowControls.scss',
    'components/atoms/WindowButton/WindowButton.vue',
    'components/atoms/WindowButton/WindowButton.scss',
    'components/molecules/FileTab/FileTab.vue',
    'components/molecules/FileTab/FileTab.scss',
    'components/molecules/CodeView/CodeView.vue',
    'components/molecules/CodeView/CodeView.scss',
    'components/atoms/BlockOutline/BlockOutline.vue',
    'components/atoms/BlockOutline/BlockOutline.scss',
    'inspect/registry.ts',
    'composables/useInspect.ts',
  ] },
};

// registry.ts can't glob itself without a cycle, so it is added by hand
const self = () => import('./registry.ts?raw').then((m) => m.default as string);

export async function loadSource(file: string): Promise<string> {
  if (file === 'inspect/registry.ts') return self();
  const load = sources[`../${file}`];
  if (!load) return `// ${file} is not in the Inspect registry`;
  return (await load()).replace(/\s+$/, '');
}
