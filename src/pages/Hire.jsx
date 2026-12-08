import { useEffect, useState } from "react";
import { bySlug } from "../data/projects";
import { ClipShot, PauseButton } from "../components/site-clip";

/**
 * Employer-facing page at /hire, built to be skimmed in half a minute:
 * availability and proof up top, then each case study as problem → what I
 * did → result beside a clip of the live site, with the full write-up folded
 * underneath. Every fact here comes from the CV in /public or the project
 * data in src/data/projects.json.
 */

const EMAIL = "abdulmaleek.odetunde.dev@gmail.com";
const CV = "/Abdulmaleek_Odetunde_CV.pdf";
const LINKEDIN = "https://linkedin.com/in/abdulmaleek-odetunde-95b00a366";
const GITHUB = "https://github.com/Sneakyorca";

const TITLE = "Abdulmaleek Odetunde, frontend developer: for employers";
const DESCRIPTION =
  "Frontend developer working in TypeScript, React and Next.js, open to part-time or contract roles, remote first. Case studies, experience and CV.";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const textLink = `text-foreground underline decoration-primary/60 decoration-[1.5px] underline-offset-[0.22em] hover:decoration-primary rounded-[2px] ${focusRing}`;
const btnSolid = `inline-flex items-center gap-2 rounded-sm bg-foreground text-background px-5 py-2.5 font-medium hover:opacity-90 transition-opacity ${focusRing}`;
const btnLine = `inline-flex items-center gap-2 rounded-sm border border-border bg-card text-foreground px-5 py-2.5 font-medium hover:border-foreground/40 transition-colors ${focusRing}`;

const stats = [
  { value: "100+", label: "Customer bookings across sites I built" },
  { value: "96–99", label: "Lighthouse performance on client sites" },
  { value: "4", label: "Client projects shipped end to end in 2026" },
  { value: "0", label: "Double-bookings in 70+ AFROHAIR bookings" },
];

const stack = ["TypeScript", "React", "Next.js", "Tailwind CSS", "Supabase", "PostgreSQL", "Stripe"];

const caseStudies = [
  {
    slug: "afrohair",
    title: "Booking that cannot double-book",
    org: "AFROHAIR EMPIRE, UK",
    when: "Jun – Jul 2026",
    steps: [
      ["Problem", "A busy salon wanted online booking and a shop, without two customers taking the same slot or anyone changing a price before paying."],
      ["What I did", "Put the guarantees in the database: constraints reject clashing bookings, Row-Level Security keeps each customer's data private, and Stripe runs through server-side Edge Functions."],
      ["Result", "More than 70 bookings without a single conflict."],
    ],
    stats: [["70+", "Bookings"], ["0", "Conflicts"], ["100", "Lighthouse SEO"]],
    stack: ["React", "Supabase", "PostgreSQL", "Stripe", "Brevo"],
    story: [
      "A UK braids and locs salon wanted customers to book and pay online, and to sell hair products from the same site. The risk with a busy booking page is two people taking the same slot at the same moment, and with a shop, a customer changing a price in the browser before paying.",
      "I put the guarantees in the database rather than in the interface. Database constraints reject a second booking for a taken slot, however the requests arrive. I designed the PostgreSQL schema with Row-Level Security so each customer can only see their own bookings and orders, and so prices cannot be changed from the client. Stripe Checkout runs through Supabase Edge Functions, which keeps the secret keys on the server. The owner gets an internal dashboard for orders, bookings in list and calendar views, the waitlist, stock and analytics.",
      "The booking system has taken more than 70 bookings without a single conflict, and scores 100 for SEO and best practices in Lighthouse.",
    ],
  },
  {
    slug: "bimgold",
    title: "Payments and email for a salon shop",
    org: "BIM-GOLD Hair & Beauty Salon, Huddersfield",
    when: "Aug – Sep 2026",
    steps: [
      ["Problem", "A salon needed services, booking, a product shop and customer accounts in one place that the owner could run day to day."],
      ["What I did", "Built it in Next.js and TypeScript on Supabase. An order counts as paid only after Stripe's webhook is verified on the server; Brevo sends the emails; the owner edits everything from a dashboard."],
      ["Result", "More than 35 bookings since launch."],
    ],
    stats: [["35+", "Bookings"], ["97", "Performance (desktop)"], ["100", "Accessibility"]],
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Brevo"],
    story: [
      "A hair and beauty salon in Huddersfield needed one platform for services, online booking, a product shop with a cart, and customer accounts, which the owner could run day to day.",
      "I built it in Next.js and TypeScript on Supabase. Checkout sessions are created on the server, and an order is treated as paid only once Stripe's webhook has been verified, so nothing depends on what the browser reports. Brevo sends the booking and order emails. The owner updates hours, services, prices and promotions from a dashboard.",
      "It has processed more than 35 bookings since launch, and scores 97 for performance on desktop with 100 for accessibility and best practices.",
    ],
  },
  {
    slug: "resumeiq",
    title: "An AI resume reviewer",
    org: "ResumeIQ, a personal project",
    when: "2026",
    steps: [
      ["What it is", "Upload a resume as a PDF, a DOCX or pasted text and get an overall score, scores by category and line-by-line rewrites."],
      ["What I did", "Designed and built it alone in Next.js and TypeScript, with Supabase for sign-in and saved reports, the Gemini API for the review, and PDF export."],
      ["Result", "99 for performance on mobile, with the main content painted in 0.9 seconds."],
    ],
    stats: [["99", "Performance (mobile)"], ["0.9s", "LCP"]],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini API"],
    repo: "https://github.com/Sneakyorca/ResumeIQ",
    story: [
      "ResumeIQ is a product I designed and built on my own, from design to deployment, around an AI model. It takes a resume as a PDF, a DOCX or pasted text and returns an overall score, scores by category and line-by-line rewrites.",
      "I designed and built it in Next.js and TypeScript, with Supabase for email sign-in and saved reports and the Gemini API for the review itself. Reports can be exported as PDF.",
    ],
  },
];

