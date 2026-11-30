# denys.dev — Nuxt build

Personal portfolio of Denys Nyzhehorodtsev, built from the `Vue/portfolio-nuxt`
starter and the design prototype. Nuxt 4, Vue 3, SCSS, static output.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public (/, /ua)
npm test           # checks the Inspect registry and the atomic layers
```

## What's where

| Path | What |
| --- | --- |
| `content/en.ts`, `content/ua.ts` | All page copy, English and Ukrainian (`/` and `/ua`) |
| `components/atoms/` | Smallest parts, driven by props: `ColorDot` (colour, size), `AppIcon` (name), `SoonBadge`, `TechChip`, `MiniButton`, `IconButton`… |
| `components/molecules/` | Small groups of atoms: `FrameworkOption`, `StatCard`, `SkillCard`, `ContactCard`, `SocialLink`… |
| `components/organisms/` | Page sections and big blocks: `SiteNav`, `HeroSection`, `ConverterDemo`, `SiteFooter`… |
| `components/organisms/InspectPanel/` | Inspect mode (key **I**): outlines a block and shows its source |
| `inspect/registry.ts` | Which source files each `data-inspect` block shows, loaded with `?raw` |
| `components/organisms/FrameworkSwitcher/` + `app.config.ts` | Nuxt / React / Angular switcher, its colours and links |
| `utils/icons.ts` | Every line icon, drawn by `<AppIcon name="…" />` |
| `assets/scss/tokens.scss` | Colours and type, dark by default, `html.light` for light |
| `public/og/` | Link preview cards (EN, UA); regenerate with `bash scripts/og/render.sh` |
| `public/docs/` | CVs linked from the hero |

## Atomic design

Every component has its own folder, `components/<level>/<Name>/`, with `<Name>.vue`
(template + script) and `<Name>.scss` (styles, when it has any). A component is
used by file name only: `<ColorDot color="#00dc82" />`. It may use components of
its own level or below, never above; `tests/atomic-layers.test.ts` checks that.
Colours, labels, links and states come in as props; only the outer layout
(margins, position, grid cell) belongs to the parent.

## Three builds, one design

The same site will exist in Nuxt, React and Angular, each as its own project.
The switcher in the nav links between them and keeps the path, language and
section. Inspect mode in each build shows that build's own code.

To keep them interchangeable, every build follows the same contract:

1. The same `data-inspect` keys on the same blocks: `nav`, `framework`, `hero`,
   `typing`, `button`, `stats`, `marquee`, `svgforce`, `converter`, `work`,
   `card`, `ticker`, `skills`, `contact`, `footer`.
2. The same routes: `/` English, `/ua` Ukrainian, section anchors
   `#svgforce`, `#work`, `#skills`, `#contact`.
3. The same copy: `content/en.ts` and `content/ua.ts` can be copied as is.

When a React or Angular build is deployed, set its address and redeploy:

```bash
NUXT_PUBLIC_FRAMEWORK_URLS_REACT=https://react.example.dev \
NUXT_PUBLIC_FRAMEWORK_URLS_ANGULAR=https://angular.example.dev \
npm run generate
```

Until then the switcher shows those options as "soon".
