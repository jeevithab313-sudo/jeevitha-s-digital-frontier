// Static client-only entry for GitHub Pages. Renders the same portfolio as the main app.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/styles.css";
import { Portfolio } from "../src/components/portfolio/Portfolio";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>,
);
