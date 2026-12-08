import { useEffect } from "react";

/**
 * Employer-facing page at /hire. Written as a letter: one readable column,
 * first person, with proof set as margin notes beside the paragraph it
 * supports (inline under it on narrow screens). Every fact here comes from
 * the CV in /public or the project data in src/components.
 */

const EMAIL = "abdulmaleek.odetunde.dev@gmail.com";
const CV = "/Abdulmaleek_Odetunde_CV.pdf";
const LINKEDIN = "https://linkedin.com/in/abdulmaleek-odetunde-95b00a366";
const GITHUB = "https://github.com/Sneakyorca";

const TITLE = "Abdulmaleek Odetunde, frontend developer: for employers";
const DESCRIPTION =
  "Frontend developer working in TypeScript, React and Next.js, open to part-time or contract roles, remote first. Case studies, experience and CV.";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-[2px]";
const textLink = `text-foreground underline decoration-primary/60 decoration-[1.5px] underline-offset-[0.22em] hover:decoration-primary ${focusRing}`;

/** A paragraph group with optional margin notes. */
const Passage = ({ children, notes }) => (
  <div className="lg:grid lg:grid-cols-[minmax(0,36rem)_13rem] lg:gap-x-14">
    <div className="space-y-5">{children}</div>
    {notes && (
      <ul className="mt-5 lg:mt-1.5 space-y-3">
        {notes.map((n) => (
          <li
            key={n}
            className="border-l-2 border-primary/70 pl-3 t-small text-foreground/80"
          >
            {n}
          </li>
        ))}
      </ul>
    )}
  </div>
);

const SectionHeading = ({ id, children }) => (
  <h2
    id={id}
    className="font-bold text-[1.5rem] md:text-[1.75rem] leading-tight tracking-[-0.02em] mb-6"
  >
    {children}
  </h2>
);

const caseStudies = [
  {
    title: "Booking that cannot double-book",
    org: "AFROHAIR EMPIRE",
    href: "https://www.afrohairempirelimited.co.uk/",
    linkText: "afrohairempirelimited.co.uk",
    paragraphs: [
      "A UK braids and locs salon wanted customers to book and pay online, and to sell hair products from the same site. The risk with a busy booking page is two people taking the same slot at the same moment, and with a shop, a customer changing a price in the browser before paying.",
      "I put the guarantees in the database rather than in the interface. Database constraints reject a second booking for a taken slot, however the requests arrive. I designed the PostgreSQL schema with Row-Level Security so each customer can only see their own bookings and orders, and so prices cannot be changed from the client. Stripe Checkout runs through Supabase Edge Functions, which keeps the secret keys on the server. The owner gets an internal dashboard for orders, bookings in list and calendar views, the waitlist, stock and analytics.",
      "The booking system has taken more than 70 bookings without a single conflict.",
    ],
    notes: [
      "70+ bookings, zero conflicts",
      "Lighthouse 100 for SEO and best practices",
      "React, Supabase, Stripe, Brevo",
    ],
  },
  {
    title: "Payments and email for a salon shop",
    org: "BIM-GOLD Hair & Beauty Salon",
    href: "https://bimgoldsalon.co.uk/",
    linkText: "bimgoldsalon.co.uk",
    paragraphs: [
      "A hair and beauty salon in Huddersfield needed one platform for services, online booking, a product shop with a cart, and customer accounts, which the owner could run day to day.",
      "I built it in Next.js and TypeScript on Supabase. Checkout sessions are created on the server, and an order is treated as paid only once Stripe's webhook has been verified, so nothing depends on what the browser reports. Brevo sends the booking and order emails. The owner updates hours, services, prices and promotions from a dashboard.",
      "It has processed more than 35 bookings since launch, and scores 97 for performance on desktop with 100 for accessibility and best practices.",
    ],
    notes: [
      "35+ bookings since launch",
      "Lighthouse 97 performance (desktop), 100 accessibility, 100 best practices",
      "Next.js, TypeScript, Supabase, Stripe, Brevo",
    ],
  },
  {
    title: "An AI resume reviewer",
    org: "ResumeIQ, a personal project",
    href: "https://resume-iq-seven-teal.vercel.app/",
    linkText: "resume-iq-seven-teal.vercel.app",
    paragraphs: [
      "ResumeIQ is a product I designed and built on my own, from design to deployment, around an AI model. It takes a resume as a PDF, a DOCX or pasted text and returns an overall score, scores by category and line-by-line rewrites.",
      "I designed and built it in Next.js and TypeScript, with Supabase for email sign-in and saved reports and the Gemini API for the review itself. Reports can be exported as PDF.",
      "On mobile it scores 99 for performance, with the largest content painted in 0.9 seconds.",
    ],
    notes: [
      "Lighthouse 99 on mobile, 0.9s LCP",
      "Next.js, TypeScript, Tailwind CSS, Supabase, Gemini API",
    ],
    repo: "https://github.com/Sneakyorca/ResumeIQ",
  },
];

