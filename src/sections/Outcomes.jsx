import { outcomes } from "../data/content";

/**
 * Full-width coral band: what clients noticed after launch, set big.
 * These are things clients mentioned, paraphrased — not quotes.
 */
const Outcomes = () => {
  return (
    <section
      id="outcomes"
      aria-labelledby="outcomes-title"
      className="bg-[hsl(12_48%_27%)] text-[#FBF1EA]"
    >
      <div className="w-full max-w-[90rem] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <h2 id="outcomes-title" className="sr-only">
          What clients noticed after launch
        </h2>
        <ul className="space-y-3 md:space-y-4">
          {outcomes.map((o, i) => (
            <li
              key={o.title}
              className="reveal"
              data-reveal-delay={`${0.08 * i}s`}
            >
              <p
                className={`font-display font-bold tracking-tight leading-[1.02] text-[clamp(2.1rem,1.2rem+3.6vw,4.75rem)] ${
                  i === 0 ? "text-[#FBF1EA]" : "text-[#E4B29C]"
                }`}
              >
                {o.title}.
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4 border-t border-[#FBF1EA]/20 pt-8">
          {outcomes.map((o) => (
            <p key={o.title} className="t-small text-[#F1D9CD] max-w-xs">
              {o.body}
            </p>
          ))}
        </div>
        <p className="mt-10 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#E4B29C]">
          What clients told me after launch
        </p>
      </div>
    </section>
  );
};

export default Outcomes;
