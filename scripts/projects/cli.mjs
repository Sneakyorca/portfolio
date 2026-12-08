// Add and manage the projects shown on the site. Run `npm run project` for
// the list of commands, and see PROJECTS.md for the full guide.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";
import {
  ROOT, SECTIONS, load, save, find, slugify, imagePath, clipPath, posterPath,
  green, yellow, red, dim, die, findBrowser, hasFfmpeg,
} from "./lib.mjs";
import { capture } from "./capture.mjs";

const SECTION_NAMES = {
  featured: "Featured case study (big row with screenshot and clip)",
  more: 'Short entry in "More client work"',
  products: `Card in "Products I've launched"`,
};

const [cmd, ...args] = process.argv.slice(2);

// Line-by-line prompts that also work when answers are piped in: lines are
// queued as they arrive, so none are lost between questions.
const prompter = () => {
  const rl = createInterface({ input: process.stdin, terminal: false });
  const queue = [];
  const waiting = [];
  let closed = false;
  rl.on("line", (l) => (waiting.length ? waiting.shift()(l) : queue.push(l)));
  rl.on("close", () => {
    closed = true;
    while (waiting.length) waiting.shift()("");
  });
  return {
    question: (q) => {
      process.stdout.write(q);
      if (queue.length) return Promise.resolve(queue.shift());
      if (closed) return Promise.resolve("");
      return new Promise((r) => waiting.push(r));
    },
    close: () => rl.close(),
    get ended() {
      return closed && !queue.length;
    },
  };
};
const rel = (p) => path.relative(ROOT, p).replaceAll("\\", "/");

const needSlug = (data, slug) => {
  if (!slug) die("Give the project's slug, e.g.  npm run project:hide -- bimgold");
  const hit = find(data, slug);
  if (!hit) die(`No project with slug "${slug}". Run  npm run project:list  to see them.`);
  return hit;
};

