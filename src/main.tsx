import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root element not found");

// Enable after both products are activated in the Vercel project dashboard.
const telemetryEnabled =
  import.meta.env.PROD &&
  import.meta.env["VITE_ENABLE_VERCEL_TELEMETRY"] === "true";

createRoot(rootEl).render(
  <StrictMode>
    <App />
    {telemetryEnabled && <SpeedInsights />}
    {telemetryEnabled && <Analytics />}
  </StrictMode>,
);
