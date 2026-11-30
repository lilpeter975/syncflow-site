"use client";

import { useEffect, useState } from "react";

// Step durations (ms) for the hero chat demo; the last entry is the hold before looping.
const STEP_MS = [700, 1300, 1100, 1900, 1300, 1200, 1500, 5200];
export const FINAL_STEP = STEP_MS.length - 1;

/**
 * Drives the hero demo. Server HTML renders the finished conversation (FINAL_STEP),
 * then the client replays it on a loop unless the visitor prefers reduced motion.
 */
export function useDemoLoop() {
  const [step, setStep] = useState(FINAL_STEP);
  const [cycle, setCycle] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const start = window.setTimeout(() => {
      setLive(true);
      setStep(0);
    }, 400);
    return () => window.clearTimeout(start);
  }, []);

  useEffect(() => {
    if (!live) return;
    const t = window.setTimeout(() => {
      if (step >= FINAL_STEP) {
        setStep(0);
      } else {
        const next = step + 1;
        setStep(next);
        if (next === 6) setCycle((c) => c + 1);
      }
    }, STEP_MS[step]);
    return () => window.clearTimeout(t);
  }, [step, live]);

  return { step, cycle };
}
