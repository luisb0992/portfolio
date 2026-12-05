<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

/**
 * Decodifica una sola vez, de izquierda a derecha.
 * Cada letra reserva el ancho del glifo final: la línea no salta.
 */
const props = withDefaults(
  defineProps<{
    text: string;
    delay?: number;
  }>(),
  { delay: 0 }
);

/** Glifos de ancho parecido, para que el cambio no desborde el hueco. */
const UPPER = "ABCDEFGHKNOPQRSTUVXYZ";
const LOWER = "abcdefghknopqrstuvxyz";
const TICK = 70;

const shown = ref<string[]>([]);
let raf = 0;

const isLetter = (ch: string) => /\p{L}/u.test(ch);

const poolFor = (ch: string) =>
  ch.toUpperCase() === ch && ch.toLowerCase() !== ch ? UPPER : LOWER;

type Cell = { final: string; current: string; space: boolean };

const cells = computed<Cell[]>(() => {
  const final = [...props.text];
  const current = shown.value.length === final.length ? shown.value : final;
  return final.map((ch, index) => ({
    final: ch,
    current: current[index] ?? ch,
    space: ch === " ",
  }));
});

const stop = () => {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
};

const settle = () => {
  shown.value = [...props.text];
};

const play = () => {
  stop();
  settle();

  const reduce =
    document.documentElement.classList.contains("motion-reduce") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const finalChars = [...props.text];
  const startAt = performance.now() + props.delay;
  const settleAt = (index: number) => Math.min(index, 22) * 48 + 180;
  let lastTick = 0;
  let frameChars = [...finalChars];

  const frame = (now: number) => {
    if (now < startAt) {
      raf = requestAnimationFrame(frame);
      return;
    }

    const elapsed = now - startAt;
    const tick = now - lastTick >= TICK;
    if (tick) lastTick = now;

    let pending = false;
    frameChars = finalChars.map((ch, index) => {
      if (!isLetter(ch) || elapsed >= settleAt(index)) return ch;
      pending = true;
      if (!tick) return frameChars[index] ?? ch;
      const pool = poolFor(ch);
      return pool[(Math.random() * pool.length) | 0];
    });
    shown.value = frameChars;

    if (pending) raf = requestAnimationFrame(frame);
    else settle();
  };

  raf = requestAnimationFrame(frame);
};

onMounted(play);
watch(() => props.text, play);
onBeforeUnmount(stop);
</script>

<template>
  <span class="scramble" :aria-label="text">
    <template v-for="(cell, index) in cells" :key="index">
      <span v-if="cell.space" class="scramble__space" aria-hidden="true">&nbsp;</span>
      <span v-else class="scramble__ch" aria-hidden="true">
        <span class="scramble__ghost">{{ cell.final }}</span>
        <span class="scramble__live">{{ cell.current }}</span>
      </span>
    </template>
  </span>
</template>
