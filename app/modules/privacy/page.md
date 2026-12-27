Operon is run by Devansh Kumar Gupta, an individual in India. This page is about operonstudio.tech, Studio, Compose and Analytics. "We" means Operon.

Contact: [devanshkg19@gmail.com](mailto:devanshkg19@gmail.com)

## If you visit our site

We use our own product to count what happens on our public pages and in the Compose console. We never count the sign-in, sign-up, password and settings pages, or the page where you let an agent in.

- **Page views.** For each page: its path with ids hidden, the time, whether you use a phone, tablet or computer, the name of your browser, and the country our host works out from your connection. For the page you arrive on, also the name of the site you came from and the campaign named in the link. We do not keep a list of views. We keep totals for each day, and one record for each browser, described below.
- **Clicks on some links and buttons**, such as "Start for free". For each click: its name, the address of the page without private parts, the time, and two random ids, one for your browser and one for your visit.

The ids are made at random in your browser. They are not your name, your email address or your account. We do not store your IP address with any of this.

The record for each browser has a hash of its random id, the day and time it was last here, and the start of the ids of its last visit and last views, so nothing counts twice.

If your browser sends Global Privacy Control, we count nothing. You can also [opt out](#opt-out) with the button on this page.

## If you have an account

We store:

- **Your account:** name, email address, a bcrypt hash of your password, and when the account was made and changed. We cannot read your password.
- **Your workspaces:** their names, environments and members with their roles, and what you make in them: projects with their site addresses, content, rules, trackers, context variables and shortcuts. Content versions, trackers and projects record who made them.
- **Password links:** when you ask for a new password, a hash of the link, which works for one hour.
- **Invitations:** the email address you invite, the role, who invited them and when it ends.
- **API keys:** a hash, the first characters, a name and dates. Not the key.
- **Connected agents:** the agent's name, hashes of its tokens, when it connected and was last used, and a list of what it made or changed with the name of the thing.
- **Usage:** how many content requests each workspace gets, by day.

We use this to give you the service you signed up for, and to keep it safe. We do not sell it, and we show no ads.

## Cookies and browser storage

The public pages set no cookies, unless you opt out. They load nothing from other companies.

| Cookie | What for | How long |
| --- | --- | --- |
| `access_token` | Keeps you signed in | 15 minutes, then renewed |
| `refresh_token`, `csrf_token` | Keep you signed in, and safely | 7 days, renewed while you use Operon |
| `operon-workspace`, `operon-project`, `operon-environment` | Remember what you had open in our consoles | 1 year |
| `operon-opt-out` | Only if you opt out: remembers it | 400 days, renewed when you visit |

For counting, your browser's `localStorage` holds `operon_anonymous_id` (the random id for the browser), `operon_session` (the random id for the visit, new after 30 quiet minutes), `operon_sdk_config` (the list of what to count) and, if you opt out here, `operon_opt_out`. The consoles also keep your messages in Studio's message box and some view settings there.

## If you visit a customer's site

Other sites use Operon too. Each one decides what is counted there, and we store it for them.

- **For each event:** its name, the marked element, how it was triggered, the address of the page, the details the site chose, the time, a random id for the browser and one for the visit. The record has no IP address and no browser name.
- **For page views, if the site turned them on:** the same daily totals and record for each browser as on our site.

The Operon script sets no cookies. It uses the `localStorage` entries above, and `operon_content` for the last content it showed and the visitor details that content was chosen by, for 7 days.

If your browser sends Global Privacy Control, the script sends no events, unless the site turned that off. A site can also report events from its own server, such as a purchase. Those have no random ids.

When a site asks for content, it can send details such as a country or plan. We use them to choose the content and do not store them with a visitor.

If you want to see or delete something, ask the site first. If they cannot help, write to us and name the site.

## How long we keep it

- **Clicks, other events and daily totals:** as long as the owner of the workspace chose, from 30 days to 2 years, or for good. New workspaces start with 13 months, and so does ours. Older ones are deleted by themselves.
- **The record for each browser:** 90 days after its last page view, or less if the workspace keeps events for less.
- **Everything else in a workspace:** until somebody deletes it. Deleting a project, an environment or a workspace deletes what is in it.
- **Your account:** until you delete it.

If our database host has a backup, deleted data can stay in it until the backup is replaced.

## Who helps us run Operon

| Company | What for |
| --- | --- |
| Vercel | The website and the consoles |
| Render | The services behind them |
| MongoDB Atlas | The database |
| Resend | Emails: invitations, new passwords and notices about your password |

They may store data outside your country. Their servers see the IP address of whoever connects, and keep logs of their own. Our services log the path of each request and the address of the connection it came through. To stop abuse they also hold IP addresses in memory for a short time, and do not save them to the database.

## Delete your data

- **Your account:** delete it yourself under [Settings](/studio/settings) in Studio. That also deletes the workspaces nobody else is in. If others are in a workspace and you are its only owner, make somebody else an owner or delete it first. In a workspace that goes on without you, what you made stays, marked with an id that no longer leads to a name.
- **What we counted on our site:** write to us with the random id shown [above](#opt-out). Without it we cannot tell which records are yours. Copy it before you opt out, because opting out deletes it from your browser. The Compose console has an id of its own, kept as `operon_anonymous_id` in the storage of that address. Daily totals name nobody, so nothing can be taken out of them.
- **Anything else:** write to [devanshkg19@gmail.com](mailto:devanshkg19@gmail.com).

## Your rights

Depending on where you live, you can ask to see your data, correct it, get a copy, have it deleted, or object to how it is used. Write to us and you get an answer within 30 days. You can also complain to the data protection authority where you live.

If this page changes, the date at the end changes too.
