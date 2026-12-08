// Captures a live site: a still screenshot (1200×750 WebP) and, optionally,
// a 7-second scroll-through clip (960×600 MP4 + poster) that loops cleanly.
// Drives a headless Chrome or Edge over the DevTools protocol; no packages.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { ffmpeg, findBrowser, dim } from "./lib.mjs";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const W = 1200;
const H = 750;

const launch = async () => {
  const browser = findBrowser();
  if (!browser)
    throw new Error("No Chrome or Edge found. Install one, or set BROWSER_PATH to its .exe.");
  const port = 9300 + Math.floor(Math.random() * 500);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-capture-"));
  const proc = spawn(
    browser,
    [
      "--headless=new",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      "--hide-scrollbars",
      "--mute-audio",
      "--no-first-run",
      "--no-default-browser-check",
      // GitHub's Linux runners need this to start Chrome.
      ...(process.env.CI ? ["--no-sandbox"] : []),
      `--window-size=${W},${H}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  let targets;
  for (let i = 0; i < 60 && !targets; i++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    } catch {
      await sleep(250);
    }
  }
  if (!targets) {
    proc.kill();
    throw new Error("The browser did not start.");
  }
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res) => {
      const n = ++id;
      pending.set(n, res);
      ws.send(JSON.stringify({ id: n, method, params }));
    });
  const ev = async (expression) =>
    (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }))
      .result?.result?.value;
  const close = () => {
    try {
      ws.close();
    } catch {
      /* already closed */
    }
    proc.kill();
    setTimeout(() => fs.rmSync(profile, { recursive: true, force: true }), 1500);
  };
  return { send, ev, close };
};

const shot = async (send, format = "jpeg") => {
  const s = await send("Page.captureScreenshot", { format, quality: format === "png" ? undefined : 92 });
  if (!s.result) throw new Error("Screenshot failed: " + JSON.stringify(s.error));
  return Buffer.from(s.result.data, "base64");
};

/**
 * @param {string} url       live site
 * @param {object} out       { image, clip, poster } output paths (clip optional)
 * @param {number} waitSecs  how long to let the page settle before capturing
 */
export const capture = async (url, out, waitSecs = 7) => {
  const { send, ev, close } = await launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-frames-"));
  try {
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await send("Page.enable");
    console.log(dim(`  opening ${url} …`));
    const nav = await send("Page.navigate", { url });
    if (nav.result?.errorText) throw new Error(`${url} did not load (${nav.result.errorText})`);
    await sleep(waitSecs * 1000);
    // Close promo popups. Never accepts cookie or consent dialogs.
    await ev(`[...document.querySelectorAll("button,a,[role=button]")].filter(b=>/^(maybe later|no thanks|not now|close|dismiss|reject all|decline|×|✕)$/i.test(b.textContent.trim())||/^close/i.test(b.getAttribute("aria-label")||"")).forEach(b=>{try{b.click()}catch{}}); 1`);
    await sleep(800);
    await ev(`document.documentElement.style.scrollBehavior="auto"; document.body.style.scrollBehavior="auto"; 1`);
    // Walk the page once so lazy images and scroll animations have played.
    const full = await ev(`Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)`);
    const travel = Math.max(0, Math.min(full - H, 3200));
    for (let y = 0; y <= travel; y += 400) {
      await ev(`scrollTo(0, ${y}); 1`);
      await sleep(250);
    }
    await ev(`scrollTo(0, 0); 1`);
    await sleep(1500);

    // Still screenshot of the top of the page.
    const top = path.join(tmp, "top.png");
    fs.writeFileSync(top, await shot(send, "png"));
    ffmpeg(["-i", top, "-c:v", "libwebp", "-quality", "80", out.image]);
    console.log(`  saved ${path.relative(process.cwd(), out.image)}`);

    if (!out.clip) return;

    // Scroll-through: set the position per frame, then screenshot, so the
    // clip is smooth however slow the capture is. 24 fps, 7 s: hold the
    // top, ease down, hold, ease back up so it loops without a cut.
    console.log(dim("  recording the scroll-through (about a minute) …"));
    const FPS = 24;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const seg = [
      [0.5, () => 0],
      [4.8, (t) => ease(t) * travel],
      [0.6, () => travel],
      [1.1, (t) => (1 - ease(t)) * travel],
    ];
    let n = 0;
    for (const [dur, fn] of seg) {
      const frames = Math.round(dur * FPS);
      for (let i = 0; i < frames; i++) {
        const y = Math.round(fn(frames > 1 ? i / (frames - 1) : 0));
        await ev(`scrollTo(0, ${y}); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
        fs.writeFileSync(path.join(tmp, `f${String(n++).padStart(4, "0")}.jpg`), await shot(send));
      }
    }
    // H.264 only: some Chromium builds stall on VP9 WebM in a <video>.
    ffmpeg([
      "-framerate", String(FPS), "-i", path.join(tmp, "f%04d.jpg"),
      "-vf", "scale=960:600:flags=lanczos", "-c:v", "libx264", "-preset", "slow",
      "-crf", "32", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", out.clip,
    ]);
    ffmpeg([
      "-i", path.join(tmp, "f0000.jpg"), "-vf", "scale=960:600:flags=lanczos",
      "-c:v", "libwebp", "-quality", "78", out.poster,
    ]);
    const kb = (f) => Math.round(fs.statSync(f).size / 1024);
    console.log(`  saved ${path.relative(process.cwd(), out.clip)} (${kb(out.clip)} KB) and its poster`);
  } finally {
    close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
};