const experience = [
  {
    role: "Freelance full-stack developer",
    org: "BIM-GOLD Hair & Beauty Salon, Huddersfield, UK (remote)",
    dates: "Aug – Sep 2026",
    line: "Booking and e-commerce platform in Next.js, TypeScript, Supabase, Stripe and Brevo.",
  },
  {
    role: "Freelance full-stack developer",
    org: "AFROHAIR EMPIRE Limited, UK (remote)",
    dates: "Jun – Jul 2026",
    line: "Real-time booking, shop and admin dashboard in React, Supabase, Stripe and Brevo.",
  },
  {
    role: "Freelance frontend developer",
    org: "Planet 9 Studio, Lagos (remote)",
    dates: "2026",
    line: "Website for a cinematography studio whose clients include Sterling Bank and Lagos Polo Club, with a filterable video and photo archive. Lighthouse 96 on mobile, CLS 0.",
  },
  {
    role: "Freelance frontend developer",
    org: "TradeWithNifemi (remote)",
    dates: "May 2026",
    line: "Trading-signals landing page with interactive performance charts and form components wired to a REST API. Lighthouse 98, 1.5s LCP.",
  },
];

const skills = [
  ["Frontend", ["TypeScript", "JavaScript", "Semantic HTML", "CSS", "React", "Next.js", "Tailwind CSS", "Vite", "Figma handoff"]],
  ["Performance and quality", ["Core Web Vitals", "Lighthouse", "Accessibility", "Responsive design", "Cross-browser testing"]],
  ["Backend and data", ["Supabase", "PostgreSQL", "SQL", "Row-Level Security", "Edge Functions (Deno)", "REST APIs", "Gemini API"]],
  ["Payments and email", ["Stripe Checkout", "Stripe Webhooks", "Brevo", "Resend"]],
  ["Tools", ["Git", "GitHub", "Vercel", "SEO"]],
];

const useDocumentMeta = () => {
  useEffect(() => {
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDescription = meta?.getAttribute("content");
    document.title = TITLE;
    meta?.setAttribute("content", DESCRIPTION);
    return () => {
      document.title = prevTitle;
      if (meta && prevDescription) meta.setAttribute("content", prevDescription);
    };
  }, []);
};

// A plain list, CV-style: "TypeScript · React · Next.js".
const Chips = ({ items, className = "" }) => (
  <ul className={`flex flex-wrap gap-x-2 gap-y-1 t-small text-foreground/85 ${className}`}>
    {items.map((s, i) => (
      <li key={s} className="flex items-center gap-2">
        {i > 0 && (
          <span aria-hidden="true" className="text-muted-foreground/60">
            ·
          </span>
        )}
        {s}
      </li>
    ))}
  </ul>
);

const SectionHead = ({ id, eyebrow, children }) => (
  <div className="mb-10">
    <p className="t-eyebrow text-muted-foreground mb-3 flex items-center gap-2.5">
      <span aria-hidden="true" className="h-px w-5 bg-primary" />
      {eyebrow}
    </p>
    <h2 id={id} className="t-h3">
      {children}
    </h2>
  </div>
);

const hostOf = (url) => new URL(url).host.replace(/^www\./, "");

