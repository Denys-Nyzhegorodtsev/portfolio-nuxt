# denys.dev — Nuxt build

Personal portfolio of Denys Nyzhehorodtsev, built from the `Vue/portfolio-nuxt`
starter and the design prototype. Nuxt 4, Vue 3, SCSS, static output.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public (/, /ua)
npm test           # checks the Inspect registry
```

## What's where

| Path | What |
| --- | --- |
| `content/en.ts`, `content/ua.ts` | All page copy, English and Ukrainian (`/` and `/ua`) |
| `components/<Section>/<Component>/` | One folder per component with `Component.vue` (template + script) and `Component.scss` (styles), grouped by section: Hero, SvgForce, Work, Realtime, Skills, Contact |
| `components/Inspect/InspectPanel/` | Inspect mode (key **I**): outlines a block and shows its source |
| `inspect/registry.ts` | Which source files each `data-inspect` block shows, loaded with `?raw` |
| `components/FrameworkSwitcher/` + `app.config.ts` | Nuxt / React / Angular switcher |
| `assets/scss/tokens.scss` | Colours and type, dark by default, `html.light` for light |
| `public/docs/` | CVs linked from the hero |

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
