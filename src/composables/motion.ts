/**
 * Lenguaje de motion editorial (portfolio / Experience mode).
 * Expo ease, máscaras, scroll scrub cinematográfico — sin elastic.
 */

export const motionEase = {
  out: "expo.out",
  inOut: "expo.inOut",
  soft: "power3.out",
  /** Feedback inmediato (hover / magnetic return) */
  snap: "power2.out",
} as const;

export const motionDur = {
  hero: 0.85,
  reveal: 0.75,
  word: 0.7,
  line: 0.55,
  micro: 0.3,
  magnetic: 0.35,
  filter: 0.45,
  case: 0.65,
} as const;

/** Lenis más ágil: menos sensación de “atrasado”. */
export const motionLenis = {
  duration: 1.15,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.05,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
} as const;

export const motionScroll = {
  headerStart: "top 84%",
  cardStart: "top 90%",
  parallaxStart: "top bottom",
  parallaxEnd: "bottom top",
  navOffset: -88,
  /** Scrub storytelling — rangos cortos, scrub bajo */
  storyStart: "top 92%",
  storyEnd: "top 58%",
  storyScrub: 0.55,
  storyScrubMobile: 0.35,
} as const;

/** Intensidad magnetic desktop (fracción del offset al cursor). */
export const motionMagnetic = {
  strong: 0.22,
  medium: 0.16,
  soft: 0.12,
} as const;

export type StaggerMode = "rise" | "clip" | "rail";

export const motionStagger = {
  rise: { y: 56, stagger: 0.09, duration: 0.95 },
  clip: { y: 36, stagger: 0.12, duration: 1.05 },
  rail: { y: 40, stagger: 0.14, duration: 0.9 },
} as const;
