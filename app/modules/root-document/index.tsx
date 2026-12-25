import { AuthProvider } from "@operonstudio/auth";
import {
  lightTheme,
  ThemeProvider,
  Toaster,
  TopProgressBar,
} from "@operonstudio/ui";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { HeadContent, Scripts, useLocation } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { isDev } from "#/lib";
import TanStackQueryDevtools from "@/integrations/tanstack-query/devtools";
import TanstackQueryProvider from "@/integrations/tanstack-query/root-provider";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import * as classes from "./style";

const PAGES_WITH_CLOSING = ["/", "/compose", "/analytics"];

function RootLayout({ children }: { children: React.ReactNode }) {
  // Studio brings its own shell: a sidebar, a topbar and a user menu. Wrapping
  // it in the marketing site's chrome as well stacked two headers on top of
  // each other and put a pricing nav above a console.
  const { pathname } = useLocation();
  const isConsole = pathname === "/studio" || pathname.startsWith("/studio/");

  if (isConsole) return <>{children}</>;

  const page = pathname.replace(/\/+$/, "") || "/";

  return (
    <div {...classes.siteStyle}>
      <SiteHeader />
      <main {...classes.mainStyle}>{children}</main>
      <SiteFooter closing={PAGES_WITH_CLOSING.includes(page)} />
    </div>
  );
}

export const RootDocument = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" data-theme="light">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <HeadContent />
      </head>
      <body>
        <TanstackQueryProvider>
          <ThemeProvider theme={lightTheme}>
            <AuthProvider>
              <TopProgressBar />
              <Toaster />
              <RootLayout>{children}</RootLayout>
              {isDev && (
                <TanStackDevtools
                  config={{
                    position: "bottom-left",
                  }}
                  plugins={[
                    {
                      name: "TanStack Router",
                      render: <TanStackRouterDevtoolsPanel />,
                    },
                    TanStackQueryDevtools,
                  ]}
                />
              )}
            </AuthProvider>
          </ThemeProvider>
        </TanstackQueryProvider>
        <Scripts />
      </body>
    </html>
  );
};
