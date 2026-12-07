import { allWork } from "../components/work-stats";

// Each tool lists the stack names that count as "used" across all shipped work.
// Counts are computed, never typed by hand, so they stay honest as projects change.
const groups = [
  {
    name: "Languages",
    tools: [
      // Every site ships HTML and CSS, whatever the stack lists.
      { name: "HTML & CSS", match: "*" },
      { name: "JavaScript", match: ["JavaScript", "React", "Next.js"] },
      { name: "TypeScript", match: ["TypeScript"] },
    ],
  },
  {
    name: "Frameworks",
    tools: [
      { name: "React", match: ["React", "Next.js"] },
      { name: "Next.js", match: ["Next.js"] },
      { name: "Tailwind CSS", match: ["Tailwind CSS"] },
      { name: "Sass / SCSS", match: [] },
    ],
  },
  {
    name: "Data & tooling",
    tools: [
      { name: "REST APIs", match: ["REST API"] },
      { name: "Supabase", match: ["Supabase"] },
      { name: "Git & GitHub", match: [] },
      { name: "Vite", match: [] },
      { name: "Figma", match: [] },
    ],
  },
  {
    // Named exactly as the user listed them; no usage counts for tools.
    name: "AI tools",
    tools: [
      { name: "Claude & Claude Code", match: [] },
      { name: "ChatGPT & Codex", match: [] },
      { name: "GitHub Copilot", match: [] },
      { name: "v0 / Lovable / Bolt", match: [] },
    ],
  },
];

const usedIn = (match) =>
  match === "*"
    ? allWork.length
    : allWork.filter((p) => p.stack.some((s) => match.includes(s))).length;

// Category shown on tiles that have no usage count.
const GROUP_LABEL = {
  Languages: "Language",
  Frameworks: "Styling",
  "Data & tooling": "Tooling",
  "AI tools": "AI tool",
};

const tiles = groups
  .flatMap((g) =>
    g.tools.map((t) => ({
      name: t.name,
      count: usedIn(t.match),
      group: GROUP_LABEL[g.name],
    })),
  )
  // Shipped tools first, most used first; the rest keep their order.
  .map((t, i) => ({ ...t, i }))
  .sort((a, b) => b.count - a.count || a.i - b.i);

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
        <div>
          <p className="title fade-in">Expertise</p>
          <h2 className="fade-in-up t-h2" data-reveal-delay="0.06s">
            My toolkit
          </h2>
        </div>
        <p
          className="fade-in t-lead max-w-md lg:text-right"
          data-reveal-delay="0.12s"
        >
          What I reach for, and how often it has made it into shipped work.
        </p>
      </div>

      {/* One grid: shipped tools first (most used first), then the rest */}
      <ul className="reveal grid gap-3 grid-cols-2 lg:grid-cols-4">
        {tiles.map((tool) => (
          <li
            key={tool.name}
            className="flex flex-col justify-between gap-4 rounded-xl border bg-card px-5 py-4 min-h-[6.5rem]"
          >
            <span className="font-display font-semibold text-foreground text-[1.0625rem] leading-tight">
              {tool.name}
            </span>
            {tool.count > 0 ? (
              <span className="flex items-center gap-1.5">
                <span className="sr-only">
                  Used in {tool.count} of {allWork.length} sites
                </span>
                {Array.from({ length: allWork.length }, (_, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className={`size-2 rounded-full ${
                      i < tool.count ? "bg-primary" : "bg-border"
                    }`}
                  />
                ))}
              </span>
            ) : (
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
                {tool.group}
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-6 t-small text-muted-foreground">
        Dots show how many of my {allWork.length} shipped sites used each tool.
      </p>
    </section>
  );
};

export default Skills;
