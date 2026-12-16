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

export function useViewportHeight() {
  const [height, setHeight] = useState(0);
  useEffect(() => {
    const update = () => setHeight(window.visualViewport?.height ?? window.innerHeight);
    update();
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, []);
  return height;
}

export function handGeometry(width: number, n: number, viewportHeight = 0, compactAction = false) {
  const W = Math.max(260, width);
  // Keep the hand proportional to height while reserving room for the header, hand controls,
  // notices, and a usable table field. Standard desktop heights retain the full card size.
  const compactWide = W >= 640 && viewportHeight > 0 && viewportHeight < 520;
  const maxCardWByHeight = viewportHeight > 0 ? Math.max(78, (viewportHeight - 560) / 1.4) : 120;
  const compactCardW = compactAction ? (n <= 5 ? 64 : 72) : 90;
  const cardW = compactWide
    ? compactCardW
    : W < 640
      ? Math.max(56, Math.min(80, W / 4.5))
      : Math.min(120, Math.max(90, W / 10), maxCardWByHeight);
  const overlap = n > 10 ? (compactWide ? 1 : 0.88) : n > 7 ? (compactWide ? 1 : 0.76) : 0.88;
  const rotationAllowance = W < 640 ? 28 : compactWide ? 36 : 72;
  const step = n > 1 ? Math.min(cardW * overlap, (W - cardW - rotationAllowance) / (n - 1)) : 0;
  const total = cardW + step * Math.max(0, n - 1);
  const start = (W - total) / 2;
  return { cardW, step, start, height: cardW * 1.4 };
}
