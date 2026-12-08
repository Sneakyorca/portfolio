import { useEffect, useRef, useState } from "react";

/**
 * A small coral badge that follows the pointer over anything with a
 * `data-cursor` attribute (e.g. project screenshots: "Visit site").
 * Decorative only: the links themselves carry proper labels.
 * Mouse/trackpad only; off for touch and reduced motion.
 */
const CursorBadge = () => {
  const ref = useRef(null);
  const [label, setLabel] = useState("");
  useEffect(() => {
    // Mouse/trackpad only, and no reduced-motion preference. Checked here,
    // not during render, so the pre-rendered HTML matches the first render.
    const enabled =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!enabled) return;

    const pos = { x: -200, y: -200 };
    const now = { x: -200, y: -200 };
    let frame = 0;

    const tick = () => {
      now.x += (pos.x - now.x) * 0.22;
      now.y += (pos.y - now.y) * 0.22;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${now.x}px, ${now.y}px, 0)`;
      }
      frame =
        Math.abs(pos.x - now.x) + Math.abs(pos.y - now.y) > 0.3
          ? requestAnimationFrame(tick)
          : 0;
    };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target.closest?.("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") : "");
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => setLabel("");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Always rendered; it stays invisible until a label is set.
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60]"
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 grid size-24 place-items-center rounded-full bg-primary text-center font-display text-sm font-semibold leading-tight text-white shadow-[0_12px_30px_-10px_hsl(var(--primary)/0.7)] transition-[opacity,scale] duration-300 ease-out ${
          label ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
      >
        <span>
          {label}
          <span className="block text-base">↗</span>
        </span>
      </div>
    </div>
  );
};

export default CursorBadge;
