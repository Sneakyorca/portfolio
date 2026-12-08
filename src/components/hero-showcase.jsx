import { useEffect } from "react";
import { heroStack } from "../data/projects";
import { useTilt } from "../hooks/useTilt";

// Resting and spread-out positions for up to four stacked screenshots.
// x/y are % of the card's own size; r is rotation. Index 0 is in front.
const POSES = [
  { x: "8%", y: "26%", r: "-1deg", sx: "-4%", sy: "36%", sr: "-3deg" },
  { x: "-4%", y: "6%", r: "-7deg", sx: "-18%", sy: "0%", sr: "-10deg" },
  { x: "22%", y: "2%", r: "6deg", sx: "34%", sy: "-6%", sr: "9deg" },
  { x: "10%", y: "-14%", r: "1deg", sx: "12%", sy: "-30%", sr: "3deg" },
];

// Where each card flies as the visitor scrolls past the hero (x, y, depth, spin).
const SCATTER = [
  // All up, right and toward the viewer, so nothing flies over the headline.
  { dx: "140px", dy: "-40px", dz: "300px", dry: "-14deg" },
  { dx: "60px", dy: "-280px", dz: "120px", dry: "18deg" },
  { dx: "340px", dy: "-60px", dz: "60px", dry: "-22deg" },
  { dx: "240px", dy: "-320px", dz: "-160px", dry: "12deg" },
];

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

/**
 * A fanned stack of real project screenshots for the hero. Hovering the
 * stack spreads the cards; hovering a card straightens and lifts it.
 * Each card links to the live project.
 */
const HeroShowcase = () => {
  // The whole stack tilts toward the pointer; cards sit at different depths
  // (--z), so they separate in parallax as it turns.
  const tiltRef = useTilt({ max: 9, ease: 0.1 });

  // Scroll scatter: --s goes 0 → 1 as the stack moves from a quarter of the
  // way down the screen to off the top, so it works wherever the stack sits.
  useEffect(() => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const s = Math.min(Math.max((vh * 0.25 - r.top) / (vh * 0.6), 0), 1);
      el.style.setProperty("--s", s.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [tiltRef]);
  // Order comes from "heroStack" in src/data/projects.json, front card first.
  const shown = heroStack.slice(0, POSES.length);
  return (
    <div ref={tiltRef} className="showcase-stage">
    <div className="showcase relative w-full max-w-[34rem] mx-auto aspect-[5/4]">
      {shown.map((project, i) => {
        const pose = POSES[i];
        return (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${hostOf(project.link)}, open ${project.title} live site`}
            data-cursor="Visit site"
            className="showcase-card absolute left-0 top-[12%] w-[78%] rounded-md overflow-hidden border border-border bg-card focus-visible:outline-2 focus-visible:outline-primary"
            style={{
              zIndex: shown.length - i,
              "--x": pose.x,
              "--y": pose.y,
              "--r": pose.r,
              "--sx": pose.sx,
              "--sy": pose.sy,
              "--sr": pose.sr,
              "--z": `${(shown.length - 1 - i) * 38}px`,
              "--n": shown.length - 1 - i,
              "--dx": SCATTER[i].dx,
              "--dy": SCATTER[i].dy,
              "--dz": SCATTER[i].dz,
              "--dry": SCATTER[i].dry,
            }}
          >
            <span className="flex items-center gap-1.5 px-3 h-6 border-b border-border bg-background/70">
              <span className="size-1.5 rounded-full bg-foreground/20" />
              <span className="size-1.5 rounded-full bg-foreground/20" />
              <span className="size-1.5 rounded-full bg-foreground/20" />
              <span className="ml-2 font-mono text-[0.625rem] text-muted-foreground truncate">
                {hostOf(project.link)}
              </span>
            </span>
            <img
              src={project.image}
              alt=""
              width={1200}
              height={750}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className="block w-full aspect-[16/10] object-cover object-top"
            />
            <span className="showcase-label absolute left-3 bottom-3 t-meta px-2 py-1 rounded-sm bg-background/90 text-foreground">
              {String(project.id).padStart(2, "0")} {project.title}
            </span>
          </a>
        );
      })}
    </div>
    </div>
  );
};

export default HeroShowcase;
