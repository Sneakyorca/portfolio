import { services } from "../data/content";
import { bySlug } from "../data/projects";

const Marker = () => (
  <span
    aria-hidden="true"
    className="mt-[0.7em] h-px w-3 shrink-0 bg-primary"
  />
);

// "See it live" shows the real sites, not just their names. `slugs` are
// project slugs from src/data/projects.json.
const Examples = ({ slugs, large = false }) => {
  const found = slugs.map(bySlug).filter(Boolean);
  return (
    <div className="mt-auto pt-5 border-t border-border">
      <p className="t-meta text-muted-foreground mb-3">See it live</p>
      <ul className="flex flex-wrap gap-3">
        {found.map((p) => (
          <li key={p.title}>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visit site"
              className="group/ex block"
            >
              <span
                className={`block overflow-hidden rounded-sm border border-border bg-background ${
                  large ? "w-48 md:w-56" : "w-36 md:w-40"
                }`}
              >
                <img
                  src={p.image}
                  alt=""
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="block w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover/ex:scale-105"
                />
              </span>
              <span className="mt-2 block t-meta text-foreground group-hover/ex:text-primary transition-colors">
                {p.title} ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Services = () => {
  const [lead, ...rest] = services;

  return (
    <section id="services" className="section">
      <div className="mb-14 max-w-3xl">
        <p className="title fade-in">Services</p>
        <h2 className="fade-in-up t-h2" data-reveal-delay="0.06s">
          What I build
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-3">
        {/* Lead tile: the offer with the most to it */}
        <article className="reveal flex flex-col rounded-md border bg-card p-8 md:p-10 lg:row-span-3">
          <p className="t-meta text-muted-foreground mb-6">{lead.for}</p>
          <h3 className="font-display font-bold text-foreground text-[clamp(2rem,1.5rem+1.8vw,3rem)] leading-none tracking-tight mb-5">
            {lead.title}
          </h3>
          <p className="t-lead mb-8 max-w-md">{lead.summary}</p>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-10">
            {lead.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <Marker />
                {item}
              </li>
            ))}
          </ul>
          <Examples slugs={lead.examples} large />
        </article>

        {rest.map((service, i) => (
          <article
            key={service.title}
            className="reveal flex flex-col gap-5 rounded-md border bg-card p-6 md:p-7 sm:flex-row sm:items-start"
            data-reveal-delay={`${0.06 * (i + 1)}s`}
          >
            <div className="flex-1">
              <h3 className="t-h4 mb-1">{service.title}</h3>
              <p className="t-meta text-muted-foreground mb-3">{service.for}</p>
              <p className="t-small">{service.summary}</p>
            </div>
            <div className="sm:w-40 md:w-44 shrink-0 [&>div]:mt-0 [&>div]:pt-0 [&>div]:border-0">
              <Examples slugs={service.examples} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
