import projects from "./projects.json";
import moreWork from "./more-work.json";

// Everything shipped: featured case studies plus the shorter "More client work" list.
// Entries marked hidden (e.g. a client site that is offline) are left out everywhere.
export const visibleMoreWork = moreWork.filter((m) => !m.hidden);
export const allWork = [...projects, ...visibleMoreWork];

export const totalProjects = allWork.length;
export const clientProjects = allWork.filter(
  (p) => p.projectType === "Freelance",
).length;
