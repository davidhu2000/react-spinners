import { readdirSync, readFileSync } from "node:fs";

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * The demo ships a static card per loader so the page is browsable with
 * JavaScript disabled, and so the grid holds its place until React renders
 * over it. Generated from src/loaders.ts so the list cannot drift.
 */
function staticLoaderCards() {
  return {
    name: "static-loader-cards",
    transformIndexHtml(html) {
      const source = readFileSync(new URL("./src/loaders.ts", import.meta.url), "utf8");
      const names = [...source.matchAll(/export \{ default as (\w+) \}/g)].map(([, name]) => name);

      if (names.length === 0) {
        throw new Error("static-loader-cards: no loaders found in src/loaders.ts");
      }

      const cards = names
        .map(
          (name) =>
            `<article class="card">\n` +
            `            <div class="card-stage"></div>\n` +
            `            <div class="card-meta">\n` +
            `              <a class="card-name" href="#${name}">${name}</a>\n` +
            `            </div>\n` +
            `          </article>`
        )
        .join("\n          ");

      return html.replace("<!-- loader-cards -->", cards);
    },
  };
}

/**
 * Reads each loader's numeric props from its source, such as `size = 35,`, so
 * the demo's controls cannot drift. `speedMultiplier` has its own control.
 */
function loaderDefaults() {
  const src = new URL("./src/", import.meta.url);
  const files = readdirSync(src).filter((file) => file.endsWith("Loader.tsx"));

  return Object.fromEntries(
    files.map((file) => {
      const source = readFileSync(new URL(file, src), "utf8");
      const props = [...source.matchAll(/^  (?!speedMultiplier)(\w+) = ([\d.]+),$/gm)];

      if (props.length === 0) {
        throw new Error(`loaderDefaults: no numeric props found in src/${file}`);
      }

      return [
        file.replace(".tsx", ""),
        Object.fromEntries(props.map(([, k, v]) => [k, Number(v)])),
      ];
    })
  );
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), staticLoaderCards()],
  define: { __LOADER_DEFAULTS__: loaderDefaults() },
  root: "examples",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  base: "react-spinners",
});
