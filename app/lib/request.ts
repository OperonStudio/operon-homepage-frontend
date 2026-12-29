import { createClient } from "@operonstudio/request";
import { withAuth, withRetry } from "@operonstudio/request/middleware";
import { ENDPOINTS } from "#/common/endpoint";

// API calls now go through same-origin server proxy routes (/api/auth/*)
// so credentials: include is not needed.
export const apiClient = createClient({
  baseURL: "",
  headers: {
    "x-Operon-key": import.meta.env.VITE_OPERON_KEY || "",
  },
})
  .use(withRetry())
  .use(
    withAuth({
      refreshUrl: ENDPOINTS.AUTH.REFRESH,
    }),
  );
