## API keys

There are two kinds. The one on your website starts with `opc_`. It belongs to one project in one environment, and your site sends it in the `x-Operon-key` header.

It is made to be public. Anyone can find it in your site's code, so it only does what your visitors can already see:

| A key can | A key cannot |
| --- | --- |
| Read the content that is live in its environment | Change content, rules or trackers |
| Read the list of active trackers | Read events |
| Send events for those trackers, and page views | Sign in, or reach another project or environment |

Do not put a secret in a collection. Whoever has the key can read every field, and can send any visitor details to see each variant.

The other kind starts with `ops_` and is for your server only. It is a secret, and does one thing: [send events](/docs/sdk#send-an-event-from-your-server), such as purchases. It reads nothing. Operon refuses it when the request comes from a browser, so a website that has it by mistake does not work. Revoke such a key at once, because anyone who copied it can use it from their own server.

For both:

- **Shown once.** Operon stores a SHA-256 hash of the key, so nobody can read it back.
- **Changed without a gap.** Make a second key, move your site to it, then revoke the first. Both work until you revoke one.
- **Revoked at once.** The next request with a revoked key gets a 401. An answer already kept by a browser or a cache can still be shown for a few minutes.

Only an owner can make or revoke a key.

## Allowed sites

An owner can list the addresses of a project's sites, in Compose under the project's settings. Analytics then refuses events from pages on any other address. When the list has an address, `localhost` is accepted in Development only.

This stops other websites. It does not stop a program outside a browser, which can claim to be any site. It does not limit who can read content.

## Who can change what

| Role | Can |
| --- | --- |
| Viewer | Look at everything in the workspace |
| Editor | Also make and change projects, make, change and delete content, rules and trackers, and add environments |
| Owner | Also promote, restore an earlier version, delete projects, environments and the workspace, choose how long events are kept, and manage keys, people and allowed sites |

Saving content in Production makes it live at once, and an editor can do that. Promote is for moving what you tested, not a lock on Production.

## Agents

An agent signs in through your browser with OAuth and PKCE. It never sees your password. It gets your role in one workspace, works in Development only, and cannot publish or delete. See [how access works](/docs/mcp#how-access-works).

## What Operon stores about your visitors

For each event: its name, the element's `data-operon-id`, how it was triggered, the address of the page, the details you set up, the time, and two random ids, one for the browser and one for the visit.

The address has no query string and no hash, apart from `utm_source`, `utm_medium` and `utm_campaign`. Operon removes them before it stores an event, and from version 1.3.0 on the SDK does not send them. The path is kept, so [hide parts of it](/docs/sdk#hide-parts-of-an-address) if it can name a person.

The event record has no field for an IP address or a browser name.

If you turn on [page views](/docs/sdk#page-views), Operon keeps no list of them. It keeps two things:

- **Totals for each day**: how many views, visits and visitors, and how often each page, source, campaign, device, browser and country came up. Up to 300 pages a day are told apart, and the rest are counted together.
- **One record for each browser**: a hash of its random id, the day and time it was last here, and the start of the ids of its last visit and its last views, so nothing counts twice. It has no page, country, device or IP address in it, and is deleted 90 days after the last page view.

An owner chooses how long events are kept, under [Settings](/studio/settings) in Studio: 30 days to 2 years, or for good. New workspaces start with 13 months. Older events and daily totals are deleted by themselves.

In the visitor's browser, the SDK uses `localStorage` and sets no cookies:

| Name | What |
| --- | --- |
| `operon_anonymous_id` | A random id for this browser |
| `operon_session` | A random id for this visit, renewed after 30 quiet minutes |
| `operon_sdk_config` | The last list of trackers |
| `operon_content` | The last content, and the visitor details it was chosen by, for 7 days |
| `operon_opt_out` | Only after `optOut()`: that this browser is not tracked |
| `operon_debug` | Only if you set it: shows the SDK's messages in the console |

Depending on where your visitors are, you may have to tell them or ask them first. The SDK does neither for you: call `init` after they agree. It does respect [Global Privacy Control](/docs/sdk#global-privacy-control), and gives you [`optOut`](/docs/sdk#optout-and-optin) for a switch on your site.

An event from your server has its name, the details you send and the time, and nothing about the visitor.

What you pass to `getContent` is used to choose a variant and is part of the request's address. Do not send names or email addresses.

## Deleting

| Delete | What goes |
| --- | --- |
| An environment | What every project has in it: content, trackers, events, page views and keys |
| A project | The same, in every environment |
| A workspace | Everything in it, for everyone |
| Your account | You, your agents' access, and the workspaces nobody else is in |

It happens at once and cannot be undone. Sites that use a deleted key stop receiving content, and show their own words again.

## Your account

Passwords are stored as bcrypt hashes. A session is kept in cookies that end after 7 days without use.

Change your password under [Settings](/studio/settings) in Studio. That signs out every other browser within a minute. Connected agents keep working until you disconnect them.
