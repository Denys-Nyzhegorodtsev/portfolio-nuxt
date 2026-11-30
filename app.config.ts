/**
 * The same portfolio is (or will be) built three times: in Nuxt, React and
 * Angular. Each build is its own project and deploy. The switcher in the nav
 * links between them, and Inspect mode in each build shows that build's code.
 *
 * `url: null` means the build doesn't exist yet; the switcher shows "soon".
 * Set the URLs at deploy time with NUXT_PUBLIC_* env vars, or edit them here.
 */
export default defineAppConfig({
  framework: {
    current: 'nuxt' as FrameworkId,
    list: [
      { id: 'nuxt', label: 'Nuxt', url: null },
      { id: 'react', label: 'React', url: null },
      { id: 'angular', label: 'Angular', url: null },
    ] as Framework[],
  },
});

export type FrameworkId = 'nuxt' | 'react' | 'angular';
export interface Framework {
  id: FrameworkId;
  label: string;
  /** Base URL of that build, e.g. https://react.denys.dev. null = not built yet */
  url: string | null;
}
