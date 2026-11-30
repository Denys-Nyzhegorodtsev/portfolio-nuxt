/**
 * The same portfolio is built three times: in Nuxt, Next and
 * Angular. Each build is its own project and deploy. The switcher in the nav
 * links between them, and Inspect mode in each build shows that build's code.
 *
 * The addresses live here; change them when a build moves to another domain.
 */
export default defineAppConfig({
  framework: {
    current: 'nuxt' as FrameworkId,
    list: [
      { id: 'nuxt', label: 'Nuxt', url: 'https://denys-nyzhehorodtsev-nuxt.netlify.app' },
      { id: 'next', label: 'Next', url: 'https://denys-nyzhehorodtsev.netlify.app' },
      { id: 'angular', label: 'Angular', url: 'https://denys-nyzhehorodtsev-angular.netlify.app' },
    ] as Framework[],
  },
});

export type FrameworkId = 'nuxt' | 'next' | 'angular';
export interface Framework {
  id: FrameworkId;
  label: string;
  /** Public address of that build, without a trailing slash */
  url: string;
}
