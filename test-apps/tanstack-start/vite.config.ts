import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tanstackStart(), react()],
  // The loaders come from the repo's own build, which has a separate copy of React.
  resolve: { tsconfigPaths: true, dedupe: ["react", "react-dom"] },
});
