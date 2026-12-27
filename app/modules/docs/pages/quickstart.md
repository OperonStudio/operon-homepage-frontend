You need a site you can change and about four things from Operon: a project, a key, a collection and a tracker. An agent can do all of this for you, see [Quickstart with an agent](/docs/agent-quickstart).

## 1. Make a project

[Create an account](/register) and name your workspace. It starts with three environments: Development, Staging and Production.

In Studio, open **Projects** and create one. A project is one site or app.

## 2. Make a Development key

In Studio, open **API keys**, choose Development and create a key for your project. Copy it now, because it is shown once. Only an owner of the workspace can make keys.

The key is made to be public, so it can ship in your site. Keep it in an environment variable anyway: it is the only thing that differs between your laptop and your live site.

```bash .env.development
VITE_OPERON_KEY=your-development-key
```

The name is for Vite. Next.js needs `NEXT_PUBLIC_OPERON_KEY`, read as `process.env.NEXT_PUBLIC_OPERON_KEY`.

## 3. Install the SDK

```bash Terminal
npm install @operon-studio/sdk
```

Start it once, where your app starts in the browser. `project` is the project's name, exactly as you wrote it in Operon, or its ID.

```ts operon.ts
import { init } from "@operon-studio/sdk";

init({
  uniqueId: "data-operon-id",
  apiKey: import.meta.env.VITE_OPERON_KEY,
  project: "My shop",
});
```

To count page views too, add `pageViews: true`. It is off by default, see [Page views](/docs/sdk#page-views).

The SDK works in the browser. If your pages are rendered on a server, see [Server rendering](/docs/sdk#server-rendering).

## 4. Show content from Operon

In Compose, open **Content**, choose your project and create a collection called `home-hero` with one field, `title`. Then ask for it:

```ts hero.ts
import { getContent } from "@operon-studio/sdk";

const FALLBACK = { title: "Lamps for quiet rooms" };

const hero = await getContent<{ title: string }>("home-hero").catch(
  () => FALLBACK,
);

const heading = document.querySelector("h1");
if (heading) heading.textContent = hero.title;
```

Keep your own words as the fallback, so the page still reads well when Operon does not answer.

Change the title in Compose, choose **Publish**, and reload. An answer may be reused for 30 seconds before a browser asks again.

## 5. Count a click

Put `data-operon-id` on an element. The value is yours to choose.

```html Your page
<button data-operon-id="buy-button">Buy</button>
```

In Analytics, open **Visual editor**, enter the address of your page, click the button and name the event `buy_clicked`. Your site has to allow the frame first, see [Visual editor setup](/docs/visual-editor).

Open your site in a normal tab, click the button, and look at **Event log** in Analytics. Events are sent every three seconds. If nothing comes, see [Troubleshooting](/docs/troubleshooting#no-events-arrive).

## 6. Go live

1. In Compose, open the collection and choose **Promote** to copy it to Production. Only an owner can.
2. Make a Production key in Studio and give it to your live site.
3. In Analytics, open **Trackers** in Development and choose **Promote** to copy them to Production.
