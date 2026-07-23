/**
 * Lenguaje de motion tipo studio (Cero / Awwwards):
 * lento, editorial, sin elastic, con máscaras y easing expo.
 */

export const motionEase = {
  out: "expo.out",
  inOut: "expo.inOut",
  soft: "power3.out",
} as const;

export const motionDur = {
  hero: 1.15,
  reveal: 1.05,
  word: 0.95,
  line: 0.9,
  micro: 0.45,
} as const;

export const motionLenis = {
  duration: 1.55,
  wheelMultiplier: 0.85,
  touchMultiplier: 1.05,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
} as const;

export const motionScroll = {
  headerStart: "top 82%",
  cardStart: "top 88%",
  parallaxStart: "top bottom",
  parallaxEnd: "bottom top",
  navOffset: -88,
} as const;
