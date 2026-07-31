<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import { prefersReducedMotion } from "@/composables/useGsap";

/**
 * Nebula del hero — presupuesto de runtime:
 * - menos partículas / DPR en móvil
 * - links con grid espacial (no O(n²) completo)
 * - ~30fps idle, ~45fps con pointer
 * - pausa offscreen / pestaña oculta / reduced-motion
 */
const canvasRef = ref<HTMLCanvasElement | null>(null);
const { isDark } = useTheme();

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  brand: boolean;
};

type Orb = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  speed: number;
  amp: number;
  phase: number;
  color: "accent" | "brand" | "deep";
};

type Palette = {
  bg: string;
  accent: string;
  brand: string;
  deep: string;
  spark: string;
  link: string;
};

let raf = 0;
let ctx: CanvasRenderingContext2D | null = null;
let width = 0;
let height = 0;
let dpr = 1;
let particles: Particle[] = [];
let orbs: Orb[] = [];
let pointer = { x: 0.5, y: 0.45, active: false };
let time = 0;
let lastTs = 0;
let lastDraw = 0;
let running = false;
let visible = true;
let pageVisible = true;
let reduce = false;
let mobile = false;
let colors: Palette = {
  bg: "#12021f",
  accent: "4, 152, 244",
  brand: "71, 51, 204",
  deep: "0, 40, 100",
  spark: "232, 230, 239",
  link: "4, 152, 244",
};

let resizeObserver: ResizeObserver | undefined;
let intersectionObserver: IntersectionObserver | undefined;
let mediaQuery: MediaQueryList | undefined;
let resizeRaf = 0;

const onPointerMove = (event: PointerEvent) => {
  if (!canvasRef.value) return;
  const rect = canvasRef.value.getBoundingClientRect();
  pointer.x = (event.clientX - rect.left) / Math.max(rect.width, 1);
  pointer.y = (event.clientY - rect.top) / Math.max(rect.height, 1);
  pointer.active = true;
};

const onPointerLeave = () => {
  pointer.active = false;
};

const onVisibility = () => {
  pageVisible = document.visibilityState === "visible";
  if (pageVisible && visible && !reduce) start();
  else if (!pageVisible) stop();
};

const refreshPalette = () => {
  if (isDark.value) {
    colors = {
      bg: "#12021f",
      accent: "4, 152, 244",
      brand: "71, 51, 204",
      deep: "0, 40, 100",
      spark: "232, 230, 239",
      link: "4, 152, 244",
    };
    return;
  }
  colors = {
    bg: "#efeaf8",
    accent: "3, 120, 199",
    brand: "71, 51, 204",
    deep: "91, 125, 207",
    spark: "25, 2, 45",
    link: "3, 120, 199",
  };
};

const seed = () => {
  if (!width || !height) return;
  mobile = width < 768;
  const areaDiv = mobile ? 28000 : 22000;
  const max = mobile ? 34 : 58;
  const min = mobile ? 20 : 32;
  const count = Math.min(max, Math.max(min, Math.floor((width * height) / areaDiv)));

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: 0.7 + Math.random() * (mobile ? 1.6 : 2.1),
    phase: Math.random() * Math.PI * 2,
    brand: Math.random() > 0.55,
  }));

  const s = Math.min(width, height);
  orbs = [
    {
      x: width * 0.28,
      y: height * 0.32,
      baseX: width * 0.28,
      baseY: height * 0.32,
      radius: s * (mobile ? 0.32 : 0.38),
      speed: 0.22,
      amp: mobile ? 28 : 48,
      phase: 0.2,
      color: "accent",
    },
    {
      x: width * 0.72,
      y: height * 0.62,
      baseX: width * 0.72,
      baseY: height * 0.62,
      radius: s * (mobile ? 0.34 : 0.42),
      speed: 0.17,
      amp: mobile ? 32 : 56,
      phase: 1.4,
      color: "brand",
    },
    {
      x: width * 0.55,
      y: height * 0.2,
      baseX: width * 0.55,
      baseY: height * 0.2,
      radius: s * (mobile ? 0.22 : 0.28),
      speed: 0.28,
      amp: mobile ? 22 : 36,
      phase: 2.6,
      color: "deep",
    },
  ];

  if (!mobile) {
    orbs.push({
      x: width * 0.18,
      y: height * 0.75,
      baseX: width * 0.18,
      baseY: height * 0.75,
      radius: s * 0.3,
      speed: 0.2,
      amp: 40,
      phase: 3.8,
      color: "accent",
    });
  }
};

