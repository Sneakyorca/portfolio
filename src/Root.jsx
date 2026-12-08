import { Suspense, lazy } from "react";
import App from "./App.jsx";

const Hire = lazy(() => import("./pages/Hire.jsx"));

/**
 * Tiny path switch: the employer page lives at /hire (lazy-loaded), everything
 * else is the client-facing homepage. vercel.json rewrites /hire to the pre-rendered hire.html.
 */
const Root = ({
  path = typeof window === "undefined" ? "/" : window.location.pathname,
}) => {
  // "/hire", "/hire/" and the pre-rendered file itself, "/hire.html".
  const isHire = path.replace(/(\.html)?\/*$/, "") === "/hire";
  if (!isHire) return <App />;
  return (
    <Suspense fallback={null}>
      <Hire />
    </Suspense>
  );
};

export default Root;
