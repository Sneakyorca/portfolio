# Adding and managing projects

Every project on the site lives in **one file**: [`src/data/projects.json`](src/data/projects.json).
The homepage case studies, the "More client work" list, the "Products I've
launched" cards, the hero screenshot stack, the intro reel and the "Sites
shipped" count are all built from it. You never edit components to add work.

Screenshots and clips are named after the project's **slug** (a short id like
`bimgold`):

| File | What it is |
| --- | --- |
| `public/assets/<slug>.webp` | Still screenshot, 1200×750 |
| `public/media/<slug>.mp4` | 7-second scroll-through clip (featured projects only) |
| `public/media/<slug>.webp` | First frame of the clip, shown before it plays |

## Two ways to add a project

- **On github.com, nothing installed**: edit the file there and the robot does the rest (below).
- **On your computer**: `npm run project:add` asks the questions and captures everything locally, so you can check it before pushing.

## Let GitHub do it (no tools on your computer)

A robot on GitHub ([`.github/workflows/project-media.yml`](.github/workflows/project-media.yml))
runs every time `src/data/projects.json` changes on `main`. For every visible
project it fills in whatever is missing:

- **Screenshot**: opens the live site and saves `public/assets/<slug>.webp`
- **Scroll-through clip** for featured projects: `public/media/<slug>.mp4` and its poster
- **Lighthouse scores**: three mobile runs, keeping the middle one. They go on
  product cards, and on featured projects that have no numbers yet

Then it commits the files, and Vercel publishes the site. So adding a project can be:

1. On github.com, open `src/data/projects.json`, click the pencil, and paste a
   new entry (copy an existing one and change it). This works from a phone too.
2. Commit. That's it. In about 5–10 minutes the robot adds the media and the
   site updates.

While the robot works, Vercel's first build of your change **fails on purpose**,
because the screenshot isn't there yet. The live site stays on the previous
version until the robot's commit arrives, so nobody sees a broken card. Check
progress in the repo's **Actions** tab. If the robot fails (for example, the
site was down), GitHub emails you and the message says which project and why.

**Ask the robot to redo something:**

- Add `"refresh": true` to a project and commit. It re-captures media, re-runs
  Lighthouse, then removes the flag.
- Or go to **Actions → Project media and scores → Run workflow** and type the
  slug (or `all`).

**Fine-tuning a project (optional fields):**

- `"wait": 12`: give a slow site more seconds to load before capturing (default 7).
- `"clip": false`: keep the still screenshot, no clip.

**About the scores:** they're real Lighthouse mobile results, measured from
GitHub's servers, which are usually in the US, so they can differ a few points
from PageSpeed Insights. The same site can score 89 one day and 99 the next.
The robot **never replaces numbers you typed yourself** (bookings and so on).
It only fills in empty metrics, or updates ones whose `metricsSource` starts
with "Lighthouse".

## Doing it on your computer

### What you need once

- **Node.js** (already installed if `npm run dev` works)
- **Chrome or Edge**, used in the background to capture the live site
- **ffmpeg**, to make the clip. On Windows: `winget install Gyan.FFmpeg`, then open a new terminal

### Add a project (about 3 minutes)

```
npm run project:add
```

It asks one question at a time, saves the project, then offers to capture the
screenshot and clip straight from the live site. Then:

1. `npm run dev` and look at it on the page. The intro plays once per browser tab; open a new private window to see it again.
2. Open the new files in `public/assets` and `public/media` and check them. If a
   cookie banner or popup got in the way, run
   `npm run project:media -- <slug> --wait=12` to give the site longer to settle,
   or replace the `.webp` with your own 1200×750 screenshot.
3. Commit and push. Vercel builds and publishes it.

**Which section?**

- **Featured**: the big rows with a clip. Use for your best client work. Needs
  highlights and a one-line result.
- **More client work**: a short line each. Good for smaller jobs.
- **Products**: your own launched products, as cards.

**Only put in numbers you can prove.** Bookings come from the client's
dashboard; speed scores come from Lighthouse (the robot, or `npm run project:score -- <slug>`). Always fill
in `metricsSource` so visitors can see where a number came from.

## Everyday commands

| Command | What it does |
| --- | --- |
| `npm run project:list` | Every project, its slug, and whether it's hidden, in the hero, or missing a clip |
| `npm run project:media -- <slug>` | Re-capture the screenshot (and clip) after the live site changes. Add `--no-clip` for the still only |
| `npm run project:score -- <slug>` | Lighthouse mobile scores (3 runs) for the live site, saved to the project unless it shows numbers you typed yourself |
| `npm run project:auto` | Fill in everything missing, exactly like the GitHub robot. `-- <slug>` or `-- all` redoes those |
| `npm run project:hide -- <slug>` | Take it off the site but keep everything (e.g. a client site went offline) |
| `npm run project:show -- <slug>` | Bring a hidden one back |
| `npm run project:move -- <slug> <n>` | Move it to position *n* in its list (1 = top) |
| `npm run project:hero -- a b c d` | Choose the 4 hero screenshots, front card first. The intro reel follows automatically |
| `npm run project:remove -- <slug>` | Delete the entry and its files (asks first). Anything committed before stays in git history |
| `npm run project:check` | Look for mistakes. This also runs on every build, so a broken entry stops the deploy instead of breaking the live site |

`--` before the slug is needed: it passes the slug to the script, not to npm.

## Editing by hand

Changing wording, highlights or numbers is quicker straight in
`src/data/projects.json`. Keep the quotes and commas as they are, then run
`npm run project:check`; it tells you the line of trouble in plain words.

A featured project looks like this (fields marked *optional* can be left out):

```json
{
  "slug": "bimgold",
  "title": "BIM-GOLD",
  "tagline": "Hair and beauty salon, Huddersfield",
  "summary": "Booking website for a braids and hair salon, with an online shop.",
  "highlights": ["Online booking for every service", "Hair product shop with cart"],
  "metrics": [{ "value": "35+", "label": "Bookings" }],
  "metricsSource": "Bookings since launch · Lighthouse desktop · 2026",
  "link": "https://bimgoldsalon.co.uk/",
  "repo": "https://github.com/you/repo",
  "year": "2026",
  "stack": ["Next.js", "TypeScript", "Supabase"],
  "accent": "hsl(222 80% 30%)",
  "projectType": "Freelance",
  "result": "Over 35 bookings since launch.",
  "clip": true,
  "hidden": false
}
```

- `metrics`, `metricsSource`, `repo`, `accent`, `hidden`: optional.
- `clip`: set to `true` by `project:media` once the clip exists.
- `accent`: the project's brand colour, used for small touches on its row.

**More client work** entries need `slug, title, tagline, summary, link, stack, projectType`.
**Products** need `slug, title, summary, link, stack`, plus an optional
`lighthouse: { "performance": 100, "lcp": "1.5s" }`.

## Other places that mention projects

These are written by hand on purpose and don't update automatically:

- **Services** (`src/data/content.js`): each service's `examples` lists
  project slugs to show as "See it live" thumbnails. The checker warns if one
  points at a missing or hidden project.
- **The /hire page** (`src/pages/Hire.jsx`): employer-facing case studies and
  experience, written in a different voice.
- **Your CV** (`public/Abdulmaleek_Odetunde_CV.pdf`).
- **The link-preview image** (`public/og.png`), which shows BIM-GOLD and AFROHAIR.
