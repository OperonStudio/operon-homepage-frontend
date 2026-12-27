import path from "node:path";
import { morphcss } from "@morph-css/kit/vite";
import babel from "@rolldown/plugin-babel";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";
import viteCompression from "vite-plugin-compression";
import { docsPlugin } from "./app/modules/docs/plugin.ts";

const repoRoot = path.resolve("..");
const appRoot = process.cwd();

/**
 * Resolves a backend origin from the first environment variable that is set.
 *
 * Every name is accepted because the two frontends grew different ones for the
 * same two services, and a fallback is always supplied: concatenating an unset
 * variable used to produce a proxy target of `undefined/api/auth/login`, which
 * fails at request time with a 502 rather than at startup.
 */
function backendOrigin(
  env: Record<string, string>,
  fallback: string,
  ...names: string[]
): string {
  for (const name of names) {
    const value = env[name]?.trim();
    if (value) return value.replace(/\/+$/, "");
  }
  return fallback;
}

/**
 * Where each service lives when no environment variable names it.
 *
 * A production build that falls back to localhost is simply wrong: the Nitro
 * server proxies to that target from inside the Vercel function, where nothing
 * is listening on 8081, so every platform call fails and the console answers
 * its own front page with a 500. The `vercel.json` rewrites cover requests that
 * arrive from a browser, but not the ones the server makes while rendering.
 */
const PRODUCTION_ORIGINS = {
  platform: "https://operon-homepage-backend.onrender.com",
  compose: "https://operon-compose-backend.onrender.com",
  analytics: "https://operon-analytics-backend.onrender.com",
};

const LOCAL_ORIGINS = {
  platform: "http://localhost:8081",
  compose: "http://localhost:8080",
  analytics: "http://localhost:8083",
};

/**
 * The delivery key for this console's project.
 *
 * Vercel holds the three consoles' keys in one shared variable group, under a
 * name per console, because a single `VITE_OPERON_KEY` there would point all
 * of them at the same project. Those names do not begin with `VITE_`, so Vite
 * will not expose them to client code on their own — reading
 * `import.meta.env.HOMEPAGE_VITE_OPERON_KEY` in the app would be undefined.
 *
 * Resolving it here and defining `VITE_OPERON_KEY` below keeps that detail in
 * one place: the app goes on reading the name it always read, and a laptop
 * with a plain `VITE_OPERON_KEY` in .env still works.
 */
function deliveryKey(env: Record<string, string>): string {
  return (env.HOMEPAGE_VITE_OPERON_KEY ?? env.VITE_OPERON_KEY ?? "").trim();
}

const config = defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const origins = mode === "production" ? PRODUCTION_ORIGINS : LOCAL_ORIGINS;
  const operonKey = deliveryKey(env);

  // Auth and the rest of the homepage API are served by operon-homepage-backend.
  const homepageBackend = backendOrigin(
    env,
    origins.platform,
    "OPERON_HOMEPAGE_BACKEND_URL",
    "VITE_OPERON_AUTH_API_URL",
  );

  // Page content comes from the Compose delivery API.
  const composeBackend = backendOrigin(
    env,
    origins.compose,
    "OPERON_COMPOSE_BACKEND_URL",
    "VITE_OPERON_COMPOSE_BACKEND_URL",
  );

  const analyticsBackend = backendOrigin(
    env,
    origins.analytics,
    "OPERON_ANALYTICS_BACKEND_URL",
    "VITE_OPERON_ANALYTICS_BACKEND_URL",
  );

  return {
    define: {
      // A build-time constant, so a change needs a redeploy, not a restart.
      "import.meta.env.VITE_OPERON_KEY": JSON.stringify(operonKey),
      // Where the server reads the site's own words.
      "import.meta.env.OPERON_CONTENT_ORIGIN": JSON.stringify(composeBackend),
    },
    resolve: {
      tsconfigPaths: true,
      alias: {
        "@tanstack/react-query": path.resolve(
          appRoot,
          "node_modules/@tanstack/react-query",
        ),
      },
      dedupe: [
        "solid-js",
        "solid-js/web",
        "solid-js/store",
        "react",
        "react-dom",
      ],
    },
    optimizeDeps: {
      include: ["solid-js", "solid-js/web"],
    },
    ssr: {
      noExternal: ["@operonstudio/ui"],
    },
    server: {
      fs: {
        allow: [repoRoot],
      },
    },
    plugins: [
      devtools(),
      docsPlugin(),
      morphcss(),
      tanstackStart(),
      nitro({
        routeRules: {
          "/signup": { redirect: { to: "/register", status: 308 } },
          // Nobody may put the page that lets an agent in inside their own.
          "/connect": {
            headers: { "Content-Security-Policy": "frame-ancestors 'none'" },
          },
          "/api/content/**": {
            proxy: `${composeBackend}/api/content/**`,
          },
          "/api/**": {
            proxy: `${homepageBackend}/api/**`,
          },
          // The SDK talks to Operon through our own address. No cookies go along.
          "/operon/api/sdk/**": {
            proxy: {
              to: `${analyticsBackend}/api/sdk/**`,
              filterHeaders: ["cookie"],
            },
          },
          "/operon/api/content/**": {
            proxy: {
              to: `${composeBackend}/api/content/**`,
              filterHeaders: ["cookie"],
            },
          },
          // Studio searches what the products hold.
          "/compose/api/**": {
            proxy: `${composeBackend}/api/**`,
          },
          "/analytics/api/**": {
            proxy: `${analyticsBackend}/api/**`,
          },
        },
      }),
      viteReact(),
      babel({ presets: [reactCompilerPreset()] }),
      viteCompression({ algorithm: "brotliCompress" }),
      viteCompression({ algorithm: "gzip" }),
    ],
  };
});

export default config;
