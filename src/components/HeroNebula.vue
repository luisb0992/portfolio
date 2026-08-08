<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";
import { prefersReducedMotion } from "@/composables/useGsap";

/**
 * Aurora del hero en compositor (CSS transform).
 * Sin canvas/partículas: fluido en móvil y desktop.
 */
const root = ref<HTMLElement | null>(null);
let raf = 0;
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;
let active = false;

const onPointerMove = (event: PointerEvent) => {
  if (!root.value || prefersReducedMotion()) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const rect = root.value.getBoundingClientRect();
  targetX = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
  targetY = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
  active = true;
  if (!raf) raf = requestAnimationFrame(tick);
};

const onPointerLeave = () => {
  targetX = 0;
  targetY = 0;
};

const tick = () => {
  currentX += (targetX - currentX) * 0.08;
  currentY += (targetY - currentY) * 0.08;

  if (root.value) {
    root.value.style.setProperty("--hx", currentX.toFixed(3));
    root.value.style.setProperty("--hy", currentY.toFixed(3));
  }

  const settled =
    Math.abs(targetX - currentX) < 0.002 && Math.abs(targetY - currentY) < 0.002;

  if (!settled || active) {
    if (settled) active = false;
    raf = requestAnimationFrame(tick);
    return;
  }

  raf = 0;
};

onMounted(() => {
  if (prefersReducedMotion()) return;
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onPointerLeave);
});

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf);
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerleave", onPointerLeave);
});
</script>

<template>
  <div ref="root" class="hero-nebula" aria-hidden="true">
    <span class="hero-nebula__orb hero-nebula__orb--a"></span>
    <span class="hero-nebula__orb hero-nebula__orb--b"></span>
    <span class="hero-nebula__orb hero-nebula__orb--c"></span>
    <span class="hero-nebula__beam"></span>
    <span class="hero-nebula__spark hero-nebula__spark--1"></span>
    <span class="hero-nebula__spark hero-nebula__spark--2"></span>
    <span class="hero-nebula__spark hero-nebula__spark--3"></span>
  </div>
</template>
