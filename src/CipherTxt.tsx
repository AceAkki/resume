import React, { useEffect, useRef } from "react";
import { animate, createTimeline, utils } from "animejs";

export interface CipherTxtProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glyphs?: string;
  durationMs?: number;
  staggerMs?: number;
  /** Optional explicit stagger index; defaults to element's index among siblings */
  index?: number;
  glitchPulse?: boolean;
}

const DEFAULT_GLYPHS = "0123456789ABCDEF#@$%&*+-/\\";

function pickGlyph(glyphs: string, avoid?: string): string {
  if (glyphs.length === 0) return "?";
  const idx = utils.random(0, glyphs.length - 1, 0);
  const candidate = glyphs[idx] ?? glyphs[0] ?? "?";

  if (avoid && glyphs.length > 1 && candidate === avoid) {
    const nextIdx = (idx + 1) % glyphs.length;
    return glyphs[nextIdx] ?? glyphs[0] ?? "?";
  }

  return candidate;
}

function decodeStep(target: string, progress: number, glyphs: string): string {
  const locked = Math.floor(progress * target.length);
  let output = "";

  for (let i = 0; i < target.length; i++) {
    const char = target.charAt(i);
    if (char === " ") {
      output += " ";
    } else if (i < locked) {
      output += char;
    } else {
      output += pickGlyph(glyphs, char);
    }
  }

  return output;
}

function getSiblingIndex(el: HTMLElement): number {
  const parent = el.parentElement;
  if (!parent) return 0;
  const idx = Array.from(parent.children).indexOf(el);
  return idx >= 0 ? idx : 0;
}

export const CipherTxt: React.FC<CipherTxtProps> = ({
  children,
  className = "",
  glyphs = DEFAULT_GLYPHS,
  durationMs = 650,
  staggerMs = 120,
  index,
  glitchPulse = true,
  ...rest
}) => {
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const resolvedIndex = index ?? getSiblingIndex(el);
    const delayMs = resolvedIndex * staggerMs;

    const strongEl = el.querySelector<HTMLElement>("strong");
    const spanEl = el.querySelector<HTMLElement>("span");

    const finalStrong = strongEl?.textContent ?? "";
    const finalSpan = spanEl?.textContent ?? "";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      if (strongEl) strongEl.textContent = finalStrong;
      if (spanEl) spanEl.textContent = finalSpan;
      return;
    }

    const tl = createTimeline({
      defaults: { ease: "outExpo" },
    });

    tl.add(
      el,
      {
        opacity: [0, 1],
        x: [-8, 0],
        duration: 240,
      },
      delayMs
    );

    if (strongEl && finalStrong) {
      const state = { p: 0 };
      let lastBucket = -1;
      strongEl.textContent = decodeStep(finalStrong, 0, glyphs);

      tl.add(
        state,
        {
          p: 1,
          duration: durationMs,
          ease: "linear",
          onUpdate: () => {
            const bucket = Math.floor(state.p * 26);
            if (bucket === lastBucket) return;
            lastBucket = bucket;
            strongEl.textContent = decodeStep(finalStrong, state.p, glyphs);
          },
          onComplete: () => {
            strongEl.textContent = finalStrong;
          },
        },
        delayMs + 40
      );
    }

    if (spanEl && finalSpan) {
      const labelState = { p: 0 };
      let lastLabelBucket = -1;
      spanEl.textContent = decodeStep(finalSpan, 0, glyphs);

      tl.add(
        labelState,
        {
          p: 1,
          duration: Math.round(durationMs * 0.8),
          ease: "linear",
          onUpdate: () => {
            const bucket = Math.floor(labelState.p * 20);
            if (bucket === lastLabelBucket) return;
            lastLabelBucket = bucket;
            spanEl.textContent = decodeStep(finalSpan, labelState.p, glyphs);
          },
          onComplete: () => {
            spanEl.textContent = finalSpan;
          },
        },
        delayMs + 140
      );
    }

    if (glitchPulse) {
      animate(el, {
        boxShadow: [
          "0 0 0 0 rgba(34, 197, 94, 0)",
          "0 0 0 1px rgba(34, 197, 94, 0.55)",
          "0 0 0 0 rgba(34, 197, 94, 0)",
        ],
        duration: 320,
        delay: delayMs + durationMs * 0.7,
        ease: "outQuad",
      });
    }

    return () => {
      tl.revert();
      if (strongEl) strongEl.textContent = finalStrong;
      if (spanEl) spanEl.textContent = finalSpan;
    };
  }, [durationMs, staggerMs, index, glyphs, glitchPulse]);

  return (
    <div ref={boxRef} className={className} {...rest}>
      {children}
    </div>
  );
};