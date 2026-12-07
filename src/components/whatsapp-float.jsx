import { useEffect, useState } from "react";
import WhatsAppIcon from "./whatsapp-icon";
import { WHATSAPP_URL } from "../data/content";

/**
 * After the hero, keeps the next step one tap away:
 * - phones: a slim action bar fixed to the bottom (WhatsApp + Start a project)
 * - larger screens: a floating WhatsApp button
 * Both hide while the Contact section is on screen, so they never cover the form.
 */
const WhatsAppFloat = () => {
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contact");
    let observer;
    if (contact) {
      observer = new IntersectionObserver(
        ([entry]) => setContactVisible(entry.isIntersecting),
        { rootMargin: "0px 0px -20% 0px" },
      );
      observer.observe(contact);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const shown = pastHero && !contactVisible;
  const hiddenProps = { tabIndex: shown ? 0 : -1, "aria-hidden": !shown };

  return (
    <>
      {/* Phones: bottom action bar */}
      <div
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-md px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 ease-out ${
          shown ? "translate-y-0" : "translate-y-full"
        }`}
        aria-hidden={!shown}
      >
        <div className="grid grid-cols-2 gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            {...hiddenProps}
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-display font-semibold text-white"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
          <a
            href="#contact"
            {...hiddenProps}
            className="flex items-center justify-center rounded-full bg-primary py-3 font-display font-semibold text-primary-foreground dark:text-background"
          >
            Start a project
          </a>
        </div>
      </div>

      {/* Larger screens: floating WhatsApp button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        {...hiddenProps}
        className={`hidden md:flex group fixed z-40 right-8 bottom-8 items-center gap-2 rounded-full bg-[#25D366] text-white p-3.5 pr-5 shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition-all duration-500 ease-out hover:scale-105 ${
          shown
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
      >
        <WhatsAppIcon className="size-6" />
        <span className="font-display font-semibold text-sm">
          Chat on WhatsApp
        </span>
      </a>
    </>
  );
};

export default WhatsAppFloat;
