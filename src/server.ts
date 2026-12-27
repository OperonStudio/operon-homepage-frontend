import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { frameAncestors } from "#/common/framing";
import { isDoc, plainText } from "#/lib/plain-text";

/** robots.txt, the sitemap, llms.txt and Markdown first. Then the pages. */
export default createServerEntry({
  async fetch(request, options) {
    const text = plainText(request);
    if (text) return text;

    const response = await handler.fetch(request, options);
    const { pathname } = new URL(request.url);
    // Here and not in Nitro's route rules: on Vercel a rule for every address
    // ends the matching before the API forwards.
    response.headers.set("Content-Security-Policy", frameAncestors(pathname));
    // The same address has two forms, so a cache has to keep them apart.
    if (isDoc(pathname.replace(/\/$/, ""))) {
      response.headers.append("Vary", "Accept");
    }
    return response;
  },
});
