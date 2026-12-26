This page describes version 1.1.0 of [`@operon-studio/sdk`](https://www.npmjs.com/package/@operon-studio/sdk). It is open source under the MIT license, has no dependencies, and comes with its types.

## Install

```bash Terminal
npm install @operon-studio/sdk
```

Without a build step, load the script. It puts the same functions on `window.operon`.

```html Script tag
<script src="https://unpkg.com/@operon-studio/sdk@1.1.0/dist/operon.umd.cjs"></script>
<script>
  window.operon.init({
    uniqueId: "data-operon-id",
    apiKey: "your-development-key",
    project: "My shop",
  });
</script>
```

## init

Call it once, when your app starts in the browser. A second call is ignored, with a warning.

```ts operon.ts
import { init } from "@operon-studio/sdk";

init({
  uniqueId: "data-operon-id",
  apiKey: import.meta.env.VITE_OPERON_KEY,
  project: "My shop",
});
```

| Option | Needed | What it is |
| --- | --- | --- |
| `uniqueId` | yes | The attribute that marks elements. Use `"data-operon-id"`, the only one Analytics looks for. |
| `apiKey` | for events and content | The key of one project in one environment. Without it nothing is tracked. |
| `project` | for `getContent` | The project's name or ID in Operon. |
| `baseUrl` | no | Where events go. Default `https://analytics.operonstudio.tech`. |
| `contentUrl` | no | Where content is read. Default `https://operon-compose-backend.onrender.com`. |
| `editorOrigin` | no | The one console that may open this page in the visual editor. Default `https://analytics.operonstudio.tech`. |

## getContent

Reads a collection, as one visitor should see it. Call it after `init`.

```ts header.ts
import { getContent } from "@operon-studio/sdk";

const words = await getContent<{ title: string }>("home-hero", {
  country: "ES",
  plan: "pro",
});
```

- The first argument is the collection's name or ID.
- The second is what your rules use to tell visitors apart. Leave it out when you have no rules. Values can be text, numbers, or true and false.
- The answer is the fields of the chosen variant. The type you pass is not checked, so make it match your collection.
- A rule that hides the collection gives an empty object, `{}`.
- It rejects when the content cannot be read, and when `init` had no `apiKey` or no `project`.

Always keep a fallback:

```ts header.ts
import { getContent } from "@operon-studio/sdk";

const FALLBACK = { title: "Lamps for quiet rooms" };

const words = await getContent("home-hero").catch(() => FALLBACK);
```

## setContext

Gives the SDK values that events can carry. Call it after `init`. Later calls add to earlier ones.

```ts account.ts
import { setContext } from "@operon-studio/sdk";

setContext({ plan: "pro", locale: "en-GB" });
```

In a tracker's properties, write the name in double braces:

```json Tracker properties
{ "plan": "{{ plan }}" }
```

A value stays in the browser unless a tracker asks for it. A name you never set is left out of the event. These values are for events only: `getContent` does not use them.

## stop

Stops tracking until the page is loaded again. `getContent` goes on working.

```ts consent.ts
import { stop } from "@operon-studio/sdk";

stop();
```

## What counts as each trigger

| Trigger | Counts |
| --- | --- |
| `click` | A click on the element or anything inside it |
| `form_submit` | A submit of the marked form, or of the form around a marked button |
| `change` | A change to a field |
| `focus` | The element, or something in it, getting the focus |
| `hover` | The pointer resting on it, for 1 second unless you set another time |
| `visible` | Half of it on screen for 1 second, unless you set other values. Once for each element and page load |

Elements that your app adds later work too, so a single-page app needs nothing extra. There are no page view events.

## What it sends, and when

- Events wait in the page and go out every 3 seconds, at 25 waiting events, and when the page is hidden.
- When Operon is unreachable or busy, up to 100 events are kept and tried again after 15 seconds.
- Each event has its own id, so one that arrives twice is counted once.
- The list of trackers is read again every 30 seconds and when somebody returns to the tab.

[Security and API keys](/docs/security#what-operon-stores-about-your-visitors) lists what an event holds and what is kept in the browser.

## Server rendering

The package uses `window` as soon as it is imported, so importing it on a server fails with `window is not defined`. In a React app that renders on a server, import it in an effect:

```tsx operon-start.tsx
import { useEffect } from "react";

export function OperonStart() {
  useEffect(() => {
    void import("@operon-studio/sdk").then(({ init }) =>
      init({
        uniqueId: "data-operon-id",
        apiKey: process.env.NEXT_PUBLIC_OPERON_KEY,
        project: "My shop",
      }),
    );
  }, []);

  return null;
}
```

React runs effects twice in development, so you may see `Already initialized` there. It does no harm.

To have the words in the page from the start, read them on the server with a plain request.

## Read content without the SDK

One request gives the same answer, from any language:

```bash Terminal
curl -i "https://operon-compose-backend.onrender.com/api/content/My%20shop/home-hero?country=ES" \
  -H "x-Operon-key: $OPERON_KEY"
```

The path is the project's name or ID, then the collection's. What you know about the visitor goes after the `?`. The body is the fields and nothing else:

```json Response
{ "title": "Lámparas para salas tranquilas" }
```

On a server:

```ts content.ts
const API = "https://operon-compose-backend.onrender.com/api/content";

export async function readContent<T>(
  collection: string,
  fallback: T,
  visitor: Record<string, string> = {},
): Promise<T> {
  try {
    const response = await fetch(
      `${API}/${encodeURIComponent("My shop")}/${encodeURIComponent(collection)}?${new URLSearchParams(visitor)}`,
      {
        headers: { "x-Operon-key": process.env.OPERON_KEY ?? "" },
        signal: AbortSignal.timeout(2000),
      },
    );
    return response.ok ? ((await response.json()) as T) : fallback;
  } catch {
    return fallback;
  }
}
```

These headers say why you got this answer. A server or `curl` can read them. JavaScript on your page cannot, because the request goes to another site.

| Header | What it says |
| --- | --- |
| `X-Operon-Version` | The version that was served |
| `X-Operon-Variant` | The variant that was served, empty when hidden |
| `X-Operon-Outcome` | `visible` or `hidden` |
| `X-Operon-Rule` | The name of the rule that matched, if one did |
| `X-Operon-Fallback` | `variant-missing` when a rule names a variant that is gone, and `default` was served |

An answer may be reused for 30 seconds. After that, send its `ETag` as `If-None-Match` and an unchanged answer comes back as an empty 304. Errors are listed in [Troubleshooting](/docs/troubleshooting#401-missing-or-invalid-api-key).
