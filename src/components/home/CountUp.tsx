"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.NumberFormat("vi-VN");

/** Counts from 0 to `to` each time `cycle` changes (cycle 0 = static final value). */
export default function CountUp({ to, cycle, suffix = "" }: { to: number; cycle: number; suffix?: string }) {
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (cycle === 0) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cycle, to]);

  return (
    <span className="tabular-nums">
      {fmt.format(value)}
      {suffix}
    </span>
  );
}
