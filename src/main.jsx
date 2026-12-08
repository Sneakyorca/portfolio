import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import Root from "./Root.jsx";
import { ThemeProvider } from "./hooks/ThemeContext.jsx";

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <ThemeProvider>
      <Root />
    </ThemeProvider>
  </StrictMode>
);

// The production build ships pre-rendered HTML (scripts/prerender.mjs):
// attach to it. The dev server serves an empty root: render from scratch.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
