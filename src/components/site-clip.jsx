import { useEffect, useRef, useState } from "react";

// Scroll-through clip of the live site. Loads nothing until the card is on
// screen (preload="none"), plays only while visible, and never plays for
// reduced motion or data saver: those visitors keep the still poster.
const canAutoplay = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  !navigator.connection?.saveData;

export const ClipShot = ({ project, paused }) => {
  const ref = useRef(null);
  // The poster is fetched only once the card is near, like a lazy image.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const video = ref.current;
    if (!video || !canAutoplay()) return;
    let visible = false;
    const sync = () => {
      if (visible && !paused) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    sync();
    return () => io.disconnect();
  }, [paused]);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      muted
      loop
      playsInline
      preload="none"
      poster={near ? `${project.clip}.webp` : undefined}
      width={960}
      height={600}
      className="block w-full aspect-[16/10] object-cover object-top bg-background"
    >
      {/* H.264 only: some Chromium builds stalled on the VP9 WebM. */}
      <source src={`${project.clip}.mp4`} type="video/mp4" />
    </video>
  );
};

// Moving content that loops needs a pause control (WCAG 2.2.2).
// Hidden when the clip never plays (reduced motion, data saver). Decided in
// an effect, not during render, so the pre-rendered HTML hydrates cleanly.
export const PauseButton = ({ paused, onToggle, title }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && !canAutoplay()) ref.current.hidden = true;
  }, []);
  return (
  <button
    ref={ref}
    type="button"
    onClick={onToggle}
    aria-pressed={paused}
    aria-label={`${paused ? "Play" : "Pause"} ${title} preview`}
    className="absolute right-5 bottom-5 md:right-6 md:bottom-6 z-10 grid place-items-center size-9 rounded-sm bg-background/85 text-foreground border border-border backdrop-blur-sm opacity-80 hover:opacity-100 transition-opacity cursor-pointer motion-reduce:hidden"
  >
    {paused ? (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-3.5 translate-x-px"
        aria-hidden="true"
      >
        <path d="M7 4.5v15l12-7.5z" />
      </svg>
    ) : (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-3.5"
        aria-hidden="true"
      >
        <path d="M6.5 4h4v16h-4zM13.5 4h4v16h-4z" />
      </svg>
    )}
  </button>
  );
};
