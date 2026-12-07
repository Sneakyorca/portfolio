import { useScrollProgress } from "../hooks/useScrollProgress";
import { profile } from "../data/content";

// Milestones use only facts from the project data and the original bio.
const journey = [
  {
    when: "2024",
    what: "Started the journey",
    tools: "HTML, CSS and JavaScript fundamentals",
  },
  {
    when: "2025",
    what: "Moved to React",
    tools: "React, APIs, Tailwind, Sass",
  },
  {
    when: "2026",
    what: "First freelance clients",
    tools: "Planet 9, TradeWithNifemi, Cravue and two salon brands",
  },
  {
    when: "2026",
    what: "Shipped ResumeIQ",
    tools: "Next.js, TypeScript, Supabase, Gemini API",
  },
];

const Portrait = () =>
  profile.photo ? (
    <img
      src={profile.photo}
      alt={`Portrait of ${profile.name}`}
      width={640}
      height={800}
      loading="lazy"
      className="w-full aspect-[4/5] rounded-2xl object-cover object-[50%_30%] border"
    />
  ) : (
    <div
      role="img"
      aria-label={profile.name}
      className="relative w-full aspect-[4/5] rounded-2xl border bg-card overflow-hidden grid place-items-center"
    >
      <span
        aria-hidden="true"
        className="absolute -right-10 -bottom-10 size-48 rounded-full bg-primary/10"
      />
      <span className="relative font-display font-bold text-[5.5rem] leading-none tracking-tighter text-foreground">
        {profile.initials}
        <span className="text-primary">.</span>
      </span>
    </div>
  );

const About = () => {
  const trackRef = useScrollProgress({ start: 0.85, end: 0.6 });
  return (
    <section id="about" className="section">
      <p className="title fade-in">About</p>
      <h2 className="fade-in-up t-h2 mb-14" data-reveal-delay="0.06s">
        A bit about me
      </h2>

      <div className="grid gap-12 lg:grid-cols-[17rem_1fr] lg:gap-16">
        {/* Portrait and quick facts stay in view while the story scrolls */}
        <aside className="reveal self-start lg:sticky lg:top-32 max-w-xs">
          <Portrait />
          <ul className="mt-6 space-y-2.5">
            {profile.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-3 t-small">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-primary"
                />
                {fact}
              </li>
            ))}
          </ul>
        </aside>

        <div className="reveal" data-reveal-delay="0.1s">
          <div className="mb-16 max-w-2xl space-y-6">
            <p className="t-lead text-foreground">
              I&apos;m Abdulmaleek, a self-taught frontend developer in Lagos. I
              started with HTML, CSS and JavaScript in 2024 and now build full
              React and Next.js apps.
            </p>
            <p>
              Most of my work so far has been for real clients: a cinematic
              portfolio site for a Lagos film studio, a landing page with
              performance charts for a trading service, and the platform
              frontend for a brand marketing agency, plus sites for two salon
              brands. On my own time I built ResumeIQ, an AI resume reviewer
              with sign-in, saved reports and PDF export.
            </p>
            <p>
              The part I enjoy most is the detail people feel but rarely notice:
              spacing, motion that has a reason, and pages that still load fast
              on a phone.
            </p>
            <p>
              I build with AI tools like Claude Code, ChatGPT and GitHub
              Copilot. They let me ship faster and try more ideas, and I review
              and test everything myself before it goes live.
            </p>
          </div>

          {/* Milestones light up in order as you scroll (useScrollProgress) */}
          <p className="muted-text mb-6">My journey</p>
          <ol
            ref={trackRef}
            className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-5"
          >
            {journey.map((step, i) => (
              <li
                key={step.what}
                data-at={((i / journey.length) * 0.9 + 0.02).toFixed(2)}
                className="milestone border-t-2 pt-4"
              >
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground mb-2">
                  {step.when}
                </p>
                <h3 className="t-h4 mb-1">{step.what}</h3>
                <p className="t-small">{step.tools}</p>
              </li>
            ))}
            <li className="border-t-2 border-dashed border-border pt-4">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-primary mb-2">
                Next
              </p>
              <a
                href="#contact"
                className="t-h4 text-foreground underline decoration-primary/50 decoration-2 underline-offset-4 hover:decoration-primary"
              >
                Your project
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};

export default About;