const resize = () => {
  const canvas = canvasRef.value;
  if (!canvas || !canvas.parentElement) return;

  const rect = canvas.parentElement.getBoundingClientRect();
  width = Math.max(1, Math.floor(rect.width));
  height = Math.max(1, Math.floor(rect.height));
  mobile = width < 768;
  dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  refreshPalette();
  seed();
  if (reduce) paintStatic();
};

const scheduleResize = () => {
  if (resizeRaf) cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = 0;
    resize();
  });
};

const orbRgb = (key: Orb["color"]) => {
  if (key === "brand") return colors.brand;
  if (key === "deep") return colors.deep;
  return colors.accent;
};

const paintStatic = () => {
  if (!ctx) return;
  refreshPalette();
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, width, height);

  orbs.forEach((orb) => {
    const rgb = orbRgb(orb.color);
    const g = ctx!.createRadialGradient(
      orb.baseX,
      orb.baseY,
      0,
      orb.baseX,
      orb.baseY,
      orb.radius
    );
    g.addColorStop(0, `rgba(${rgb}, 0.42)`);
    g.addColorStop(0.45, `rgba(${rgb}, 0.14)`);
    g.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx!.fillStyle = g;
    ctx!.beginPath();
    ctx!.arc(orb.baseX, orb.baseY, orb.radius, 0, Math.PI * 2);
    ctx!.fill();
  });
};

/** Links solo entre vecinos de celdas adyacentes. */
const drawLinks = (linkDist: number) => {
  if (!ctx || particles.length < 2) return;

  const cell = linkDist;
  const buckets = new Map<number, number[]>();
  const cols = Math.max(1, Math.ceil(width / cell));

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const cx = Math.floor(p.x / cell);
    const cy = Math.floor(p.y / cell);
    const key = cy * cols + cx;
    const bucket = buckets.get(key);
    if (bucket) bucket.push(i);
    else buckets.set(key, [i]);
  }

  const linkAlpha = isDark.value ? 0.26 : 0.14;
  ctx.lineWidth = 1;

  buckets.forEach((indices, key) => {
    const cx = key % cols;
    const cy = Math.floor(key / cols);

    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const neighbor = buckets.get((cy + oy) * cols + (cx + ox));
        if (!neighbor) continue;

        for (let a = 0; a < indices.length; a++) {
          const i = indices[a];
          const pa = particles[i];
          for (let b = 0; b < neighbor.length; b++) {
            const j = neighbor[b];
            if (j <= i) continue;
            const pb = particles[j];
            const dx = pa.x - pb.x;
            const dy = pa.y - pb.y;
            const distSq = dx * dx + dy * dy;
            if (distSq >= linkDist * linkDist) continue;
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDist) * linkAlpha;
            ctx!.beginPath();
            ctx!.strokeStyle = `rgba(${colors.link}, ${alpha})`;
            ctx!.moveTo(pa.x, pa.y);
            ctx!.lineTo(pb.x, pb.y);
            ctx!.stroke();
          }
        }
      }
    }
  });
};