// ---------------------------------------------------------------- check
const check = async ({ quiet = false } = {}) => {
  const data = load();
  const errors = [];
  const warnings = [];
  const isUrl = (s) => /^https?:\/\/\S+$/.test(s || "");
  const nonEmpty = (s) => typeof s === "string" && s.trim().length > 0;
  const seen = new Set();

  const REQUIRED = {
    featured: ["title", "tagline", "summary", "highlights", "link", "year", "stack", "projectType", "result"],
    more: ["title", "tagline", "summary", "link", "stack", "projectType"],
    products: ["title", "summary", "link", "stack"],
  };

  for (const section of SECTIONS) {
    if (!Array.isArray(data[section])) {
      errors.push(`"${section}" must be a list [ … ].`);
      continue;
    }
    data[section].forEach((p, i) => {
      const where = `${section} #${i + 1} (${p.slug || p.title || "no slug"})`;
      if (!/^[a-z0-9-]+$/.test(p.slug || ""))
        errors.push(`${where}: "slug" must be lowercase letters, numbers or dashes.`);
      else if (seen.has(p.slug)) errors.push(`${where}: slug "${p.slug}" is used twice.`);
      seen.add(p.slug);

      for (const field of REQUIRED[section]) {
        const v = p[field];
        const ok = Array.isArray(v) ? v.length > 0 && v.every(nonEmpty) : nonEmpty(v);
        if (!ok) errors.push(`${where}: "${field}" is missing or empty.`);
      }
      if (p.link && !isUrl(p.link)) errors.push(`${where}: "link" must start with https://`);
      if (p.repo && !isUrl(p.repo)) errors.push(`${where}: "repo" must start with https://`);
      if (p.metrics) {
        if (!Array.isArray(p.metrics) || p.metrics.some((m) => !nonEmpty(m.value) || !nonEmpty(m.label)))
          errors.push(`${where}: each metric needs a "value" and a "label".`);
        else if (!p.metricsSource)
          warnings.push(`${where}: has metrics but no "metricsSource" saying where they come from.`);
      }
      if (p.hidden) return; // hidden entries don't need media
      if (section !== "more" && !p.image && !fs.existsSync(imagePath(p.slug)))
        errors.push(`${where}: screenshot ${rel(imagePath(p.slug))} is missing. The GitHub robot adds it after you push, or run  npm run project:media -- ${p.slug}`);
      if (p.clip && (!fs.existsSync(clipPath(p.slug)) || !fs.existsSync(posterPath(p.slug))))
        errors.push(`${where}: "clip" is true but ${rel(clipPath(p.slug))} or its poster is missing. The GitHub robot adds it after you push, or run  npm run project:media -- ${p.slug}`);
      if (section === "featured" && p.clip === undefined)
        warnings.push(`${where}: no clip yet. The GitHub robot records one after you push (or set "clip": false to keep the still).`);
    });
  }

  const visibleFeatured = (data.featured || []).filter((p) => !p.hidden).map((p) => p.slug);
  if (!Array.isArray(data.heroStack)) errors.push(`"heroStack" must be a list of slugs.`);
  else {
    data.heroStack.forEach((s) => {
      if (!visibleFeatured.includes(s))
        errors.push(`heroStack: "${s}" is not a visible featured project.`);
    });
    if (data.heroStack.length > 4) warnings.push("heroStack: only the first 4 are shown.");
    if (data.heroStack.length < 4) warnings.push("heroStack: the hero looks best with 4 cards.");
  }

  try {
    const { services } = await import(pathToFileURL(path.join(ROOT, "src/data/content.js")).href);
    const visible = [...seen].filter((s) => !find(data, s).project.hidden);
    for (const s of services)
      for (const ex of s.examples || [])
        if (!visible.includes(ex))
          errors.push(`Service "${s.title}" (src/data/content.js) shows "${ex}", which is not a visible project.`);
  } catch (e) {
    warnings.push(`Could not read services in src/data/content.js (${e.message}).`);
  }

  if (!quiet || errors.length || warnings.length) {
    warnings.forEach((w) => console.log(yellow(`! ${w}`)));
    errors.forEach((e) => console.log(red(`✗ ${e}`)));
  }
  if (errors.length) {
    console.log(red(`\n${errors.length} problem(s) to fix. Then run  npm run project:check`));
    process.exit(1);
  }
  if (!quiet) console.log(green("✓ projects.json looks good."));
};

// ---------------------------------------------------------------- media
const media = async (slug, opts = {}) => {
  const data = load();
  const { section, project } = needSlug(data, slug);
  if (!findBrowser()) die("No Chrome or Edge found. Install one, or set BROWSER_PATH.");
  if (!hasFfmpeg()) die("ffmpeg is not installed. Windows: winget install Gyan.FFmpeg  (then open a new terminal).");
  const wantClip = section === "featured" && !opts.noClip;
  fs.mkdirSync(path.dirname(imagePath(slug)), { recursive: true });
  fs.mkdirSync(path.dirname(clipPath(slug)), { recursive: true });
  console.log(`Capturing ${project.title} (${project.link})`);
  try {
    await capture(
      project.link,
      wantClip
        ? { image: imagePath(slug), clip: clipPath(slug), poster: posterPath(slug) }
        : { image: imagePath(slug) },
      opts.wait ?? project.wait ?? 7,
    );
  } catch (e) {
    die(e.message);
  }
  if (wantClip && !project.clip) {
    project.clip = true;
    save(data);
  }
  console.log(green(`✓ Media ready. Open the files above to check them before publishing.`));
};

