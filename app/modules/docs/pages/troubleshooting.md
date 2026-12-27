Open your browser's console first. The SDK writes one line starting with `[Operon]` for each kind of problem it sees. Your visitors do not see these lines: they show on `localhost` only, until you run this on your live site and reload.

```js Browser console
localStorage.operon_debug = "1";
```

## No events arrive

Check these in order.

1. **An ad blocker.** Many block requests to analytics addresses. The console says `[Operon] Nothing came back from …`. Turn it off for your site and reload.
   - **A private browser.** Brave and some others ask sites not to track. The console says `[Operon] This browser sends Global Privacy Control`, and no events are sent. Test in another browser.
2. **The key.** `[Operon] No apiKey, so nothing will be tracked.` means the variable is empty. In Vite its name has to start with `VITE_`, and in Next.js with `NEXT_PUBLIC_`. Restart your dev server after a change.
3. **The environment.** A Development key sends events to Development. Look at the same environment in Analytics.
4. **A tracker that is on.** Only active trackers send anything, and a tracker made in Development counts in Production only after an owner chose **Promote** under Trackers.
5. **The attribute.** The element needs `data-operon-id` with exactly the tracker's value, and `uniqueId` in `init` has to be `"data-operon-id"`.
6. **Your Content-Security-Policy.** If you send one, `connect-src` has to allow `https://analytics.operonstudio.tech`, and `https://operon-compose-backend.onrender.com` for content.
7. **The visual editor.** A page inside a frame sends no events. Open it in its own tab.
8. **Time.** Events are sent every three seconds, and a new tracker can take 30 seconds to reach an open page.

## No page views

1. **They are off by default.** `init` needs `pageViews: true`, and version 1.3.0 of the SDK or later.
2. **The page is left out.** Look at `exclude`.
3. **The browser.** One that sends Global Privacy Control is not counted, and neither is one that a test drives.
4. **The environment.** The key decides it. Choose the same one in Analytics.

Then go through the list above, because page views travel with the events.

## 429: too many requests

One project sent more than 1,200 requests in a minute in one environment. The SDK waits and sends again, so a short peak loses nothing. If it goes on, somebody may be using your key. Make a new one, move your site to it and revoke the old one.

## 401: missing or invalid API key

| Message | Reason |
| --- | --- |
| `missing API key` | The request had no `x-Operon-key` header. The variable is probably empty in this build. |
| `invalid API key` | The key was revoked, or was not copied in full. Make a new one, because the old one cannot be shown again. |

Variables such as `VITE_OPERON_KEY` are written into your site when it is built. After changing one on your host, build again.

## 403: a key in the wrong place

| Message | Reason |
| --- | --- |
| `this is a secret server key` | A website sent a key that starts with `ops_`. Revoke it and use a website key. |
| `this is a website key` | Your server sent a key that starts with `opc_`. Make a server key. |
| `server events cannot be sent from a browser` | Send them from your server. |

## 403: not one of this project's allowed sites

The project lists its sites, and this address is not on the list. An owner can add it in Compose, under the project's settings. `www` and other subdomains count as separate sites.

## 404 when reading content

| Message | Reason |
| --- | --- |
| `this API key belongs to a different project` | `project` in `init` is not the name or ID of the key's project. |
| `no collection with that name or id in this project` | Check the spelling. Capitals count. |
| `nothing has been published to this environment yet, promote it first` | The collection is empty in the key's environment. |

## The wrong variant is shown

Open **Simulator** in Compose, enter what your site sends, and it shows which rule decided and why the others did not. The usual reasons:

- The site did not send the value. A condition on a missing value never matches.
- The value differs, such as `es` and `ES`.
- A rule with a lower priority number matched first.
- An answer from the last 30 seconds was reused.

## The visual editor is empty

- The site has to send the `frame-ancestors` header and no `X-Frame-Options`, see [Visual editor setup](/docs/visual-editor#2-allow-the-frame).
- For a site on your own computer, Chrome has to be allowed to reach your local network.
- `init` has to run on that page. An ad blocker can stop it.

## window is not defined

Version 1.2.0 of the SDK and earlier could not be imported on a server. Update to 1.3.0, see [Server rendering](/docs/sdk#server-rendering).

## The first request is slow

Operon's services can go to sleep when nobody uses them, and the first request after that can take up to a minute. The SDK waits 3 seconds, then uses the last content this browser had. On a first visit there is none, so keep your own words as the fallback and do not hold back the page. An agent may have to try a second time to connect.

## I forgot my password

Choose **Forgot password?** on the sign-in page. The email has a link that works once, for one hour. It is sent only if the address has an account, and the page does not tell you which. Look in spam if it does not come.

The link signs out every browser you were signed in with.
