import { useEffect, useRef } from "react";

/**
 * Pointer-driven 3D tilt. Writes CSS variables on the element:
 *   --rx, --ry   rotation in degrees (eased toward the pointer)
 *   --gx, --gy   pointer position in % (for a moving light/glare)
 *   --tilt-on    0 → 1 while the pointer is over the element
 * CSS decides what to do with them. Mouse/trackpad only; does nothing for
 * touch or when the visitor prefers reduced motion.
 */
export function useTilt({ max = 8, ease = 0.12 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const target = { rx: 0, ry: 0, gx: 50, gy: 50, on: 0 };
    const now = { ...target };
    let frame = 0;

    const tick = () => {
      let moving = false;
      for (const k of Object.keys(now)) {
        const d = target[k] - now[k];
        if (Math.abs(d) > 0.01) {
          now[k] += d * ease;
          moving = true;
        } else now[k] = target[k];
      }
      el.style.setProperty("--rx", `${now.rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${now.ry.toFixed(2)}deg`);
      el.style.setProperty("--gx", `${now.gx.toFixed(1)}%`);
      el.style.setProperty("--gy", `${now.gy.toFixed(1)}%`);
      el.style.setProperty("--tilt-on", now.on.toFixed(3));
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width; // 0..1
      const y = (e.clientY - r.top) / r.height;
      target.ry = (x - 0.5) * 2 * max;
      target.rx = -(y - 0.5) * 2 * max;
      target.gx = x * 100;
      target.gy = y * 100;
      target.on = 1;
      kick();
    };
    const onLeave = () => {
      Object.assign(target, { rx: 0, ry: 0, gx: 50, gy: 50, on: 0 });
      kick();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [max, ease]);

  return ref;
}