// The live site in a minimal browser frame, playing its scroll-through clip.
const SiteShot = ({ slug, title }) => {
  const [paused, setPaused] = useState(false);
  const project = bySlug(slug);
  if (!project) return null;
  return (
    // On phones the clip comes first, so each case study opens with the site.
    <div className="relative max-lg:order-first">
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${hostOf(project.link)}, open ${title} live site`}
        data-cursor="Visit site"
        className={`block rounded-md border bg-card p-2.5 shadow-[0_30px_60px_-35px_rgb(0_0_0/0.35)] hover:-translate-y-0.5 transition-transform ${focusRing}`}
      >
        <div className="rounded-sm overflow-hidden border border-border/70 bg-background/60">
          <div className="flex items-center gap-1.5 px-3 h-7 border-b border-border/70">
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="ml-2 font-mono text-[0.6875rem] text-muted-foreground truncate">
              {hostOf(project.link)}
            </span>
          </div>
          {project.clip ? (
            <ClipShot project={project} paused={paused} />
          ) : (
            <img
              src={project.image}
              alt=""
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              className="block w-full aspect-[16/10] object-cover object-top"
            />
          )}
        </div>
      </a>
      {project.clip && (
        <PauseButton paused={paused} title={title} onToggle={() => setPaused((p) => !p)} />
      )}
    </div>
  );
};

const CaseStudy = ({ c, n }) => {
  const project = bySlug(c.slug);
  return (
    <article
      aria-labelledby={`cs-${c.slug}`}
      className="grid gap-8 lg:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-start"
    >
      <div>
        <p className="t-meta text-muted-foreground">
          <span className="text-foreground">{String(n).padStart(2, "0")}</span>
          <span aria-hidden="true"> · </span>
          {c.org}
          <span aria-hidden="true"> · </span>
          {c.when}
        </p>
        <h3 id={`cs-${c.slug}`} className="t-h4 !text-[1.5rem] mt-3 mb-5">
          {c.title}
        </h3>

        <dl className="space-y-3">
          {c.steps.map(([label, text]) => (
            <div key={label} className="grid sm:grid-cols-[7rem_1fr] gap-x-4 gap-y-0.5">
              <dt className="t-meta text-muted-foreground pt-[0.3rem]">{label}</dt>
              <dd className="text-foreground/90">{text}</dd>
            </div>
          ))}
        </dl>

        <dl className="mt-6 grid grid-cols-3 gap-2">
          {c.stats.map(([value, label]) => (
            <div key={label} className="rounded-md border border-border bg-card px-3 py-2.5">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display font-bold text-foreground text-[1.35rem] leading-none tracking-tight">
                {value}
              </dd>
              <dd aria-hidden="true" className="mt-1.5 text-[0.75rem] leading-snug text-muted-foreground">
                {label}
              </dd>
            </div>
          ))}
        </dl>

        <Chips items={c.stack} className="mt-5" />

        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 t-small">
          {project && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={textLink}>
              Live site ↗
            </a>
          )}
          {c.repo && (
            <a href={c.repo} target="_blank" rel="noopener noreferrer" className={textLink}>
              Code on GitHub ↗
            </a>
          )}
        </p>

        <details className="group mt-6 border-t border-border pt-4">
          <summary
            className={`cursor-pointer list-none t-small font-medium text-foreground inline-flex items-center gap-2 rounded-[2px] ${focusRing}`}
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform group-open:rotate-90 text-primary"
            >
              ▸
            </span>
            Read the full story
          </summary>
          <div className="mt-4 space-y-4 text-body">
            {c.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </details>
      </div>

      <SiteShot slug={c.slug} title={project?.title ?? c.title} />
    </article>
  );
};

const Hire = () => {
  useDocumentMeta();

  return (
    <div className="min-h-screen bg-background text-body text-[1.0625rem] leading-[1.7]">
      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-background focus:px-3 focus:py-2 text-foreground ${focusRing}`}
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="mx-auto max-w-[72rem] px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <a href="/" className={`font-display font-bold text-foreground tracking-[-0.01em] leading-none rounded-[2px] ${focusRing}`}>
            abdulmaleek<span className="text-primary">.</span>dev
          </a>
          <nav aria-label="Contact" className="flex items-center gap-4 sm:gap-6 t-small">
            <a href={CV} download className={`${textLink} max-sm:hidden`}>
              Download CV
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className={`bg-foreground text-background px-3.5 py-1.5 rounded-sm font-medium hover:opacity-90 ${focusRing}`}
            >
              Email me
            </a>
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-[72rem] px-5 sm:px-8 pt-12 md:pt-20 pb-24">
        {/* At a glance: everything a recruiter needs without scrolling */}
        <section aria-labelledby="intro-heading">
          <p className="t-meta text-muted-foreground flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
            Available for part-time or contract work · Remote first · Can start within a month
          </p>
          <h1
            id="intro-heading"
            className="mt-6 max-w-[48rem] font-bold text-foreground text-[clamp(2.25rem,1.6rem+3vw,4rem)] leading-[1.02] tracking-[-0.035em]"
          >
            I’m Abdulmaleek, a frontend developer building booking and payment
            systems for real businesses.
          </h1>
          <p className="t-lead mt-6 max-w-[42rem]">
            I build fast, accessible web apps in TypeScript, React and Next.js.
            This year I owned four client projects end to end, from design
            through deployment and handover, and I care about the parts users
            never see: database rules that stop double-bookings, and payments
            confirmed on the server.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className={btnSolid}>
              Email me
            </a>
            <a href={CV} download className={btnLine}>
              Download CV (PDF)
            </a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={btnLine}>
              GitHub ↗
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={btnLine}>
              LinkedIn ↗
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-md border border-border bg-card p-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display font-bold text-foreground text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-none tracking-tight tabular-nums">
                  {s.value}
                </dd>
                <dd aria-hidden="true" className="mt-2 t-small text-muted-foreground">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="t-meta text-muted-foreground">Main stack</p>
            <Chips items={stack} />
          </div>

          <p className="mt-8 max-w-[42rem] t-small text-muted-foreground">
            I’m studying for a B.Sc. in Metallurgical and Materials Engineering
            at the University of Lagos until 2028, so I can give a team a few
            focused hours a week. Remote first; hybrid in Lagos is possible.
          </p>
        </section>

        <section aria-labelledby="work-heading" className="mt-24 md:mt-32">
          <SectionHead id="work-heading" eyebrow="Selected work">
            Three things I’ve built
          </SectionHead>
          <div className="space-y-20 md:space-y-28">
            {caseStudies.map((c, i) => (
              <CaseStudy key={c.slug} c={c} n={i + 1} />
            ))}
          </div>
        </section>

        <div className="mt-24 md:mt-32 grid gap-16 lg:grid-cols-2 lg:gap-14">
          <section aria-labelledby="exp-heading">
            <SectionHead id="exp-heading" eyebrow="Experience">
              Where I’ve worked
            </SectionHead>
            <ol className="relative border-l border-border ml-1.5 space-y-9">
              {experience.map((e) => (
                <li key={e.org} className="pl-7 relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-[0.55rem] size-[9px] rounded-sm bg-primary ring-4 ring-background"
                  />
                  <p className="t-meta text-muted-foreground tabular-nums">{e.dates}</p>
                  <h3 className="mt-1.5 font-body font-semibold text-foreground text-[1.0625rem]">
                    {e.role}
                  </h3>
                  <p className="text-foreground/80 t-small">{e.org}</p>
                  <p className="mt-2">{e.line}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="space-y-16">
            <section aria-labelledby="skills-heading">
              <SectionHead id="skills-heading" eyebrow="Skills">
                What I work with
              </SectionHead>
              <dl className="space-y-6">
                {skills.map(([group, list]) => (
                  <div key={group}>
                    <dt className="t-meta text-muted-foreground mb-2.5">{group}</dt>
                    <dd>
                      <Chips items={list} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="edu-heading">
              <SectionHead id="edu-heading" eyebrow="Education">
                University of Lagos
              </SectionHead>
              <p className="-mt-6 text-foreground/90">
                B.Sc. Metallurgical and Materials Engineering
                <span className="text-muted-foreground"> · expected Aug 2028</span>
              </p>
            </section>
          </div>
        </div>

        <section
          aria-labelledby="contact-heading"
          className="band-invert mt-24 md:mt-32 rounded-md bg-background text-body px-6 py-12 sm:px-12 md:py-16"
        >
          <p className="t-eyebrow text-muted-foreground mb-4 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-5 bg-primary" />
            Contact
          </p>
          <h2 id="contact-heading" className="t-h3 max-w-[36rem]">
            Could I help your team? Tell me a little about the role.
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className={btnSolid}>
              Email me
            </a>
            <a href={CV} download className={btnLine}>
              Download CV (PDF)
            </a>
          </div>
          <p className="mt-6 t-small">
            <a href={`mailto:${EMAIL}`} className={`${textLink} break-all`}>
              {EMAIL}
            </a>
          </p>
          <p className="mt-3 t-small text-muted-foreground">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={textLink}>
              LinkedIn
            </a>
            <span aria-hidden="true"> · </span>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={textLink}>
              GitHub
            </a>
            <span aria-hidden="true"> · </span>
            Lagos, Nigeria
          </p>
        </section>

        <p className="mt-10 t-small text-muted-foreground">
          <a href="/" className={textLink}>
            See the client portfolio
          </a>
        </p>
      </main>
    </div>
  );
};

export default Hire;
