import { useLayoutEffect, useState } from "react";

/**
 * Counts a stat like "100+" up from 0, once, while the intro curtain plays.
 * The page is pre-rendered, so the real number is in the HTML from the first
 * paint. It only rewinds to 0 and counts up while the intro overlay hides
 * the swap; otherwise it stays put. Ranges like "96–99" never animate, and
 * screen readers always get the final value.
 */
const CountUp = ({ value, duration = 900, delay = 1350 }) => {
  const match = String(value).match(/^(\d+)(\+?)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(target);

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
      setN(Math.round(eased * target));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    setN(0); // eslint-disable-line react-hooks/set-state-in-effect
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, delay]);

  if (target === null) return value;
  return (
    <>
      <span aria-hidden="true">
        {n}
        {suffix}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
};

export default CountUp;
