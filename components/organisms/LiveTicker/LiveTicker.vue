<template>
  <div class="ticker" data-inspect="ticker">
    <div class="head">
      <span class="ws"><ColorDot color="var(--up)" pulse="var(--up)" />{{ connected }}</span>
      <span>{{ rate }} msg/s</span>
    </div>
    <table>
      <thead>
        <tr><th v-for="h in head" :key="h">{{ h }}</th></tr>
      </thead>
      <tbody>
        <TickerRow
          v-for="row in rows"
          :key="row.pair + row.flashKey"
          :pair="row.pair"
          :price="row.price"
          :open="row.open"
          :history="row.history"
          :flash="row.flash"
        />
      </tbody>
    </table>
    <div class="note">{{ note }}</div>
  </div>
</template>

<script setup lang="ts">
/**
 * A fake price stream. In production this would be a WebSocket; here a timer
 * pushes a tick to one row every 1.6–3 s (never the same row twice in a row),
 * calm enough to read. Re-keying the row on each tick restarts its flash.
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

let last = -1;

const tick = () => {
  let i = Math.floor(Math.random() * (rows.value.length - 1));
  if (i >= last) i++; // skip the row that just changed
  last = i;
  const row = rows.value[i];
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
    timer = setTimeout(loop, 1600 + Math.random() * 1400);
  };
  loop();
  // average over 5 s, since a tick or none per second reads as 0/1 noise
  const meter = setInterval(() => {
    rate.value = Math.round((count / 5) * 10) / 10;
    count = 0;
  }, 5000);
  onBeforeUnmount(() => {
    clearTimeout(timer);
    clearInterval(meter);
  });
});
</script>

<style scoped lang="scss" src="./LiveTicker.scss"></style>
