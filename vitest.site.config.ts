import { defineConfig } from "vitest/config";
import { docsPlugin } from "./app/modules/docs/plugin.ts";

// Reads the built site over HTTP, so it needs `vite build` first.
export default defineConfig({
  plugins: [docsPlugin()],
  resolve: { tsconfigPaths: true },
  test: { include: ["tests/**/*.test.ts"], testTimeout: 30_000 },
});
