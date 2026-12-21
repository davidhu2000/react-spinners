import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    restoreMocks: true,
    coverage: {
      enabled: true,
      provider: "istanbul",
      include: ["src/**/*.{ts,tsx}"],
      reporter: ["text", "json", "lcov", "clover"],
    },
  },
});
