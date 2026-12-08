import fs from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The intro reel in index.html plays the hero stack back to front, so the
// last slide is the hero's front card and lands on it. Built from
// "heroStack" in src/data/projects.json, so it always matches the hero.
const introSlides = () => ({
  name: "intro-slides",
  transformIndexHtml(html) {
    const data = JSON.parse(
      fs.readFileSync(new URL("./src/data/projects.json", import.meta.url), "utf8"),
    );
    const stack = data.heroStack
      .map((slug) => data.featured.find((p) => p.slug === slug && !p.hidden))
      .filter(Boolean)
      .slice(0, 4)
      .reverse();
    const slides = stack
      .map((p, i) => {
        const host = new URL(p.link).host;
        const delay = i === 0 ? "" : ` style="animation-delay: ${(0.3 + (i - 1) * 0.25).toFixed(2)}s"`;
        return `        <span class="intro-slide"${delay}><span class="intro-bar"><b></b><b></b><b></b><span>${host}</span></span><img src="/assets/${p.slug}.webp" alt="" width="1200" height="750" /></span>`;
      })
      .join("\n");
    return html.replace(/[ \t]*<!-- intro-slides:[^>]*-->/, slides);
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [introSlides(), react(), tailwindcss()],
});
