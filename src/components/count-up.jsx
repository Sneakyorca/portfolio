import { useLayoutEffect, useState } from "react";

/**
 * Counts a stat like "100+" up from 0, once, while the intro curtain plays.
 * The real value is always the plain text (pre-rendered in the HTML, so
 * crawlers, no-JS visitors, screen readers and copy/paste get it once).
 * While the intro plays, that text is made transparent and a separate
 * aria-hidden layer on top shows the count; the layer is removed when done.
 * Ranges like "96–99" never animate.
 */
const CountUp = ({ value, duration = 600, delay = 450 }) => {
  const match = String(value).match(/^(\d+)(\+?)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  // null = not animating: server and first client render match (plain value).
  const [n, setN] = useState(null);

  // Layout effect: runs before the first client paint, so no flash of 0.
  useLayoutEffect(() => {
    const intro = document.documentElement.classList.contains("intro-play");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (target === null || !intro || reduce) return;
    let frame;
    const start = performance.now() + delay;
    const tick = (t) => {
      const p = Math.min(Math.max((t - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (p < 1) {
        setN(Math.round(eased * target));
        frame = requestAnimationFrame(tick);
      } else {
        setN(null);
      }
    };
    setN(0); // eslint-disable-line react-hooks/set-state-in-effect
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, delay]);

  if (n === null) return value;
  return (
    <span className="relative inline-block">
      <span className="text-transparent">{value}</span>
      <span aria-hidden="true" className="absolute left-0 top-0">
        {n}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