// ---------------------------------------------------------------- add
const add = async () => {
  const rl = prompter();
  const ask = async (q, { def, required = true } = {}) => {
    for (;;) {
      const a = (await rl.question(`${q}${def ? dim(` [${def}]`) : ""}: `)).trim() || def || "";
      if (a || !required) return a;
      if (rl.ended) die("Input ended before every question was answered.");
      console.log(yellow("  This one is needed."));
    }
  };
  const list = async (q) =>
    (await ask(q)).split(",").map((s) => s.trim()).filter(Boolean);
  const lines = async (q, max) => {
    console.log(`${q} ${dim(`(one per line, up to ${max}; empty line to finish)`)}`);
    const out = [];
    while (out.length < max) {
      const a = (await rl.question(`  ${out.length + 1}. `)).trim();
      if (!a) break;
      out.push(a);
    }
    return out;
  };

  const data = load();
  console.log("\nAdd a project. Press Enter to accept the [default].\n");
  console.log("Where should it go?");
  SECTIONS.forEach((s, i) => console.log(`  ${i + 1}. ${SECTION_NAMES[s]}`));
  let section;
  while (!section) section = SECTIONS[Number(await ask("Choose 1, 2 or 3", { def: "1" })) - 1];

  const title = await ask("Project name (e.g. BIM-GOLD)");
  let slug = slugify(title);
  for (;;) {
    slug = slugify(await ask("Short id for files and links", { def: slug }));
    if (!slug) continue;
    if (!find(data, slug)) break;
    console.log(yellow(`  "${slug}" is taken, pick another.`));
  }
  let link;
  while (!/^https?:\/\//.test(link || "")) link = await ask("Live site address (https://…)");

  const p = { slug, title };
  if (section !== "products") p.tagline = await ask("One-line tagline (e.g. Hair salon, Leeds)");
  p.summary = await ask("Summary: one or two sentences on what it is");

  if (section === "featured") {
    p.highlights = await lines("Highlights: what the site does for the business", 3);
    while (!p.highlights.length) p.highlights = await lines(yellow("At least one highlight, please"), 3);
    p.result = await ask("Result: one sentence on the outcome (only things you can back up)");
    const metrics = await lines('Numbers, e.g. "35+ Bookings" or "97 Performance" (optional)', 3);
    if (metrics.length) {
      p.metrics = metrics.map((m) => {
        const [value, ...label] = m.split(/\s+/);
        return { value, label: label.join(" ") || "—" };
      });
      p.metricsSource = await ask("Where the numbers come from (e.g. Lighthouse · mobile · Jan 2027)");
    }
  }
  p.link = link;
  if (section === "featured") p.year = await ask("Year", { def: String(new Date().getFullYear()) });
  p.stack = await list("Built with, comma separated (e.g. Next.js, Supabase, Stripe)");
  if (section !== "products")
    p.projectType = await ask("Freelance or Personal project?", { def: "Freelance" });
  const repo = await ask("Public GitHub repo (optional)", { required: false });
  if (repo) p.repo = repo;

  const count = data[section].length;
  const pos = Number(await ask(`Position in its list, 1 = first (1–${count + 1})`, { def: "1" }));
  const at = Math.min(Math.max((Number.isFinite(pos) ? pos : 1) - 1, 0), count);
  data[section].splice(at, 0, p);

  if (section === "featured" &&
      /^y/i.test(await ask("Put it in the hero screenshot stack? (y/n)", { def: "n" }))) {
    data.heroStack = [slug, ...data.heroStack.filter((s) => s !== slug)].slice(0, 4);
    console.log(dim(`  Hero stack is now: ${data.heroStack.join(", ")} (front card first)`));
  }
  save(data);
  console.log(green(`\n✓ Added "${title}" to ${section}.`));

  const grab = /^y/i.test(
    await ask(
      `Capture the ${section === "featured" ? "screenshot and scroll-through clip" : "screenshot"} from the live site now? (y/n)`,
      { def: "y" },
    ),
  );
  rl.close();
  if (grab) await media(slug);
  else console.log(`Skipped. The GitHub robot captures it after you push, or run  npm run project:media -- ${slug}`);
  console.log(`\nNext: npm run dev  to look at it, then commit and push. Full steps in PROJECTS.md.`);
};

// ---------------------------------------------------------------- list
const listAll = () => {
  const data = load();
  for (const section of SECTIONS) {
    console.log(`\n${SECTION_NAMES[section]}  ${dim(`(${section})`)}`);
    data[section].forEach((p, i) => {
      const tags = [
        p.hidden && yellow("hidden"),
        data.heroStack.includes(p.slug) && `hero #${data.heroStack.indexOf(p.slug) + 1}`,
        section === "featured" && (p.clip ? "clip" : yellow("no clip")),
      ].filter(Boolean);
      console.log(`  ${i + 1}. ${p.title}  ${dim(p.slug)}  ${tags.join(" · ")}`);
    });
    if (!data[section].length) console.log(dim("  (empty, section is not shown)"));
  }
  console.log("");
};

// ---------------------------------------------------------------- hide / show
const setHidden = (slug, hidden) => {
  const data = load();
  const { project } = needSlug(data, slug);
  if (hidden) {
    project.hidden = true;
    if (data.heroStack.includes(slug)) {
      data.heroStack = data.heroStack.filter((s) => s !== slug);
      console.log(yellow(`! Also removed from the hero stack (now ${data.heroStack.length} cards).`));
    }
  } else delete project.hidden;
  save(data);
  console.log(green(`✓ ${project.title} is now ${hidden ? "hidden" : "shown"}.`));
};

// ---------------------------------------------------------------- move
const move = (slug, to) => {
  const data = load();
  const { section, index, project } = needSlug(data, slug);
  const n = Number(to);
  if (!Number.isInteger(n) || n < 1) die("Give the new position as a number, e.g.  npm run project:move -- planet9 2");
  data[section].splice(index, 1);
  data[section].splice(Math.min(n - 1, data[section].length), 0, project);
  save(data);
  console.log(green(`✓ ${project.title} moved to position ${Math.min(n, data[section].length)} in ${section}.`));
};

// ---------------------------------------------------------------- hero
const hero = (slugs) => {
  const data = load();
  if (!slugs.length) {
    console.log(`Hero stack, front card first: ${data.heroStack.join(", ")}`);
    console.log(dim("Change it with  npm run project:hero -- slug1 slug2 slug3 slug4"));
    return;
  }
  for (const s of slugs) {
    const hit = find(data, s);
    if (!hit || hit.section !== "featured" || hit.project.hidden)
      die(`"${s}" is not a visible featured project.`);
  }
  data.heroStack = slugs.slice(0, 4);
  save(data);
  console.log(green(`✓ Hero stack: ${data.heroStack.join(", ")}`));
};

// ---------------------------------------------------------------- remove
const remove = async (slug) => {
  const data = load();
  const { section, index, project } = needSlug(data, slug);
  const files = [imagePath(slug), clipPath(slug), posterPath(slug)].filter((f) => fs.existsSync(f));
  console.log(`This deletes "${project.title}" from ${section}${files.length ? " and these files:" : "."}`);
  files.forEach((f) => console.log(`  ${rel(f)}`));
  console.log(dim("(To take it off the site but keep everything, use  npm run project:hide  instead.)"));
  const rl = prompter();
  const ok = /^y/i.test(await rl.question("Delete it? (y/n): "));
  rl.close();
  if (!ok) return console.log("Nothing deleted.");
  data[section].splice(index, 1);
  data.heroStack = data.heroStack.filter((s) => s !== slug);
  save(data);
  files.forEach((f) => fs.rmSync(f));
  console.log(green(`✓ Removed ${project.title}. If it was committed before, git still has it.`));
};

// ---------------------------------------------------------------- score
// Lighthouse (mobile) a few times; the run with the middle performance
// score is kept, so one lucky or unlucky run doesn't decide the number.
const measure = (link, runs = 3) => {
  const browser = findBrowser();
  if (!browser) die("No Chrome or Edge found. Install one, or set BROWSER_PATH.");
  const chromeFlags = ["--headless=new", ...(process.env.CI ? ["--no-sandbox"] : [])].join(" ");
  const results = [];
  for (let i = 1; i <= runs; i++) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-lh-"));
    const out = path.join(dir, "report.json");
    console.log(dim(`  Lighthouse run ${i} of ${runs} on ${link} …`));
    // One quoted command line: npx needs a shell on Windows.
    const q = (s) => `"${String(s).replace(/"/g, "")}"`;
    const r = spawnSync(
      ["npx", "-y", "lighthouse@12", q(link), q(`--chrome-path=${browser}`), q(`--chrome-flags=${chromeFlags}`),
        "--quiet", "--only-categories=performance,accessibility,seo", "--output=json", q(`--output-path=${out}`)].join(" "),
      { stdio: "inherit", shell: true },
    );
    if (r.status === 0 && fs.existsSync(out)) {
      const rep = JSON.parse(fs.readFileSync(out, "utf8"));
      if (rep.categories.performance.score !== null)
        results.push({
          perf: Math.round(rep.categories.performance.score * 100),
          a11y: Math.round(rep.categories.accessibility.score * 100),
          seo: Math.round(rep.categories.seo.score * 100),
          lcp: rep.audits["largest-contentful-paint"].displayValue.replace(/\s/g, ""),
          cls: String(Math.round(rep.audits["cumulative-layout-shift"].numericValue * 100) / 100),
        });
    }
    fs.rmSync(dir, { recursive: true, force: true });
  }
  if (!results.length) return null;
  results.sort((a, b) => a.perf - b.perf);
  return results[Math.floor((results.length - 1) / 2)];
};

