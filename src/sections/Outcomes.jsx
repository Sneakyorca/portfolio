import { outcomes } from "../data/content";
import { useScrollProgress } from "../hooks/useScrollProgress";

/**
 * Full-width band: what owners get, set big. Facts only (see content.js).
 * The statements fill in word by word as the band scrolls past
 * (useScrollProgress toggles .is-reached on each [data-at] word).
 */
const Outcomes = () => {
  const ref = useScrollProgress({ start: 0.85, end: 0.55 });

  const lines = outcomes.map((o) => `${o.title}.`);
  const total = lines.reduce((sum, l) => sum + l.split(" ").length, 0);
  let k = 0;

  return (
    <section
      id="outcomes"
      aria-labelledby="outcomes-title"
      className="bg-[hsl(12_48%_27%)] text-[#FBF1EA]"
    >
      <div className="w-full max-w-[90rem] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <h2 id="outcomes-title" className="sr-only">
          What you get
        </h2>
        <ul ref={ref} className="space-y-3 md:space-y-4">
          {lines.map((line) => (
            <li key={line}>
              <p className="font-display font-bold tracking-tight leading-[1.02] text-[clamp(2.1rem,1.2rem+3.6vw,4.75rem)]">
                <span className="sr-only">{line}</span>
                <span aria-hidden="true">
                  {line.split(" ").map((word, wi) => {
                    const at = ((k++ / total) * 0.95).toFixed(3);
                    return (
                      <span key={wi}>
                        <span data-at={at} className="fill-word">
                          {word}
                        </span>{" "}
                      </span>
                    );
                  })}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Outcomes;
