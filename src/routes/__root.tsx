import { RootDocument } from "#/modules/root-document";
import "@morph-css/kit/css";
import operonMorphCss from "@operonstudio/ui/dist/morphcss.css?url";
import operonCss from "@operonstudio/ui/dist/style.css?url";
import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext } from "@tanstack/react-router";
import siteCss from "#/theme/site.css?url";

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    links: [
      { rel: "icon", sizes: "32x32", href: "/favicon.ico" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preload", as: "style", href: operonCss },
      { rel: "preload", as: "style", href: operonMorphCss },
      { rel: "stylesheet", href: operonCss },
      { rel: "stylesheet", href: operonMorphCss },
      { rel: "stylesheet", href: siteCss },
    ],
  }),
  shellComponent: RootDocument,
});
