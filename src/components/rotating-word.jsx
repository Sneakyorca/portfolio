import { useEffect, useState } from "react";

/**
 * Cycles through `words` on a 3D drum: each word is a face of an n-sided
 * prism that rotates forward. Screen readers and text extraction get one
 * visually hidden phrase built from the list ("studios, salons, traders,
 * agencies and AI apps."); the sizer and every face are aria-hidden and
 * draw their word with CSS (content: attr(data-word)), so the words are not
 * repeated in the page's text either. With
 * reduced motion the first word is shown statically.
 */
const toPhrase = (words) => {
  const clean = words.map((w) => w.replace(/[.,;:!?]+$/, ""));
  const end = /[.!?]$/.test(words[words.length - 1]) ? "." : "";
  if (clean.length < 2) return clean.join("") + end;
  return `${clean.slice(0, -1).join(", ")} and ${clean[clean.length - 1]}${end}`;
};

const RotatingWord = ({ words, interval = 2400, className = "" }) => {
  const [turns, setTurns] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      // Pause while the tab is hidden so it never jumps several faces at once.
      if (!document.hidden) setTurns((t) => t + 1);
    }, interval);
    return () => clearInterval(id);
  }, [interval]);

  const n = words.length;
  const step = 360 / n;
  // Distance from the drum's axis to each face, for a face 1.1em tall.
  const radius = 0.55 / Math.tan(Math.PI / n);
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));
  const current = turns % n;

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="sr-only">{toPhrase(words)}</span>
      {/* Invisible sizer keeps the line width stable while words change */}
      <span
        aria-hidden="true"
        data-word={longest}
        className="invisible before:content-[attr(data-word)]"
      />
      <span
        aria-hidden="true"
        // Clipped to one line so only the face turning through the line shows.
        className="absolute inset-x-0 overflow-hidden"
        style={{ height: "1.1em", top: "-0.09em", perspective: "8em" }}
      >
        <span
          className="block relative h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.25,1.15)] motion-reduce:transition-none"
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(-${radius}em) rotateX(${turns * step}deg)`,
          }}
        >
          {words.map((word, i) => (
            <span
              key={word}
              aria-hidden="true"
              data-word={word}
              className="before:content-[attr(data-word)] absolute left-0 top-0 block leading-[1.1em] h-[1.1em] whitespace-nowrap"
              style={{
                transform: `rotateX(${-i * step}deg) translateZ(${radius}em)`,
                backfaceVisibility: "hidden",
                // Faces not facing the viewer fade so the drum reads cleanly.
                opacity: i === current ? 1 : 0,
                transition: "opacity 0.45s ease",
              }}
            />
          ))}
        </span>
      </span>
    </span>
  );
};

export default RotatingWord;
