import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import Root from "./Root.jsx";
import { ThemeProvider } from "./hooks/ThemeContext.jsx";

/**
 * Build-time only (see scripts/prerender.mjs): renders a page to HTML so
 * the content is in the file before any JavaScript runs. `prerender` waits
 * for the lazy /hire page to load, unlike renderToString.
 */
export const render = async (path) => {
  const { prelude } = await prerender(
    <StrictMode>
      <ThemeProvider>
        <Root path={path} />
      </ThemeProvider>
    </StrictMode>,
  );
  return new Response(prelude).text();
};