const frame = (ts: number) => {
  if (!running || !ctx || !visible || !pageVisible) return;

  const fpsGap = pointer.active ? 22 : 33; // ~45fps / ~30fps
  if (lastDraw && ts - lastDraw < fpsGap) {
    raf = requestAnimationFrame(frame);
    return;
  }
  lastDraw = ts;

  const dt = lastTs ? Math.min(40, ts - lastTs) : 16;
  lastTs = ts;
  time += dt * 0.001;

  const px = pointer.x * width;
  const py = pointer.y * height;
  const dark = isDark.value;

  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, width, height);

  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.42,
    Math.min(width, height) * 0.15,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.75
  );
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, dark ? "rgba(0,0,0,0.35)" : "rgba(25,2,45,0.08)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  ctx.globalCompositeOperation = dark ? "screen" : "multiply";
  for (let i = 0; i < orbs.length; i++) {
    const orb = orbs[i];
    const pullX = pointer.active ? (px - orb.x) * 0.012 : 0;
    const pullY = pointer.active ? (py - orb.y) * 0.012 : 0;
    orb.x =
      orb.baseX +
      Math.cos(time * orb.speed + orb.phase) * orb.amp +
      Math.sin(time * 0.35 + i) * 18 +
      pullX * 22;
    orb.y =
      orb.baseY +
      Math.sin(time * orb.speed * 1.15 + orb.phase) * orb.amp * 0.85 +
      Math.cos(time * 0.28 + i) * 14 +
      pullY * 22;

    const pulse = 1 + Math.sin(time * 1.2 + orb.phase) * 0.08;
    const radius = orb.radius * pulse;
    const rgb = orbRgb(orb.color);
    const alpha = dark ? 0.5 : 0.28;
    const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, radius);
    g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
    g.addColorStop(0.35, `rgba(${rgb}, ${alpha * 0.45})`);
    g.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";

  if (!mobile) {
    const ringT = (time * 0.35) % 1;
    const ringR = ringT * Math.min(width, height) * 0.55;
    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.42, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${colors.accent}, ${0.22 * (1 - ringT)})`;
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }

  const linkDist = Math.min(mobile ? 100 : 130, width * 0.11);
  const attract = pointer.active ? 0.045 : 0.01;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.vx += (px - p.x) * attract * 0.02;
    p.vy += (py - p.y) * attract * 0.02;
    p.vx += Math.cos(time + p.phase) * 0.01;
    p.vy += Math.sin(time * 0.9 + p.phase) * 0.01;
    p.vx *= 0.985;
    p.vy *= 0.985;
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < -20) p.x = width + 20;
    else if (p.x > width + 20) p.x = -20;
    if (p.y < -20) p.y = height + 20;
    else if (p.y > height + 20) p.y = -20;
  }

  drawLinks(linkDist);

  const sparkA = dark ? 0.55 : 0.35;
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const glow = 0.45 + Math.sin(time * 2 + p.phase) * 0.25;
    const rgb = p.brand ? colors.brand : colors.accent;
    ctx.beginPath();
    ctx.fillStyle = `rgba(${rgb}, ${glow})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    if (!mobile) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(${colors.spark}, ${sparkA})`;
      ctx.arc(p.x, p.y, Math.max(0.55, p.r * 0.35), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (pointer.active && !mobile) {
    const bloom = ctx.createRadialGradient(px, py, 0, px, py, 140);
    bloom.addColorStop(0, `rgba(${colors.accent}, ${dark ? 0.2 : 0.1})`);
    bloom.addColorStop(1, `rgba(${colors.accent}, 0)`);
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(px, py, 140, 0, Math.PI * 2);
    ctx.fill();
  }

  raf = requestAnimationFrame(frame);
};

const start = () => {
  if (running || reduce || !visible || !pageVisible) return;
  running = true;
  lastTs = 0;
  lastDraw = 0;
  raf = requestAnimationFrame(frame);
};

const stop = () => {
  running = false;
  lastTs = 0;
  lastDraw = 0;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
};

const applyMotionPreference = () => {
  reduce = prefersReducedMotion();
  resize();
  if (reduce) {
    stop();
    paintStatic();
    return;
  }
  if (visible && pageVisible) start();
};

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;

  pageVisible = document.visibilityState === "visible";
  applyMotionPreference();

  mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", applyMotionPreference);

  resizeObserver = new ResizeObserver(scheduleResize);
  if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

  intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (reduce) return;
      if (visible && pageVisible) start();
      else stop();
    },
    { threshold: 0.08 }
  );
  intersectionObserver.observe(canvas);

  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onPointerLeave);
});

watch(isDark, () => {
  refreshPalette();
  if (reduce) paintStatic();
});

onBeforeUnmount(() => {
  stop();
  if (resizeRaf) cancelAnimationFrame(resizeRaf);
  resizeObserver?.disconnect();
  intersectionObserver?.disconnect();
  mediaQuery?.removeEventListener("change", applyMotionPreference);
  document.removeEventListener("visibilitychange", onVisibility);
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerleave", onPointerLeave);
});
</script>

<template>
  <canvas
    ref="canvasRef"
    class="hero-nebula"
    aria-hidden="true"
  ></canvas>
</template>
