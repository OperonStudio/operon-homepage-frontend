import { defineConfig } from "vitest/config";
import { docsPlugin } from "./app/modules/docs/plugin.ts";

// Separate from vite.config.ts, whose server plugins keep a test run alive.
export default defineConfig({
  plugins: [docsPlugin()],
  resolve: { tsconfigPaths: true },
  test: { include: ["app/**/*.test.ts"] },
});
