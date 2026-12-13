"use client";

import { useEffect, useRef } from "react";

type Blob = { c: [number, number, number]; x: number; y: number; r: number; sx: number; sy: number };

// Trois nappes de couleur (vert, orange, bleu) qui dérivent lentement sous une grille de points.
const BLOBS: Blob[] = [
  { c: [43, 190, 141], x: 0.14, y: 0.62, r: 0.3, sx: 0.00011, sy: 0.00008 },
  { c: [250, 127, 19], x: 0.78, y: 0.24, r: 0.28, sx: 0.00009, sy: 0.00012 },
  { c: [32, 101, 203], x: 0.7, y: 0.86, r: 0.24, sx: 0.00013, sy: 0.00007 },
];
const GAP = 12;

export function DotField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const t0 = performance.now();

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = reduce ? 0 : now - t0;
      ctx.clearRect(0, 0, w, h);
      const m = Math.max(w, h);
      // Sur mobile le texte occupe toute la largeur : couleurs plus discrètes.
      const k = w < 640 ? 0.5 : 1;
      const pts = BLOBS.map((b) => ({
        c: b.c,
        x: (b.x + Math.sin(t * b.sx) * 0.06) * w,
        y: (b.y + Math.cos(t * b.sy) * 0.06) * h,
        r: b.r * m,
      }));
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          let best = 0;
          let col = pts[0].c;
          for (const p of pts) {
            const k = Math.max(0, 1 - Math.hypot(x - p.x, y - p.y) / p.r);
            if (k > best) {
              best = k;
              col = p.c;
            }
          }
          // Zone calme au centre, derrière le texte.
          const cx = Math.abs(x - w / 2) / (w * 0.34);
          const cy = Math.abs(y - h * 0.46) / (h * 0.36);
          const fade = Math.min(1, Math.max(0, Math.hypot(cx, cy) - 0.55));
          const a = best * best * fade * k;
          const lit = a > 0.02;
          ctx.fillStyle = lit ? `rgba(${col[0]},${col[1]},${col[2]},${Math.min(0.85, a * 1.6)})` : "rgba(213,218,226,.55)";
          ctx.beginPath();
          ctx.arc(x, y, lit ? 1.5 + a * 1.4 : 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    size();
    start();

    const ro = new ResizeObserver(() => {
      size();
      if (reduce) start();
    });
    ro.observe(cv);

    // Pause quand le hero sort de l'écran ou que l'onglet est caché.
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) start();
    });
    io.observe(cv);
    const onVis = () => {
      visible = !document.hidden;
      if (visible && !reduce) start();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
