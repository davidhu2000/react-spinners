import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { version } from "react";
import { build, createServer as createViteServer } from "vite";

const path = (file) => fileURLToPath(new URL(file, import.meta.url));
const legacy = parseInt(version) < 18;

const shared = {
  root: path("../.."),
  configFile: false,
  logLevel: "error",
  mode: "development",
  define: { "process.env.NODE_ENV": '"development"' },
  resolve: { alias: legacy ? { "react-dom/client": path("legacyRoot.ts") } : {} },
};

const { output } = await build({
  ...shared,
  build: { write: false, minify: false, rollupOptions: { input: path("client.tsx") } },
});
const client = output[0].code;

const vite = await createViteServer({
  ...shared,
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false },
});
const { renderGallery, streamFallback } = await vite.ssrLoadModule(path("server.tsx"));

const open = '<!DOCTYPE html><meta charset="utf-8"><title>react-spinners</title><div id="root">';
const script = '</div><script type="module" src="/client.js"></script>';

createServer((request, response) => {
  if (request.url === "/client.js") {
    response.setHeader("Content-Type", "text/javascript");
    response.end(client);
    return;
  }

  response.setHeader("Content-Type", "text/html");
  if (request.url === "/server") {
    response.end(`${open}${renderGallery()}</div>`);
  } else if (request.url === "/hydrate") {
    response.end(`${open}${renderGallery()}${script}`);
  } else if (request.url === "/stream") {
    response.write(open);
    const stream = streamFallback(response);
    response.once("close", () => stream.abort());
  } else {
    response.end(`${open}${script}`);
  }
}).listen(4173);
