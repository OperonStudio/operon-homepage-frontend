import { useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { OPERON_KEY, OPERON_PROJECT } from "#/common/operon";
import { isMarketingPage } from "./pages";

/**
 * Counts clicks on the links that carry `data-operon-id`. Which ones, and what
 * they are called, is set in Operon.
 *
 * The SDK cannot start again after `stop`. Somebody who opens sign-in and comes
 * back is not counted until the next full page load.
 */
export const Tracking = () => {
  const { pathname } = useLocation();
  const isAllowed = isMarketingPage(pathname);

  useEffect(() => {
    if (!OPERON_KEY || !isAllowed) return;

    let hasLeft = false;
    let stop: (() => void) | undefined;
    // The SDK reads `window` as it loads, so it cannot be a normal import.
    import("@operon-studio/sdk").then(
      (sdk) => {
        if (hasLeft) return;
        sdk.init({
          uniqueId: "data-operon-id",
          apiKey: OPERON_KEY,
          project: OPERON_PROJECT,
          path: "/operon",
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
