Your visitors' browsers normally talk to Operon's addresses. You can send the same requests through a path on your own site instead, such as `https://shop.example/operon`. This needs version 1.2.0 of the SDK.

Reasons to do it:

- Many ad blockers stop events on their way to another company's address. In our test in December 2026, uBlock Origin Lite and Brave stopped events sent to Operon directly, and not the ones sent through `/operon`. Content arrived both ways.
- Your `Content-Security-Policy` needs no address of Operon's in `connect-src`.

It does not hide Operon. The path says what it is, an ad blocker can block it too, and somebody whose browser sends [Global Privacy Control](/docs/sdk#global-privacy-control) or who opted out is still not tracked. Say in your privacy notice what you count.

## 1. Tell the SDK

```ts operon.ts
import { init } from "@operon-studio/sdk";

init({
  uniqueId: "data-operon-id",
  apiKey: import.meta.env.VITE_OPERON_KEY,
  project: "My shop",
  path: "/operon",
});
```

Events now go to `/operon/api/sdk/…` and content to `/operon/api/content/…`. The SDK never sends your site's cookies with them.

## 2. Forward the path

Pick the one that matches your site. Each forwards only those two parts of Operon. If you use another path than `/operon`, change it in both places.

### Next.js

One file, on any host:

```ts app/operon/[...path]/route.ts
const TARGETS: Record<string, string> = {
  "/operon/api/sdk/": "https://analytics.operonstudio.tech",
  "/operon/api/content/": "https://operon-compose-backend.onrender.com",
};

// Only these go on to Operon. Cookies stay with you.
const SENT = ["content-type", "origin", "x-operon-key"];
const RETURNED = ["content-type", "cache-control", "vary"];

function pick(from: Headers, names: string[]) {
  const picked = new Headers();
  for (const name of names) {
    const value = from.get(name);
    if (value) picked.set(name, value);
  }
  return picked;
}

async function forward(request: Request) {
  const { pathname, search } = new URL(request.url);
  const path = Object.keys(TARGETS).find((start) => pathname.startsWith(start));
  if (!path) return new Response("Not found", { status: 404 });

  const headers = pick(request.headers, SENT);
  // The country Vercel worked out, for page views. Leave these two lines out if
  // you do not want it counted.
  const country = request.headers.get("x-vercel-ip-country");
  if (country) headers.set("x-operon-country", country);

  const answer = await fetch(
    TARGETS[path] + pathname.slice("/operon".length) + search,
    {
      method: request.method,
      headers,
      body: request.method === "POST" ? await request.text() : undefined,
      cache: "no-store",
    },
  );
  return new Response(answer.body, {
    status: answer.status,
    headers: pick(answer.headers, RETURNED),
  });
}

export { forward as GET, forward as POST };
```

### Vercel, without Next.js

```json vercel.json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "routes": [
    {
      "src": "/operon/api/sdk/(.*)",
      "dest": "https://analytics.operonstudio.tech/api/sdk/$1",
      "transforms": [
        { "type": "request.headers", "op": "delete", "target": { "key": "cookie" } }
      ]
    },
    {
      "src": "/operon/api/content/(.*)",
      "dest": "https://operon-compose-backend.onrender.com/api/content/$1",
      "transforms": [
        { "type": "request.headers", "op": "delete", "target": { "key": "cookie" } }
      ]
    }
  ]
}
```

`transforms` removes your cookies from anything else that reaches the path.

### Cloudflare

A Worker on that path of your site:

```ts worker.ts
const TARGETS: Record<string, string> = {
  "/operon/api/sdk/": "https://analytics.operonstudio.tech",
  "/operon/api/content/": "https://operon-compose-backend.onrender.com",
};

// Only these go on to Operon. Cookies stay with you.
const SENT = ["content-type", "origin", "x-operon-key"];
const RETURNED = ["content-type", "cache-control", "vary"];

function pick(from: Headers, names: string[]) {
  const picked = new Headers();
  for (const name of names) {
    const value = from.get(name);
    if (value) picked.set(name, value);
  }
  return picked;
}

async function forward(request: Request) {
  const { pathname, search } = new URL(request.url);
  const path = Object.keys(TARGETS).find((start) => pathname.startsWith(start));
  if (!path) return new Response("Not found", { status: 404 });

  const headers = pick(request.headers, SENT);
  // The country Cloudflare worked out, for page views. Leave these two lines out if
  // you do not want it counted.
  const country = request.headers.get("cf-ipcountry");
  if (country) headers.set("x-operon-country", country);

  const answer = await fetch(
    TARGETS[path] + pathname.slice("/operon".length) + search,
    {
      method: request.method,
      headers,
      body: request.method === "POST" ? await request.text() : undefined,
    },
  );
  return new Response(answer.body, {
    status: answer.status,
    headers: pick(answer.headers, RETURNED),
  });
}

export default { fetch: forward };
```

```json wrangler.jsonc
{
  "name": "operon-path",
  "main": "worker.ts",
  "compatibility_date": "2026-12-01",
  "routes": [{ "pattern": "shop.example/operon/*", "zone_name": "shop.example" }]
}
```

### Something else

Forward `/operon/api/sdk/` to `https://analytics.operonstudio.tech/api/sdk/` and `/operon/api/content/` to `https://operon-compose-backend.onrender.com/api/content/`. Keep the method, the body, what comes after `?`, and the `Content-Type`, `Origin` and `x-Operon-key` headers. Leave out `Cookie` and `Authorization`.

### The visitor's country

Only for [page views](/docs/sdk#page-views). Through your own domain Operon sees your server and not the visitor, so it counts no country unless you name it. The Next.js example does so on Vercel, and the Worker on Cloudflare. Elsewhere, send two letters such as `ES` in the `x-Operon-country` header if your host knows them. With `vercel.json` alone there is no country.

## 3. Check it

Open this on your site. It answers `401` with `missing API key`, which means Operon got the request:

```bash Terminal
curl -i https://shop.example/operon/api/sdk/config
```

If your site's own page comes back, the path is not forwarded. The SDK then says so in the browser's console.

If your project has a list of [allowed sites](/docs/security#allowed-sites), it works the same, because `Origin` is passed on.
