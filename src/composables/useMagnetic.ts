import gsap from "gsap";
import { motionDur, motionEase, motionMagnetic } from "@/composables/motion";

type MagneticStrength = keyof typeof motionMagnetic;

/**
 * Magnetic CTA: atrae el botón hacia el cursor (solo pointer fino).
 */
export const bindMagneticButtons = (
  scope: gsap.Context,
  root: HTMLElement,
  selector: string,
  strength: MagneticStrength = "medium"
) => {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const factor = motionMagnetic[strength];

  root.querySelectorAll<HTMLElement>(selector).forEach((btn) => {
    const onMove = (event: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * factor,
        y: y * factor * 1.05,
        duration: motionDur.magnetic,
        ease: motionEase.soft,
        overwrite: "auto",
      });
    };

    const onLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: motionEase.out,
        overwrite: "auto",
      });
    };

    btn.addEventListener("mousemove", onMove);
    btn.addEventListener("mouseleave", onLeave);
    scope.add(() => {
      btn.removeEventListener("mousemove", onMove);
      btn.removeEventListener("mouseleave", onLeave);
    });
  });
};
