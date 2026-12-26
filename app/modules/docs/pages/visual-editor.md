The visual editor in Operon Analytics opens your real page in a frame. You click an element, name the event, and it is counted. Your site has to run the SDK and allow the frame.

## 1. Run the SDK on the page

Call `init` as in the [quickstart](/docs/quickstart#3-install-the-sdk), and put `data-operon-id` on every element you may want to count. The editor lists only elements that have it.

## 2. Allow the frame

Send this response header with your pages:

```text Response header
Content-Security-Policy: frame-ancestors 'self' https://analytics.operonstudio.tech
```

If you already send a `Content-Security-Policy`, add the address to its `frame-ancestors`. A second header does not loosen the first. Remove `X-Frame-Options` if you send it.

A `<meta>` tag does not work for this. Browsers ignore `frame-ancestors` there.

### Next.js

```js next.config.mjs
export default {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self' https://analytics.operonstudio.tech",
          },
        ],
      },
    ];
  },
};
```

### Vercel

```json vercel.json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "frame-ancestors 'self' https://analytics.operonstudio.tech"
        }
      ]
    }
  ]
}
```

## 3. Open your page

In Analytics, open **Visual editor** and enter the address. While your page is in the frame it is being edited, so it sends no events.

## A site on your own computer

You can open `http://localhost:3000` in the editor. Chrome then asks whether `analytics.operonstudio.tech` may reach devices on your local network. Choose **Allow**, or the frame stays empty. If you refused before, change it in the site settings beside the address bar and reload.

## If the project lists its sites

A project can have a list of allowed sites, in Compose under the project's settings. When the list has an address, the editor opens only those. `localhost` still works in Development.

## What the SDK accepts from the frame

The SDK listens to one address only, `https://analytics.operonstudio.tech`, and only when that page is the frame's parent. Another site that frames yours cannot drive it.
