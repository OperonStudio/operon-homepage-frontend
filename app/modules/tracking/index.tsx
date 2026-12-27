import { useLocation } from "@tanstack/react-router";
import { useEffect, useSyncExternalStore } from "react";
import { OPERON_KEY, OPERON_PROJECT } from "#/common/operon";
import { hasOptedOut, renewOptOut, subscribeToOptOut } from "./opt-out";
import { isMarketingPage, UNCOUNTED_PAGES } from "./pages";

/**
 * Counts page views, and clicks on the links that carry `data-operon-id`. Which ones, and what
 * they are called, is set in Operon.
 *
 * Page views stay off: `pageViews` is not set.
 */
export const Tracking = () => {
  const { pathname } = useLocation();
  const isOut = useSyncExternalStore(
    subscribeToOptOut,
    hasOptedOut,
    () => true,
  );
  const isAllowed = isMarketingPage(pathname) && !isOut;

  useEffect(() => {
    if (hasOptedOut()) renewOptOut();
  }, []);

  useEffect(() => {
    if (!OPERON_KEY || !isAllowed) return;

    let hasLeft = false;
    let stop: (() => void) | undefined;
    // Loaded here, so that pages without it do not download it.
    import("@operon-studio/sdk").then(
      (sdk) => {
        if (hasLeft) return;
        sdk.init({
          uniqueId: "data-operon-id",
          apiKey: OPERON_KEY,
          project: OPERON_PROJECT,
          path: "/operon",
          pageViews: { exclude: UNCOUNTED_PAGES },
        });
        stop = sdk.stop;
      },
      () => {
        // The page works without it.
      },
    );

    return () => {
      hasLeft = true;
      stop?.();
    };
  }, [isAllowed]);

  return null;
};