const experience = [
  {
    role: "Freelance full-stack developer",
    org: "BIM-GOLD Hair & Beauty Salon, Huddersfield, UK (remote)",
    dates: "Aug – Nov 2026",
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
  [
    "Frontend",
    "TypeScript, JavaScript, semantic HTML, CSS, React, Next.js, Tailwind CSS, Vite, Figma handoff",
  ],
  [
    "Performance and quality",
    "Core Web Vitals (LCP, CLS), Lighthouse, accessibility, responsive and cross-browser testing",
  ],
  [
    "Backend and data",
    "Supabase, PostgreSQL, SQL, Row-Level Security, Edge Functions (Deno), REST APIs, Gemini API",
  ],
  ["Payments and email", "Stripe (Checkout, Webhooks), Brevo, Resend"],
  ["Tools", "Git, GitHub, Vercel, SEO"],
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

const Hire = () => {
  useDocumentMeta();

  return (
    <div className="min-h-screen bg-background text-body text-[1.0625rem] leading-[1.75]">
      <a
        href="#letter"
        className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-background focus:px-3 focus:py-2 text-foreground ${focusRing}`}
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="mx-auto max-w-[58rem] px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <p className="font-display font-bold text-foreground tracking-[-0.01em] leading-none">
            <span className="sm:hidden">Abdulmaleek</span>
            <span className="hidden sm:inline">Abdulmaleek Odetunde</span>
          </p>
          <nav aria-label="Contact" className="flex items-center gap-4 sm:gap-6 t-small">
            <a href={CV} download className={textLink}>
              Download CV
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className={`bg-foreground text-background px-3.5 py-1.5 rounded-md font-medium hover:opacity-90 ${focusRing}`}
            >
              Email me
            </a>
          </nav>
        </div>
      </header>

      <main
        id="letter"
        className="mx-auto max-w-[58rem] px-5 sm:px-8 pt-10 md:pt-16 pb-24"
      >
        <a
          href="/"
          className={`t-small text-muted-foreground hover:text-foreground ${focusRing}`}
        >
          Back to main site
        </a>

        <h1 className="mt-10 md:mt-14 max-w-[36rem] font-bold text-[2rem] md:text-[2.75rem] leading-[1.08] tracking-[-0.03em]">
          I’m Abdulmaleek, a frontend developer looking for part‑time or
          contract work.
        </h1>

        <section aria-label="Introduction" className="mt-8 md:mt-10 space-y-10">
          <Passage
            notes={[
              "Lighthouse performance 96 to 99 across client sites",
              "100+ customer bookings across the platforms I built",
            ]}
          >
            <p>
              I build fast, accessible web apps in TypeScript, React and
              Next.js. Working as an independent contractor this year, I have
              owned four client projects end to end, from design through
              deployment and handover: booking and e-commerce platforms for
              two UK salons, a site for a Lagos cinematography studio, and a
              landing page for a trading-signals service. I care about the
              parts users never see, like database rules that stop
              double-bookings and payments that are confirmed on the server.
            </p>
          </Passage>
          <Passage>
            <p>
              I’m studying for a B.Sc. in Metallurgical and Materials
              Engineering at the University of Lagos until 2028, so I can give
              a team a few focused hours a week on a part-time or contract
              basis. I work remotely first, and hybrid in Lagos is possible. I
              can start within a month.
            </p>
          </Passage>
        </section>

        <section aria-labelledby="work-heading" className="mt-20 md:mt-24">
          <SectionHeading id="work-heading">Three things I’ve built</SectionHeading>
          <div className="space-y-16">
            {caseStudies.map((c) => (
              <article key={c.title} aria-labelledby={`cs-${c.linkText}`}>
                <h3
                  id={`cs-${c.linkText}`}
                  className="font-bold text-[1.25rem] leading-snug tracking-[-0.01em]"
                >
                  {c.title}
                </h3>
                <p className="t-small text-muted-foreground mb-4">{c.org}</p>
                <Passage notes={c.notes}>
                  {c.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                  <p>
                    See it live at{" "}
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={textLink}
                    >
                      {c.linkText}
                    </a>
                    {c.repo && (
                      <>
                        , or read{" "}
                        <a
                          href={c.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={textLink}
                        >
                          the code on GitHub
                        </a>
                      </>
                    )}
                    .
                  </p>
                </Passage>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="exp-heading" className="mt-20 md:mt-24 max-w-[36rem]">
          <SectionHeading id="exp-heading">Where I’ve worked</SectionHeading>
          <ul className="space-y-7">
            {experience.map((e) => (
              <li key={e.org}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-body font-semibold text-foreground text-[1.0625rem]">
                    {e.role}
                  </h3>
                  <p className="t-small text-muted-foreground tabular-nums">
                    {e.dates}
                  </p>
                </div>
                <p className="text-foreground/85">{e.org}</p>
                <p className="mt-1">{e.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="skills-heading" className="mt-20 md:mt-24 max-w-[36rem]">
          <SectionHeading id="skills-heading">What I work with</SectionHeading>
          <dl className="space-y-4">
            {skills.map(([group, list]) => (
              <div key={group}>
                <dt className="font-semibold text-foreground">{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="edu-heading" className="mt-20 md:mt-24 max-w-[36rem]">
          <SectionHeading id="edu-heading">Education</SectionHeading>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <p className="font-semibold text-foreground">University of Lagos</p>
            <p className="t-small text-muted-foreground">Expected Aug 2028</p>
          </div>
          <p>B.Sc. Metallurgical and Materials Engineering</p>
        </section>

        <section
          aria-labelledby="contact-heading"
          className="mt-20 md:mt-24 pt-10 border-t border-border max-w-[36rem]"
        >
          <h2 id="contact-heading" className="sr-only">
            Contact
          </h2>
          <p className="text-foreground text-[1.25rem] leading-relaxed">
            If you think I could help your team, email me and tell me a little
            about the role.
          </p>
          <ul className="mt-6 space-y-2">
            <li>
              <a href={`mailto:${EMAIL}`} className={`${textLink} break-all`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                GitHub
              </a>
            </li>
            <li>
              <a href={CV} download className={textLink}>
                Download CV (PDF)
              </a>
            </li>
          </ul>
          <p className="mt-12 t-small text-muted-foreground">
            Abdulmaleek Odetunde, Lagos, Nigeria
          </p>
        </section>
      </main>
    </div>
  );
};

export default Hire;
