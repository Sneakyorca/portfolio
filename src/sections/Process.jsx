import { process, WHATSAPP_URL } from "../data/content";
import { useScrollProgress } from "../hooks/useScrollProgress";

const Process = () => {
  const trackRef = useScrollProgress({ start: 0.85, end: 0.5 });
  return (
    // Full-bleed band in the opposite theme (see .band-invert in index.css)
    // so the page changes surface here.
    <section id="process" className="band-invert bg-background text-body py-24 md:py-36">
      <div className="w-full max-w-[90rem] mx-auto px-6 md:px-12 lg:px-20">
      <div className="mb-16 max-w-3xl">
        <p className="title fade-in">Process</p>
        <h2 className="fade-in-up t-h2 mb-5" data-reveal-delay="0.06s">
          How we&apos;ll work
        </h2>
        <p
          className="fade-in t-lead max-w-xl"
          data-reveal-delay="0.12s"
        >
          From first message to launch in about 3 weeks, with a live preview and
          revisions within the agreed scope before you go live.
        </p>
      </div>

      {/* One line joins the steps and fills in as you scroll (useScrollProgress) */}
      <ol
        ref={trackRef}
        className="process-track grid gap-12 lg:grid-cols-4 lg:gap-8"
      >
        {process.map((step, i) => (
          <li
            key={step.title}
            data-at={((i / (process.length - 1)) * 0.97 + 0.01).toFixed(2)}
            className="process-step relative pl-16 lg:pl-0"
          >
            <span className="process-dot absolute left-0 top-0 z-10 lg:relative lg:mb-6 grid place-items-center size-11 rounded-full font-mono text-sm font-medium">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="t-h4 mb-1">{step.title}</h3>
            {step.note && (
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-primary mb-2">
                {step.note}
              </p>
            )}
            <p className="t-small max-w-xs">{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="reveal mt-20 flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
        <p className="t-lead max-w-2xl">
          <span className="font-display font-semibold text-foreground">
            After launch:
          </span>{" "}
          monthly care with backups, security updates and changes whenever you
          need them.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-sm border font-display font-semibold text-foreground hover:bg-foreground hover:text-background transition-colors duration-300"
        >
          Ask about care plans
        </a>
      </div>
      </div>
    </section>
  );
};

export default Process;
