import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

export type EasingName = "easeOutCubic" | "easeOutQuart" | "easeOutExpo";

export type MotionPreset = {
  fromOpacity: number;
  toOpacity: number;
  fromTranslateX: number;
  toTranslateX: number;
  fromTranslateY: number;
  toTranslateY: number;
  fromScale: number;
  toScale: number;
  durationMs: number;
  easing: EasingName;
};

export type MotionVariant = "rise" | "slideLeft" | "slideRight" | "pop";

export const MOTION_PRESETS: Record<MotionVariant, MotionPreset> = {
  rise: {
    fromOpacity: 0,
    toOpacity: 1,
    fromTranslateX: 0,
    toTranslateX: 0,
    fromTranslateY: 22,
    toTranslateY: 0,
    fromScale: 1,
    toScale: 1,
    durationMs: 550,
    easing: "easeOutCubic",
  },
  slideLeft: {
    fromOpacity: 0,
    toOpacity: 1,
    fromTranslateX: -24,
    toTranslateX: 0,
    fromTranslateY: 0,
    toTranslateY: 0,
    fromScale: 1,
    toScale: 1,
    durationMs: 550,
    easing: "easeOutQuart",
  },
  slideRight: {
    fromOpacity: 0,
    toOpacity: 1,
    fromTranslateX: 24,
    toTranslateX: 0,
    fromTranslateY: 0,
    toTranslateY: 0,
    fromScale: 1,
    toScale: 1,
    durationMs: 550,
    easing: "easeOutQuart",
  },
  pop: {
    fromOpacity: 0,
    toOpacity: 1,
    fromTranslateX: 0,
    toTranslateX: 0,
    fromTranslateY: 14,
    toTranslateY: 0,
    fromScale: 0.96,
    toScale: 1,
    durationMs: 420,
    easing: "easeOutExpo",
  },
};

const EASINGS: Record<EasingName, (t: number) => number> = {
  easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
  easeOutQuart: (t) => 1 - Math.pow(1 - t, 4),
  easeOutExpo: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
};

function lerp(start: number, end: number, progress: number): number {
  return start + (end - start) * progress;
}

export function computeAnimatedStyle(
  preset: MotionPreset,
  progress: number,
  reducedMotion: boolean,
): CSSProperties {
  if (reducedMotion || progress >= 1) {
    return {
      opacity: preset.toOpacity,
      transform: `translate3d(${preset.toTranslateX}px, ${preset.toTranslateY}px, 0) scale(${preset.toScale})`,
    };
  }

  const eased = EASINGS[preset.easing](Math.max(0, Math.min(1, progress)));
  const opacity = lerp(preset.fromOpacity, preset.toOpacity, eased);
  const x = lerp(preset.fromTranslateX, preset.toTranslateX, eased);
  const y = lerp(preset.fromTranslateY, preset.toTranslateY, eased);
  const scale = lerp(preset.fromScale, preset.toScale, eased);

  return {
    opacity: Number(opacity.toFixed(4)),
    transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
  };
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

type UseTsTweenOptions = {
  preset: MotionPreset;
  delayMs?: number;
  active?: boolean;
  threshold?: number;
  observeIntersection?: boolean;
};

export function useTsTween<T extends HTMLElement>({
  preset,
  delayMs = 0,
  active = true,
  threshold = 0.12,
  observeIntersection = true,
}: UseTsTweenOptions) {
  const ref = useRef<T | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [triggered, setTriggered] = useState<boolean>(!observeIntersection);
  const [style, setStyle] = useState<CSSProperties>(() =>
    computeAnimatedStyle(preset, 0, reducedMotion),
  );

  useEffect(() => {
    if (reducedMotion) {
      setStyle(computeAnimatedStyle(preset, 1, true));
      return;
    }

    if (!observeIntersection) {
      setTriggered(active);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTriggered(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active, observeIntersection, preset, reducedMotion, threshold]);

  const runAnimation = useCallback(() => {
    if (reducedMotion) {
      setStyle(computeAnimatedStyle(preset, 1, true));
      return () => {};
    }

    setStyle(computeAnimatedStyle(preset, 0, false));

    let rafId = 0;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime - delayMs;

      if (elapsed < 0) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const rawProgress = Math.min(1, elapsed / preset.durationMs);
      setStyle(computeAnimatedStyle(preset, rawProgress, false));

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [delayMs, preset, reducedMotion]);

  useEffect(() => {
    if (!triggered || !active) return;
    return runAnimation();
  }, [active, runAnimation, triggered]);

  return { ref, style, replay: runAnimation };
}