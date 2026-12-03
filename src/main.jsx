import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { PAGES } from "./data/seo.js";

const rootEl = document.getElementById("root");
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
const prerenderedPath = rootEl.getAttribute("data-prerendered");
const canHydrate =
  rootEl.hasChildNodes() &&
  (prerenderedPath === currentPath ||
    (prerenderedPath === "/404" && !Object.hasOwn(PAGES, currentPath)));

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (canHydrate) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
