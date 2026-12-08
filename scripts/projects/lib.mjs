// Shared helpers for the project scripts (see PROJECTS.md).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("../..", import.meta.url));
export const DATA = path.join(ROOT, "src/data/projects.json");
export const ASSETS = path.join(ROOT, "public/assets");
export const MEDIA = path.join(ROOT, "public/media");
export const SECTIONS = ["featured", "more", "products"];

export const load = () => JSON.parse(fs.readFileSync(DATA, "utf8"));
export const save = (data) =>
  fs.writeFileSync(DATA, JSON.stringify(data, null, 2) + "\n");

export const find = (data, slug) => {
  for (const section of SECTIONS) {
    const i = data[section].findIndex((p) => p.slug === slug);
    if (i !== -1) return { section, index: i, project: data[section][i] };
  }
  return null;
};

export const slugify = (s) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "").slice(0, 40);

export const imagePath = (slug) => path.join(ASSETS, `${slug}.webp`);
export const clipPath = (slug) => path.join(MEDIA, `${slug}.mp4`);
export const posterPath = (slug) => path.join(MEDIA, `${slug}.webp`);

// Plain-language output: green tick, yellow warning, red cross.
const c = (n) => (s) => (process.stdout.isTTY ? `\x1b[${n}m${s}\x1b[0m` : s);
export const green = c(32);
export const yellow = c(33);
export const red = c(31);
export const dim = c(2);

export const die = (msg) => {
  console.error(red(`✗ ${msg}`));
  process.exit(1);
};

// A Chromium browser for screenshots and clips. Set BROWSER_PATH to override.
export const findBrowser = () => {
  const candidates = [
    process.env.BROWSER_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p)) || null;
};

export const hasFfmpeg = () =>
  spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).status === 0;

export const ffmpeg = (args) => {
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...args], {
    stdio: "inherit",
  });
  if (r.status !== 0) throw new Error("ffmpeg failed (see the message above).");
};
