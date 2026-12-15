"use client";

import { useEffect, useRef, useState } from "react";

export function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) setWidth(e.contentRect.width);
    });
    ro.observe(el);
    setWidth(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export function handGeometry(width: number, n: number) {
  const W = Math.max(260, width);
  const cardW = W < 640 ? Math.max(56, Math.min(80, W / 4.5)) : Math.min(112, Math.max(86, W / 10.5));
  const step = n > 1 ? Math.min(cardW * 0.74, (W - cardW - 8) / (n - 1)) : 0;
  const total = cardW + step * Math.max(0, n - 1);
  const start = (W - total) / 2;
  return { cardW, step, start, height: cardW * 1.4 };
}
