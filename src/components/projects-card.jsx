import { useState } from "react";
import { ClipShot, PauseButton } from "./site-clip";
import { featured as projects } from "../data/projects";
import { useTilt } from "../hooks/useTilt";

const GITHUB_PATH =
  "M5.851 3.001c.214-.006.492.012.835.085c.384.081.848.23 1.399.483c.355.164.748.373 1.179.637a12.9 12.9 0 0 1 5.738 0a11 11 0 0 1 1.268-.677c.724-.325 1.294-.463 1.723-.51a3 3 0 0 1 .553-.01a2 2 0 0 1 .285.046l.013.004l.006.001l.003.001h.002s.001.001-.277.962l.278-.96a1 1 0 0 1 .638.558a5.22 5.22 0 0 1 .283 3.37c.928 1.21 1.297 2.77 1.21 4.244c-.097 1.673-.789 3.386-2.123 4.505c-.859.72-1.88 1.122-2.888 1.356c.168.483.237.995.201 1.506V21a1 1 0 1 1-2 0v-2.435q0-.04.004-.08c.02-.26-.015-.522-.106-.768a1.85 1.85 0 0 0-.425-.663a1 1 0 0 1 .601-1.7c1.329-.144 2.498-.45 3.328-1.146c.827-.694 1.34-1.845 1.412-3.09c.073-1.243-.302-2.43-1.05-3.197a1 1 0 0 1-.218-1.055a3.2 3.2 0 0 0 .146-1.794c-.198.05-.457.137-.781.282a10 10 0 0 0-1.363.762a1 1 0 0 1-.803.13a10.9 10.9 0 0 0-5.578 0a1 1 0 0 1-.803-.13a10 10 0 0 0-1.294-.73a5 5 0 0 0-.85-.314a3.2 3.2 0 0 0 .146 1.794a1 1 0 0 1-.218 1.055c-.706.725-1.08 1.82-1.058 2.992s.438 2.293 1.145 3.037c.837.88 2.12 1.25 3.615 1.432a1 1 0 0 1 .59 1.697a1.85 1.85 0 0 0-.422.655c-.09.244-.127.502-.109.759l.003.072V21a1 1 0 1 1-2 0v-.462c-.653.083-1.237.06-1.765-.06c-.864-.198-1.483-.634-1.957-1.096a8 8 0 0 1-.597-.664l-.16-.198a12 12 0 0 0-.29-.35c-.279-.32-.433-.412-.557-.442a1 1 0 1 1 .474-1.943c.746.182 1.244.673 1.59 1.07c.123.14.251.3.366.442l.125.154c.154.189.296.354.446.5c.288.28.593.482 1.006.576c.31.071.732.093 1.314-.01a3.8 3.8 0 0 1 .211-1.409c-1.185-.283-2.393-.793-3.332-1.78c-1.11-1.167-1.666-2.797-1.695-4.378c-.026-1.383.351-2.824 1.221-3.958a5.2 5.2 0 0 1 .283-3.371a1 1 0 0 1 .638-.559l.278.96l-.278-.96h.003l.004-.002l.008-.002l.018-.005a1 1 0 0 1 .137-.028a2 2 0 0 1 .271-.024";

const ARROW_PATH =
  "M12 2.25a.75.75 0 0 1 .75.75v16.19l6.22-6.22a.75.75 0 1 1 1.06 1.06l-7.5 7.5a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 1 1 1.06-1.06l6.22 6.22V3a.75.75 0 0 1 .75-.75Z";

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

/**
 * Case-study rows: a large screenshot beside the story, alternating sides.
 * The screenshot links to the live site; the text holds the details.
 */
// Screenshot link that tilts toward the pointer, with a soft light that
// follows it (see .tilt-shot in index.css).
const TiltLink = ({ children, ...props }) => {
  const ref = useTilt({ max: 5, ease: 0.12 });
  return (
    <a ref={ref} {...props}>
      {children}
      <span aria-hidden="true" className="tilt-glare" />
    </a>
  );
};

const ProjectCard = () => {
  const [paused, setPaused] = useState({});
  return (
    <>
      {projects.map((project, index) => {
        const flip = index % 2 === 1;
        return (
          <article
            key={project.id}
            className="deck-card reveal group grid items-center gap-8 lg:gap-14 lg:grid-cols-[1.6fr_1fr]"
            style={{ "--i": index }}
            data-reveal-delay="0.05s"
          >
            {/* Live-site clip in a minimal browser frame */}
            <div className={`relative ${flip ? "lg:order-2" : ""}`}>
              <TiltLink
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${hostOf(project.link)}, open ${project.title} live site`}
                data-cursor="Visit site"
                className="tilt-shot block rounded-md border bg-card p-2.5 md:p-3 shadow-[0_30px_60px_-35px_rgb(0_0_0/0.35)]"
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
                    <ClipShot project={project} paused={!!paused[project.id]} />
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
              </TiltLink>
              {project.clip && (
                <PauseButton
                  paused={!!paused[project.id]}
                  title={project.title}
                  onToggle={() =>
                    setPaused((p) => ({ ...p, [project.id]: !p[project.id] }))
                  }
                />
              )}
            </div>

            <div className={flip ? "lg:order-1" : ""}>
              <div className="mb-5 flex items-center gap-3 t-meta text-muted-foreground">
                <span className="text-foreground">
                  {String(project.id).padStart(2, "0")}
                </span>
                <span className="h-px w-6 bg-border" />
                <span>{project.projectType}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <h3 className="font-display font-bold text-foreground text-[clamp(2rem,1.5rem+1.8vw,3rem)] leading-none tracking-tight mb-3">
                {project.title}
              </h3>
              <p className="flex items-center gap-2 t-small text-muted-foreground mb-6">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ background: project.accent }}
                />
                {project.tagline}
              </p>

              <p className="t-lead text-foreground/85 mb-6 max-w-xl">
                {project.summary}
              </p>

              {/* The outcome, set large: the line a visitor should remember */}
              {project.result && (
                <p className="font-display font-semibold text-foreground text-xl md:text-[1.5rem] leading-snug tracking-tight border-l-2 border-primary pl-4 mb-7 max-w-xl">
                  {project.result}
                </p>
              )}

              <ul className="mb-7 space-y-2.5 t-small max-w-xl">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.65em] h-px w-3 shrink-0 bg-primary"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {project.metrics?.length > 0 && (
                <div className="mb-7">
                  <dl className="flex flex-wrap gap-2">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-sm border bg-card px-4 py-2.5 flex flex-col-reverse min-w-[6.5rem]"
                      >
                        <dt className="t-meta text-muted-foreground">
                          {m.label}
                        </dt>
                        <dd className="font-display text-2xl font-bold text-foreground leading-none mb-1.5">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {project.metricsSource && (
                    <p className="t-meta text-muted-foreground mt-2.5">
                      {project.metricsSource}
                    </p>
                  )}
                </div>
              )}

              <ul
                className="flex gap-1.5 flex-wrap mb-7"
                aria-label="Tech stack"
              >
                {project.stack.map((stack) => (
                  <li key={stack} className="badge">
                    {stack}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-5">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 font-display font-semibold text-foreground"
                >
                  <span className="underline decoration-primary/50 decoration-2 underline-offset-[6px] group-hover/link:decoration-primary transition-colors">
                    Visit site
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    className="size-3.5 rotate-225 text-primary transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d={ARROW_PATH}
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    className="inline-flex p-2.5 rounded-sm bg-secondary hover:bg-foreground hover:text-background transition-colors duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-3.5"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d={GITHUB_PATH}
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
};
export default ProjectCard;
