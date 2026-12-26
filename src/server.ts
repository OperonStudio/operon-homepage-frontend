import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { isDoc, plainText } from "#/lib/plain-text";

/** robots.txt, the sitemap, llms.txt and Markdown first. Then the pages. */
export default createServerEntry({
  async fetch(request, options) {
    const text = plainText(request);
    if (text) return text;

    const response = await handler.fetch(request, options);
    // The same address has two forms, so a cache has to keep them apart.
    if (isDoc(new URL(request.url).pathname.replace(/\/$/, ""))) {
      response.headers.append("Vary", "Accept");
    }
    return response;
  },
});
