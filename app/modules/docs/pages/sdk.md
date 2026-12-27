This page describes version 1.3.0 of [`@operon-studio/sdk`](https://www.npmjs.com/package/@operon-studio/sdk). It is open source under the MIT license, has no dependencies, and comes with its types.

## Install

```bash Terminal
npm install @operon-studio/sdk
```

Without a build step, load the script. It puts the same functions on `window.operon`.

```html Script tag
<script src="https://unpkg.com/@operon-studio/sdk@1.3.0/dist/operon.umd.cjs"></script>
<script>
  window.operon.init({
    uniqueId: "data-operon-id",
    apiKey: "your-development-key",
    project: "My shop",
  });
</script>
```

## init

Call it once, when your app starts in the browser. A second call is ignored until you call [`stop`](#stop).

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
| `path` | no | A path on your own site that you forward to Operon, such as `"/operon"`. See [Use your own domain](/docs/own-domain). |
| `pageViews` | no | Default off. `true` counts every page, see [Page views](#page-views). |
| `mask` | no | Paths with something private in them, such as `["/customers/*"]`. See [Hide parts of an address](#hide-parts-of-an-address). |
| `contentTimeoutMs` | no | How long `getContent` waits. Default `3000`. |
| `respectPrivacyControl` | no | Default `true`: a browser that sends Global Privacy Control is not tracked. |
| `editorOrigin` | no | The one console that may open this page in the visual editor. Default `https://analytics.operonstudio.tech`. |

## Page views

Off until you turn them on, so an upgrade from an earlier version changes nothing. This needs version 1.3.0.

```ts operon.ts
import { init } from "@operon-studio/sdk";

init({
  uniqueId: "data-operon-id",
  apiKey: import.meta.env.VITE_OPERON_KEY,
  pageViews: true,
});
```

Every page counts once: on load, and each time your app changes the path without loading. A change of only the query string or the hash does not count, and a redirect counts as the page it ends on. The numbers are in Analytics under **Overview**.

To leave pages out, name them. `*` stands for one part of a path and `**` for all the rest:

```ts operon.ts
import { init } from "@operon-studio/sdk";

init({
  uniqueId: "data-operon-id",
  apiKey: import.meta.env.VITE_OPERON_KEY,
  pageViews: { exclude: ["/admin/**", "/checkout"] },
});
```

What is counted:

| What | Where it comes from |
| --- | --- |
| Page | The path alone. What looks like an id, such as `1042` in `/orders/1042`, becomes `:id` |
| Source | The name of the site they came from, or `utm_source` if the link has one. Only for somebody who comes from outside |
| Campaign | `utm_source`, `utm_medium` and `utm_campaign` |
| Device and browser | Computer, phone or tablet, and the browser's name without its version |
| Country | Only if your visitors' browsers talk to Operon directly, or your [own domain](/docs/own-domain) passes it on. Operon does not store the IP address |
| Visitor | One browser, by a random id in its storage. Not a person: a phone and a laptop are two |
| Visit | Pages with less than half an hour between them |

The ids are made on the first page once page views are on, and without them at the first tracked event. A browser that keeps nothing in storage still counts as a page view, but not as a visitor. Crawlers that say what they are, and browsers driven by a test, are not counted.

Depending on where your visitors are, you may have to ask them first. Call `init` after they agree.

### Hide parts of an address

`mask` keeps a part of a path in the browser, for page views and for the address in an event:

```ts operon.ts
import { init } from "@operon-studio/sdk";

init({
  uniqueId: "data-operon-id",
  apiKey: import.meta.env.VITE_OPERON_KEY,
  mask: ["/customers/*", "/files/**"],
});
```

`/customers/ann` is sent as `/customers/:id`. Use it for names and other words that do not look like an id.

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
- It rejects when `init` had no `apiKey` or no `project`, and when Operon refuses, such as with a 401 or a 404.

### When Operon is slow or down

The SDK keeps the last answer in the browser. If a new one does not come within 3 seconds, or Operon has an error, you get the last one for the same project, collection and visitor details. It is kept for 7 days, at most 20 answers. An answer that comes too late is shown next time.

On a first visit there is nothing to fall back on, and the call rejects. So always keep your own words:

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

## optOut and optIn

`optOut()` stops tracking in this browser, now and on later visits. Events that wait are dropped, and the random ids of the browser and the visit are removed. `optIn()` undoes it.

```ts privacy.ts
import { optIn, optOut } from "@operon-studio/sdk";

checkbox.addEventListener("change", () =>
  checkbox.checked ? optIn() : optOut(),
);
```

You can call them before `init`. Content goes on working. The choice is kept in the browser, so clearing its storage forgets it.

### Global Privacy Control

Some browsers tell every site that their user does not want to be tracked. Brave does so unless it is turned off. The SDK then sends no events and no page views, and does not ask for the list of trackers. `optIn()` does not change that. `respectPrivacyControl: false` does. Before you set it, check the law where your visitors are.

## stop

Stops tracking on this page. What waits is still sent, and `getContent` goes on working. Call `init` to start again.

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

Elements that your app adds later work too, so a single-page app needs nothing extra.

## What it sends, and when

- Events wait in the page and go out every 3 seconds, at 25 waiting events, and when the page is hidden.
- When Operon is unreachable or busy, up to 100 events are kept and tried again, first after 15 seconds and then less often.
- An address that never answered is left alone after three tries, and a refused key after one, until the page is loaded again.
- One request can hold 100 events and 50 page views, and 256 KB. A project can send 1,200 requests a minute in one environment. Above that Operon answers `429`, and the SDK sends them later.
- Each event has its own id, so one that arrives twice is counted once.
- The list of trackers is read again every 30 seconds and when somebody returns to the tab.

[Security and API keys](/docs/security#what-operon-stores-about-your-visitors) lists what an event holds and what is kept in the browser.

## Send an event from your server

Something that must be counted, such as a purchase, is better sent by your server. An ad blocker, a closed tab or a made-up request cannot change it.

In Studio, open **API keys**, choose **New key** and then **Your server**. A server key starts with `ops_`. It is a secret: it only sends events, in one project and environment, and Operon refuses it from a browser.

```ts checkout.ts
await fetch("https://analytics.operonstudio.tech/api/server/events", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.OPERON_SERVER_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: order.id,
    name: "purchase",
    properties: { total: 42, currency: "EUR" },
  }),
  signal: AbortSignal.timeout(5000),
});
```

| Field | Needed | What it is |
| --- | --- | --- |
| `id` | yes | Your own id for it, such as the order number. Sent again, it is counted once. |
| `name` | yes | What the event is called in Analytics. It needs no tracker. |
| `properties` | no | Details, as JSON. |
| `occurredAt` | no | When it happened, such as `2026-12-27T10:00:00Z`. Default: now. |

The answer is `202` with `{ "duplicate": false }`. Without one, or after a `429` or a `5xx`, send it again with the same `id`. An event can be 16 KB at most.

Do not put names, email addresses or card details in it. These events do not know the visitor: Global Privacy Control and `optOut` are for the browser, so it is up to you what you send.

## Server rendering

Importing the package on a server is safe from version 1.3.0 on, and nothing happens there: `init` does nothing and `getContent` rejects. Start it in the browser. In a React app that renders on a server, that is an effect:

```tsx operon-start.tsx
import { useEffect } from "react";
import { init, stop } from "@operon-studio/sdk";

export function OperonStart() {
  useEffect(() => {
    init({
      uniqueId: "data-operon-id",
      apiKey: process.env.NEXT_PUBLIC_OPERON_KEY,
      project: "My shop",
    });
    return stop;
  }, []);

  return null;
}
```

React runs effects twice in development. The page still counts once.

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
