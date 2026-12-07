import { services } from "../data/content";

const Marker = () => (
  <span
    aria-hidden="true"
    className="mt-[0.7em] h-px w-3 shrink-0 bg-primary"
  />
);

const Services = () => {
  const [lead, ...rest] = services;

  return (
    <section id="services" className="section">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
        <div>
          <p className="title fade-in">Services</p>
          <h2 className="fade-in-up t-h2" data-reveal-delay="0.06s">
            What I build
          </h2>
        </div>
        <p
          className="fade-in t-lead max-w-md lg:text-right"
          data-reveal-delay="0.12s"
        >
          Websites for small businesses that want more bookings and enquiries,
          without paying a platform for every customer.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-3">
        {/* Lead tile: the offer with the most to it */}
        <article className="reveal flex flex-col rounded-2xl border bg-card p-8 md:p-10 lg:row-span-3">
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
          <p className="mt-auto t-meta text-muted-foreground border-t border-border pt-5">
            See it in: <span className="text-foreground">{lead.example}</span>
          </p>
        </article>

        {rest.map((service, i) => (
          <article
            key={service.title}
            className="reveal flex flex-col rounded-2xl border bg-card p-6 md:p-7"
            data-reveal-delay={`${0.06 * (i + 1)}s`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
              <h3 className="t-h4">{service.title}</h3>
              <p className="t-meta text-muted-foreground">{service.for}</p>
            </div>
            <p className="t-small mb-4">{service.summary}</p>
            <p className="mt-auto t-meta text-muted-foreground">
              See it in:{" "}
              <span className="text-foreground">{service.example}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
