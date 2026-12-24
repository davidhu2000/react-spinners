import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Gallery } from "./Gallery";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Gallery />
  </StrictMode>
);

if (location.pathname === "/hydrate") {
  hydrateRoot(root, app);
} else if (location.pathname === "/shadow") {
  createRoot(root.attachShadow({ mode: "open" })).render(app);
} else {
  createRoot(root).render(app);
}
