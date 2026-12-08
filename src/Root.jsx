import { Suspense, lazy } from "react";
import App from "./App.jsx";

const Hire = lazy(() => import("./pages/Hire.jsx"));

/**
 * Tiny path switch: the employer page lives at /hire (lazy-loaded), everything
 * else is the client-facing homepage. vercel.json rewrites /hire to index.html.
 */
const Root = () => {
  const isHire = window.location.pathname.replace(/\/+$/, "") === "/hire";
  if (!isHire) return <App />;
  return (
    <Suspense fallback={null}>
      <Hire />
    </Suspense>
  );
};

export default Root;
