import { useEffect, useRef } from "react";

const ARROW =
  "M12 2.25a.75.75 0 0 1 .75.75v16.19l6.22-6.22a.75.75 0 1 1 1.06 1.06l-7.5 7.5a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 1 1 1.06-1.06l6.22 6.22V3a.75.75 0 0 1 .75-.75Z";

const pages = ["work", "services", "process", "faq", "contact"];
const pageLabel = (id) =>
  id === "faq" ? "FAQ" : id[0].toUpperCase() + id.slice(1);

const socials = [
  { label: "GitHub", href: "https://github.com/Sneakyorca" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/abdulmaleek-odetunde-95b00a366",
  },
  { label: "X", href: "https://x.com/sneakyorca" },
];

/**
 * Closing footer: page links, socials, a large wordmark, then the small print.
 * The `dark` class keeps it dark in both themes (see @theme inline).
 */
// Large footer wordmark. With a mouse, letters near the cursor swell to a
// heavier weight and distant ones thin out (the font's weight axis, 300–800).
const WORD = "abdulmaleek.dev";
const Wordmark = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ok =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    const letters = [...el.querySelectorAll("[data-l]")];
    let frame = 0;
    let x = 0;
    const paint = () => {
      frame = 0;
      letters.forEach((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.abs(x - (r.left + r.width / 2));
        const reach = r.height * 1.6;
        const w = 800 - Math.min(d / reach, 1) * 450;
        l.style.fontWeight = Math.round(w);
      });
    };
    const onMove = (e) => {
      x = e.clientX;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      letters.forEach((l) => (l.style.fontWeight = ""));
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <span ref={ref} aria-hidden="true" className="inline-block whitespace-nowrap">
      {[...WORD].map((c, i) => (
        <span
          key={i}
          data-l
          className={`inline-block transition-[font-weight] duration-200 ease-out ${c === "." ? "text-primary" : ""}`}
        >
          {c}
        </span>
      ))}
    </span>
  );
};

const Footer = () => {
  return (
    <footer className="dark bg-background text-body mt-24 md:mt-32">
      <div className="w-full max-w-[90rem] mx-auto px-6 md:px-12 lg:px-20 pt-16 md:pt-20 pb-28 md:pb-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {pages.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {pageLabel(id)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-primary transition-colors"
                >
                  {s.label}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-3 rotate-225"
                    aria-hidden="true"
                  >
                    <path fillRule="evenodd" d={ARROW} clipRule="evenodd" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#hero"
          aria-label="abdulmaleek.dev, back to top"
          className="block mt-16 md:mt-24 font-display font-bold text-foreground leading-[0.85] tracking-tighter text-[clamp(2rem,calc(10.8vw-0.25rem),11rem)] select-none"
        >
          <Wordmark />
        </a>

        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 t-meta text-muted-foreground">
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} Abdulmaleek Odetunde</p>
          <div className="flex items-center gap-6">
            <a
              href="/hire"
              className="hover:text-foreground transition-colors"
            >
              For employers
            </a>
            <p>Designed and built in Lagos</p>
            <a
              href="#hero"
              aria-label="Back to top"
              className="p-2.5 inline-flex rounded-full bg-secondary text-foreground hover:bg-primary hover:text-white transition-colors duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="0.8"
                className="size-3 rotate-180"
                aria-hidden="true"
              >
                <path fillRule="evenodd" d={ARROW} clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
