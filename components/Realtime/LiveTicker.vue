<template>
  <div class="ticker" data-inspect="ticker">
    <div class="head">
      <span class="ws"><span class="dot" />{{ connected }}</span>
      <span>{{ rate }} msg/s</span>
    </div>
    <table>
      <thead>
        <tr><th v-for="h in head" :key="h">{{ h }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.pair + row.flashKey" :class="row.flash && `flash-${row.flash}`">
          <td>{{ row.pair }}</td>
          <td>{{ format(row.price) }}</td>
          <td :class="change(row) >= 0 ? 'up' : 'down'">{{ signed(change(row)) }}</td>
          <td><SparkLine :values="row.history" /></td>
        </tr>
      </tbody>
    </table>
    <div class="note">{{ note }}</div>
  </div>
</template>

<script setup lang="ts">
/**
 * A fake price stream. In production this would be a WebSocket; here a timer
 * pushes a random tick to one row every 180–680 ms. Re-keying the row on each
 * tick restarts its flash animation.
 */
defineProps<{ connected: string; head: string[]; note: string }>();

interface Row {
  pair: string;
  price: number;
  open: number;
  history: number[];
  flash: 'up' | 'down' | null;
  flashKey: number;
}

const SEED: [string, number][] = [
  ['BTC/USDT', 96420],
  ['ETH/USDT', 3412.5],
  ['SOL/USDT', 212.34],
  ['TON/USDT', 6.182],
  ['XRP/USDT', 1.4231],
];

const rows = ref<Row[]>(
  SEED.map(([pair, v]) => ({
    pair,
    price: v,
    open: v,
    history: Array.from({ length: 24 }, (_, i) => v * (1 + Math.sin(i / 3 + v) * 0.004)),
    flash: null,
    flashKey: 0,
  })),
);
const rate = ref(0);

const format = (v: number) =>
  v >= 1000
    ? v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : v.toFixed(v < 10 ? 4 : 2);
const change = (r: Row) => (r.price / r.open - 1) * 100;
const signed = (n: number) => `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;

const tick = () => {
  const row = rows.value[Math.floor(Math.random() * rows.value.length)];
  const next = row.price * (1 + (Math.random() - 0.49) * 0.003);
  row.flash = next >= row.price ? 'up' : 'down';
  row.flashKey++;
  row.price = next;
  row.history = [...row.history.slice(1), next];
};

onMounted(() => {
  if (prefersReducedMotion()) return;
  let count = 0;
  let timer: ReturnType<typeof setTimeout>;
  const loop = () => {
    if (!document.hidden) {
      tick();
      count++;
    }
    timer = setTimeout(loop, 180 + Math.random() * 500);
  };
  loop();
  const meter = setInterval(() => {
    rate.value = count;
    count = 0;
  }, 1000);
  onBeforeUnmount(() => {
    clearTimeout(timer);
    clearInterval(meter);
  });
});
</script>

<style scoped lang="scss">
.ticker {
  border: 1px solid var(--line);
  border-radius: var(--r);
  background: var(--surface);
  overflow: hidden;
}

.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 0.8rem 1rem;
  border-bottom: 1px solid var(--line);
  font: 500 0.78rem var(--font-mono);
  color: var(--muted);
}

.ws {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--up);
}

table {
  width: 100%;
  border-collapse: collapse;
  font: 400 0.88rem var(--font-mono);
  font-variant-numeric: tabular-nums;
}

td,
th {
  padding: 0.65rem 1rem;
  text-align: right;
  border-bottom: 1px solid color-mix(in oklab, var(--line) 60%, transparent);

  &:first-child {
    text-align: left;
    color: var(--fg);
  }
}

th {
  font-weight: 500;
  color: var(--faint);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

tr:last-child td {
  border-bottom: 0;
}

.up {
  color: var(--up);
}
.down {
  color: var(--down);
}

.flash-up {
  animation: flash-up 0.9s;
}
.flash-down {
  animation: flash-down 0.9s;
}

.note {
  font: 400 0.72rem var(--font-mono);
  color: var(--faint);
  padding: 0.6rem 1rem;
  border-top: 1px solid var(--line);
}

@keyframes flash-up {
  from {
    background: color-mix(in oklab, var(--up) 28%, transparent);
  }
}
@keyframes flash-down {
  from {
    background: color-mix(in oklab, var(--down) 28%, transparent);
  }
}

@media (max-width: 420px) {
  td,
  th {
    padding-inline: 0.6rem;
  }
}
</style>
