<template>
  <div class="fw" role="group" :aria-label="label" data-inspect="framework">
    <template v-for="f in list" :key="f.id">
      <!-- this build -->
      <span v-if="f.id === current.id" class="opt active" aria-current="page" :title="`${hereLabel}: ${f.label}`">
        <i :class="f.id" />{{ f.label }}
      </span>
      <!-- another build that is already deployed: keep the language and the section -->
      <a v-else-if="f.url" class="opt" :href="linkTo(f.url)" :title="f.label">
        <i :class="f.id" />{{ f.label }}
      </a>
      <!-- not built yet -->
      <span v-else class="opt soon" aria-disabled="true" :title="`${f.label}: ${soonLabel}`">
        <i :class="f.id" />{{ f.label }}<sup>{{ soonLabel }}</sup>
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
defineProps<{ label: string; soonLabel: string; hereLabel: string }>();

const { list, current } = useFramework();
const route = useRoute();

const linkTo = (base: string) => base.replace(/\/$/, '') + route.fullPath;
</script>

<style scoped lang="scss">
.fw {
  display: inline-flex;
  padding: 3px;
  gap: 2px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: var(--surface);
  font: 500 0.78rem var(--font-mono);
}

.opt {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 30px;
  padding: 0 0.6rem;
  border-radius: 8px;
  color: var(--muted);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s, background 0.2s;

  i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex: none;
  }

  // framework colours
  .nuxt { background: #00dc82; }
  .react { background: #61dafb; }
  .angular { background: #dd0031; }
}

a.opt:hover {
  color: var(--fg);
  background: var(--surface-2);
}

.active {
  color: var(--fg);
  background: var(--bg-2);
  box-shadow: inset 0 0 0 1px var(--line);
}

.soon {
  cursor: not-allowed;
  opacity: 0.6;

  sup {
    font-size: 0.6rem;
    color: var(--accent);
    margin-left: -0.1rem;
    vertical-align: 0.5em;
  }
}
</style>