const monthYear = () => new Date().toLocaleString("en-GB", { month: "short", year: "numeric" });

// Writes scores onto a project. Never replaces numbers you typed yourself
// (bookings and so on): only empty metrics or ones that came from Lighthouse.
const applyScores = (section, project, s) => {
  if (section === "products") {
    project.lighthouse = { performance: s.perf, lcp: s.lcp };
    return true;
  }
  if (section === "more") return false; // not shown on the site
  const ours = !project.metrics?.length || /^Lighthouse/i.test(project.metricsSource || "");
  if (!ours) return false;
  project.metrics = [
    { value: String(s.perf), label: "Performance" },
    { value: s.lcp, label: "LCP" },
    { value: s.cls, label: "CLS" },
  ];
  project.metricsSource = `Lighthouse · mobile · ${monthYear()}`;
  return true;
};

const score = (slug) => {
  const data = load();
  const { section, project } = needSlug(data, slug);
  console.log(`Running Lighthouse (mobile) on ${project.link}, 3 times … about 2 minutes.`);
  const s = measure(project.link);
  if (!s) die("Lighthouse did not finish. Is the site up?");
  console.log(`\nPerformance ${s.perf} · Accessibility ${s.a11y} · SEO ${s.seo} · LCP ${s.lcp} · CLS ${s.cls}`);
  if (applyScores(section, project, s)) {
    save(data);
    console.log(green("✓ Saved to the project."));
  } else if (section === "featured") {
    console.log(yellow("! Not saved: this project shows numbers you entered yourself. Edit them by hand if you want these instead."));
  }
};

