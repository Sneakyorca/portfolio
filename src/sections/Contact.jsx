import { useState } from "react";
import EnquiryForm from "../components/enquiry-form";
import WhatsAppIcon from "../components/whatsapp-icon";
import { EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "../data/content";

const inlineLink =
  "text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

const socials = [
  {
    link: "https://github.com/Sneakyorca",
    platform: "GitHub",
    username: "@sneakyorca",
    id: 1,
  },
  {
    link: "https://linkedin.com/in/abdulmaleek-odetunde-95b00a366",
    platform: "LinkedIn",
    username: "abdulmaleekodetunde",
    id: 2,
  },
  {
    link: "https://x.com/sneakyorca",
    platform: "X",
    username: "@sneakyorca",
    id: 3,
  },
];

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="t-meta shrink-0 px-3 py-2 rounded-sm border text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
};

const Contact = () => {
  return (
    // Full-bleed coral band: the page ends on its call to action.
    <section id="contact" className="bg-[hsl(12_62%_46%)]">
      <div className="w-full max-w-[90rem] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-16 md:py-24">
      {/* A dark island: the dark theme tokens apply inside it in both modes */}
      <div className="dark rounded-md border border-border bg-background text-body px-6 py-12 sm:px-10 md:p-14 lg:p-16 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)]">
        <p className="title fade-in">Contact</p>
        <h2 className="fade-in-up t-display mb-12" data-reveal-delay="0.06s">
          Let&apos;s build
          <br />
          your site<span className="text-primary">.</span>
        </h2>

        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="reveal" data-reveal-delay="0.12s">
            <p className="t-lead max-w-md mb-10">
              Tell me about your business and what you need. The quickest way to
              reach me is WhatsApp.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-md border bg-card p-5 mb-8 hover:border-[#25D366]/60 transition-colors"
            >
              <span className="grid place-items-center size-12 shrink-0 rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="size-6" />
              </span>
              <span className="flex flex-col">
                <span className="t-h4">Chat on WhatsApp</span>
                <span className="t-small text-muted-foreground">
                  {WHATSAPP_DISPLAY}
                </span>
              </span>
            </a>

            <p className="muted-text mb-3">Or email</p>
            <div className="flex items-center gap-4 flex-wrap mb-10">
              <a
                href={`mailto:${EMAIL}`}
                className="font-display font-bold text-foreground text-[clamp(1.125rem,0.95rem+0.8vw,1.5rem)] leading-tight tracking-tight break-normal underline decoration-primary/40 decoration-2 underline-offset-[0.2em] hover:decoration-primary transition-colors"
              >
                {EMAIL.split("@")[0]}
                <wbr />@{EMAIL.split("@")[1]}
              </a>
              <CopyEmail />
            </div>

            <ul className="flex flex-col border-t border-border mb-8">
              {socials.map((info) => (
                <li key={info.id}>
                  <Socials info={info} />
                </li>
              ))}
            </ul>

            <p className="t-small">
              Based in{" "}
              <span className="font-semibold text-foreground">
                Lagos, Nigeria
              </span>
              , working remotely with clients anywhere in the world.
            </p>
            <p className="t-small mt-2">
              Also open to part-time or contract frontend roles.{" "}
              <a href="/hire" className={inlineLink}>
                Read my page for employers
              </a>
              ,{" "}
              <a
                href="https://linkedin.com/in/abdulmaleek-odetunde-95b00a366"
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                find me on LinkedIn
              </a>{" "}
              or{" "}
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent("Frontend role")}`}
                className={inlineLink}
              >
                email me
              </a>
              .
            </p>
          </div>

          <div className="slide-in-right" data-reveal-delay="0.18s">
            <EnquiryForm />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
const Socials = ({ info }) => {
  const delay = `${0.06 * info.id}s`;

  return (
    <a
      href={info.link}
      target={info.link.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={`${info.platform}: ${info.username}`}
      className="reveal flex justify-between items-center py-5 border-b border-border group"
      data-reveal-delay={delay}
    >
      <span className="inline-block p-3 rounded-sm bg-secondary/50 mr-4 text-gray-500 dark:text-gray-400 group-hover:bg-primary/10 group-hover:text-primary group-active:bg-primary/10 group-active:text-primary transition-all duration-300">
        {info.id == 1 ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-4"
          >
            <path
              fillRule="evenodd"
              d="M5.851 3.001c.214-.006.492.012.835.085c.384.081.848.23 1.399.483c.355.164.748.373 1.179.637a12.9 12.9 0 0 1 5.738 0a11 11 0 0 1 1.268-.677c.724-.325 1.294-.463 1.723-.51a3 3 0 0 1 .553-.01a2 2 0 0 1 .285.046l.013.004l.006.001l.003.001h.002s.001.001-.277.962l.278-.96a1 1 0 0 1 .638.558a5.22 5.22 0 0 1 .283 3.37c.928 1.21 1.297 2.77 1.21 4.244c-.097 1.673-.789 3.386-2.123 4.505c-.859.72-1.88 1.122-2.888 1.356c.168.483.237.995.201 1.506V21a1 1 0 1 1-2 0v-2.435q0-.04.004-.08c.02-.26-.015-.522-.106-.768a1.85 1.85 0 0 0-.425-.663a1 1 0 0 1 .601-1.7c1.329-.144 2.498-.45 3.328-1.146c.827-.694 1.34-1.845 1.412-3.09c.073-1.243-.302-2.43-1.05-3.197a1 1 0 0 1-.218-1.055a3.2 3.2 0 0 0 .146-1.794c-.198.05-.457.137-.781.282a10 10 0 0 0-1.363.762a1 1 0 0 1-.803.13a10.9 10.9 0 0 0-5.578 0a1 1 0 0 1-.803-.13a10 10 0 0 0-1.294-.73a5 5 0 0 0-.85-.314a3.2 3.2 0 0 0 .146 1.794a1 1 0 0 1-.218 1.055c-.706.725-1.08 1.82-1.058 2.992s.438 2.293 1.145 3.037c.837.88 2.12 1.25 3.615 1.432a1 1 0 0 1 .59 1.697a1.85 1.85 0 0 0-.422.655c-.09.244-.127.502-.109.759l.003.072V21a1 1 0 1 1-2 0v-.462c-.653.083-1.237.06-1.765-.06c-.864-.198-1.483-.634-1.957-1.096a8 8 0 0 1-.597-.664l-.16-.198a12 12 0 0 0-.29-.35c-.279-.32-.433-.412-.557-.442a1 1 0 1 1 .474-1.943c.746.182 1.244.673 1.59 1.07c.123.14.251.3.366.442l.125.154c.154.189.296.354.446.5c.288.28.593.482 1.006.576c.31.071.732.093 1.314-.01a3.8 3.8 0 0 1 .211-1.409c-1.185-.283-2.393-.793-3.332-1.78c-1.11-1.167-1.666-2.797-1.695-4.378c-.026-1.383.351-2.824 1.221-3.958a5.2 5.2 0 0 1 .283-3.371a1 1 0 0 1 .638-.559l.278.96l-.278-.96h.003l.004-.002l.008-.002l.018-.005a1 1 0 0 1 .137-.028a2 2 0 0 1 .271-.024"
              clipRule="evenodd"
            />
          </svg>
        ) : info.id == 2 ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 1 }}
          >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        ) : info.id == 3 ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            className="bi bi-twitter-x size-3.5"
            viewBox="0 0 16 16"
          >
            <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="size-4"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 1 }}
          >
            <path
              fill="none"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        )}
      </span>
      <div className="flex flex-col mr-auto">
        <span className="t-h4">{info.platform}</span>
        <span className="t-small text-muted-foreground">{info.username}</span>
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.5"
        className="size-3.5 opacity-50 inline-block rotate-225 justify-self-end group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-active:-translate-y-0.5 group-active:translate-x-0.5 transition-all duration-300 group-hover:text-primary group-hover:opacity-100 group-active:text-primary group-active:opacity-100"
      >
        <path
          fillRule="evenodd"
          d="M12 2.25a.75.75 0 0 1 .75.75v16.19l6.22-6.22a.75.75 0 1 1 1.06 1.06l-7.5 7.5a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 1 1 1.06-1.06l6.22 6.22V3a.75.75 0 0 1 .75-.75Z"
          clipRule="evenodd"
        />
      </svg>
    </a>
  );
};
export default Contact;
