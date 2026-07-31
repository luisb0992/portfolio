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
  hero: 1.2,
  reveal: 0.95,
  word: 0.9,
  line: 0.85,
  micro: 0.35,
  magnetic: 0.45,
  filter: 0.55,
  case: 0.85,
} as const;

/** Lenis inercial pero estable (menos lag vs scrub). */
export const motionLenis = {
  duration: 1.55,
  wheelMultiplier: 0.85,
  touchMultiplier: 1.0,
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
