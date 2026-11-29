/** What the converter demo shows: one input SVG and the components SVGForce generates from it. */
import type { Lang } from '~/utils/highlight';

export interface Snippet {
  id: string;
  file: string;
  lang: Lang;
  code: string;
}

export const snippets: Snippet[] = [
  {
    id: 'svg',
    file: 'icon.svg',
    lang: 'markup',
    code: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFB454"/>
      <stop offset="1" stop-color="#9A86FF"/>
    </linearGradient>
  </defs>
  <path d="M50 10 88 32v36L50 90 12 68V32z" fill="url(#g1)"/>
  <path d="M50 30v40M33 40l17 10 17-10" stroke="#0B0D14"
        stroke-width="5" stroke-linecap="round"/>
</svg>`,
  },
  {
    id: 'react',
    file: 'Icon.tsx',
    lang: 'tsx',
    code: `import { useId, type SVGProps } from 'react'

type Props = SVGProps<SVGSVGElement> & { size?: number }

export const Icon = ({ size = 24, ...props }: Props) => {
  const id = useId() // unique gradient id per instance
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" {...props}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB454" />
          <stop offset="1" stopColor="#9A86FF" />
        </linearGradient>
      </defs>
      <path d="M50 10 88 32v36L50 90 12 68V32z" fill={\`url(#\${id})\`} />
      <path d="M50 30v40M33 40l17 10 17-10" stroke="#0B0D14"
        strokeWidth={5} strokeLinecap="round" />
    </svg>
  )
}`,
  },
  {
    id: 'rn',
    file: 'Icon.native.tsx',
    lang: 'tsx',
    code: `import Svg, { Defs, LinearGradient, Stop, Path } from 'react-native-svg'

type Props = { size?: number }

export const Icon = ({ size = 24 }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 100 100">
    <Defs>
      <LinearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0" stopColor="#FFB454" />
        <Stop offset="1" stopColor="#9A86FF" />
      </LinearGradient>
    </Defs>
    <Path d="M50 10 88 32v36L50 90 12 68V32z" fill="url(#g1)" />
    <Path d="M50 30v40M33 40l17 10 17-10" stroke="#0B0D14"
      strokeWidth={5} strokeLinecap="round" />
  </Svg>
)`,
  },
  {
    id: 'ng',
    file: 'icon.component.ts',
    lang: 'typescript',
    code: `import { Component, Input } from '@angular/core'

@Component({
  selector: 'app-icon',
  standalone: true,
  template: \`
    <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 100 100">
      <defs>
        <linearGradient [attr.id]="gid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFB454" />
          <stop offset="1" stop-color="#9A86FF" />
        </linearGradient>
      </defs>
      <path d="M50 10 88 32v36L50 90 12 68V32z" [attr.fill]="'url(#' + gid + ')'" />
      <path d="M50 30v40M33 40l17 10 17-10" stroke="#0B0D14"
        stroke-width="5" stroke-linecap="round" />
    </svg>
  \`,
})
export class IconComponent {
  @Input() size = 24
  readonly gid = \`g-\${crypto.randomUUID()}\`
}`,
  },
];

/** Order of the automatic tab rotation */
export const autoplayOrder = ['react', 'rn', 'ng', 'svg'];