// ---------------------------------------------------------------- auto
// What the GitHub robot runs after every change to projects.json: fills in
// whatever is missing for visible projects (screenshot, clip, scores) and
// redoes anything marked "refresh": true. Safe to run by hand too.
const auto = async (redo = []) => {
  const data = load();
  // Slugs given on the command line (or "all") are redone as if marked refresh.
  for (const slug of redo) {
    if (slug === "all") SECTIONS.forEach((s) => data[s].forEach((p) => (p.refresh = true)));
    else needSlug(data, slug).project.refresh = true;
  }
  const did = [];
  const failed = [];
  const canCapture = findBrowser() && hasFfmpeg();
  for (const section of SECTIONS) {
    for (const p of data[section]) {
      if (p.hidden) continue;
      const refresh = p.refresh === true;
      const needImage = section !== "more" && !p.image && !fs.existsSync(imagePath(p.slug));
      const needClip =
        section === "featured" && p.clip !== false &&
        (!fs.existsSync(clipPath(p.slug)) || !fs.existsSync(posterPath(p.slug)));
      const needScores =
        (section === "products" && !p.lighthouse) ||
        (section === "featured" && !p.metrics?.length);

      let unreachable = false;
      if ((needImage || needClip || refresh) && section !== "more") {
        if (!canCapture) {
          failed.push(`${p.title}: needs Chrome/Edge and ffmpeg to capture media`);
        } else {
          const wantClip = section === "featured" && p.clip !== false;
          try {
            console.log(`Capturing ${p.title} (${p.link})`);
            await capture(
              p.link,
              wantClip
                ? { image: imagePath(p.slug), clip: clipPath(p.slug), poster: posterPath(p.slug) }
                : { image: imagePath(p.slug) },
              p.wait ?? 7,
            );
            if (wantClip) p.clip = true;
            did.push(`${p.title}: ${wantClip ? "screenshot and clip" : "screenshot"}`);
          } catch (e) {
            failed.push(`${p.title}: capture failed (${e.message})`);
            unreachable = /did not load/.test(e.message);
          }
        }
      }
      if (!unreachable && (needScores || (refresh && section !== "more"))) {
        console.log(`Scoring ${p.title}`);
        const s = measure(p.link);
        if (!s) failed.push(`${p.title}: Lighthouse did not finish`);
        else if (applyScores(section, p, s)) did.push(`${p.title}: Lighthouse ${s.perf}, LCP ${s.lcp}`);
      }
      delete p.refresh;
    }
  }
  save(data);
  did.forEach((d) => console.log(green(`✓ ${d}`)));
  failed.forEach((f) => console.log(red(`✗ ${f}`)));
  if (!did.length && !failed.length) console.log("Nothing missing. Every visible project has its media and scores.");
  // For the GitHub workflow: a one-line summary for the commit message.
  if (process.env.GITHUB_OUTPUT)
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `summary=${did.join("; ").slice(0, 300)}\n`);
  if (failed.length) process.exitCode = 1;
};

