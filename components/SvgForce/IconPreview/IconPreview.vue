<template>
  <svg
    class="icon"
    viewBox="0 0 100 100"
    role="img"
    :aria-label="label"
    :style="{ width: `${size}px`, height: `${size}px`, opacity: opacity ?? 1 }"
  >
    <defs>
      <radialGradient v-if="paint.type === 'radial'" :id="id" cx="50%" cy="45%" r="60%">
        <stop offset="0" :stop-color="paint.from"><animate v-if="animate" v-bind="cycle(paint.from, paint.to)" /></stop>
        <stop offset="1" :stop-color="paint.to"><animate v-if="animate" v-bind="cycle(paint.to, paint.from)" /></stop>
      </radialGradient>
      <linearGradient v-else-if="paint.type === 'linear'" :id="id" x1="0" y1="0" :x2="paint.x2" :y2="paint.y2">
        <stop offset="0" :stop-color="paint.from"><animate v-if="animate" v-bind="cycle(paint.from, paint.to)" /></stop>
        <stop offset="1" :stop-color="paint.to"><animate v-if="animate" v-bind="cycle(paint.to, paint.from)" /></stop>
      </linearGradient>
    </defs>
    <path
      d="M50,88 C20,66 6,48 6,31 C6,18 16,8 29,8 C38,8 45,13 50,20 C55,13 62,8 71,8 C84,8 94,18 94,31 C94,48 80,66 50,88 Z"
      :fill="paint.type === 'solid' ? paint.from : `url(#${id})`"
    />
  </svg>
</template>

<script setup lang="ts">
/**
 * Renders the demo heart the way an SVGForce <Icon> would with these props,
 * so the preview changes as the code in ConverterDemo changes.
 */
import type { IconProps } from '../ConverterDemo/snippets';

const props = defineProps<IconProps & { label: string }>();

const id = `heart-${useId()}`;

// the colours of the source SVG, used by variant="original"
const ORIGINAL = { from: '#FF5F6D', to: '#FFC371' };

const paint = computed(() => {
  if (props.variant === 'solid') return { type: 'solid', from: props.color ?? '#000', to: '', x2: 0, y2: 0 } as const;
  if (props.variant === 'original') return { type: 'linear', ...ORIGINAL, x2: 1, y2: 1 } as const;
  const from = props.colorFirst ?? ORIGINAL.from;
  const to = props.colorSecond ?? ORIGINAL.to;
  if (props.gradientType === 'radial') return { type: 'radial', from, to, x2: 0, y2: 0 } as const;
  const vertical = props.gradientDirection === 'vertical';
  return { type: 'linear', from, to, x2: vertical ? 0 : 1, y2: vertical ? 1 : 0 } as const;
});

/** SMIL animation that swaps a stop between two colours */
const cycle = (a: string, b: string) => ({
  attributeName: 'stop-color',
  values: `${a};${b};${a}`,
  dur: `${props.animationDuration ?? 3}s`,
  repeatCount: 'indefinite',
});
</script>

<style scoped lang="scss" src="./IconPreview.scss"></style>
