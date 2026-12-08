// Runs after both Vite builds (see "build" in package.json). Writes the
// rendered homepage into dist/index.html and the employer page into
// dist/hire.html, so visitors, search engines and link previews get real
// content without running JavaScript. The browser then hydrates it.
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist`;
const SITE = "https://portfolio-puce-eta-57.vercel.app";

const { render } = await import(
  pathToFileURL(`${root}dist-ssr/entry-server.js`).href
);

const template = fs.readFileSync(`${dist}/index.html`, "utf8");
const ROOT_DIV = /(<div\s+id="root"[^>]*>)\s*(<\/div>)/;
if (!ROOT_DIV.test(template)) throw new Error("No empty #root in index.html");

const fill = (html, body) => html.replace(ROOT_DIV, (_, open, close) => open + body + close);

// Homepage
const home = await render("/");
fs.writeFileSync(`${dist}/index.html`, fill(template, home));

// /hire: same shell, its own title, description and preview text.
const hireSrc = fs.readFileSync(`${root}src/pages/Hire.jsx`, "utf8");
const pick = (name) => {
  const m = hireSrc.match(new RegExp(`const ${name}\\s*=\\s*"([^"]+)"`));
  if (!m) throw new Error(`${name} not found in Hire.jsx`);
  return m[1];
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const title = esc(pick("TITLE"));
const description = esc(pick("DESCRIPTION"));

let hire = fill(template, await render("/hire"))
  .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  .replace(/(name="description"\s+content=")[^"]*"/, `$1${description}"`)
  .replace(/(property="og:title"\s+content=")[^"]*"/, `$1${title}"`)
  .replace(/(property="og:description"\s+content=")[^"]*"/, `$1${description}"`)
  .replace(/(property="og:url"\s+content=")[^"]*"/, `$1${SITE}/hire"`)
  .replace(/(rel="canonical"\s+href=")[^"]*"/, `$1${SITE}/hire"`);
fs.writeFileSync(`${dist}/hire.html`, hire);

console.log(
  `prerendered: index.html (${(home.length / 1024).toFixed(0)} KB of markup), hire.html`,
);