// ---------------------------------------------------------------- run
const HELP = `
Manage the projects on the site (all data is in src/data/projects.json).

  npm run project:add                      add a project, step by step
  npm run project:list                     see every project and its status
  npm run project:media -- <slug>          re-capture screenshot (+ clip) from the live site
  npm run project:score -- <slug>          Lighthouse scores for a live site
  npm run project:hide -- <slug>           take it off the site, keep the data
  npm run project:show -- <slug>           put a hidden project back
  npm run project:move -- <slug> <n>       move it to position n in its list
  npm run project:hero -- <slug> …         set the 4 hero cards, front first
  npm run project:remove -- <slug>         delete it and its files
  npm run project:check                    check for mistakes (also runs on build)
  npm run project:auto [-- <slug>|all]     fill in missing media and scores, or redo some (what the GitHub robot runs)

Full guide: PROJECTS.md
`;

const flags = args.filter((a) => a.startsWith("--"));
const pos = args.filter((a) => !a.startsWith("--"));
const waitFlag = flags.find((f) => f.startsWith("--wait="));

switch (cmd) {
  case "add": await add(); await check({ quiet: true }); break;
  case "list": listAll(); break;
  case "media":
    await media(pos[0], { noClip: flags.includes("--no-clip"), wait: waitFlag ? Number(waitFlag.split("=")[1]) : undefined });
    break;
  case "score": score(pos[0]); break;
  case "hide": setHidden(pos[0], true); await check({ quiet: true }); break;
  case "show": setHidden(pos[0], false); await check({ quiet: true }); break;
  case "move": move(pos[0], pos[1]); break;
  case "hero": hero(pos); await check({ quiet: true }); break;
  case "remove": await remove(pos[0]); await check({ quiet: true }); break;
  case "check": await check(); break;
  case "auto": await auto(pos); break;
  default: console.log(HELP);
}
