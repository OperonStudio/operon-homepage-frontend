## Workspace

One team's space. It holds the people, the projects and the environments. A person is a viewer, an editor or an owner, see [roles](/docs/security#who-can-change-what).

## Project

One site or app. A project spans every environment, so your code uses the same project name everywhere.

## Environment

A separate copy of the content, the rules, the trackers and the events. A new workspace has Development, Staging and Production, and you can add others. The API key decides which environment answers, not the address.

## Collection

One piece of content with its fields, such as `home-hero` with a `title` and a `button`. Your site asks for it by name.

Saving a collection makes a new version, and that version is live in its environment at once. There is no separate draft: Development is where you try things. Earlier versions are kept, and an owner can restore one, which adds a new version made from the old one.

## Variant

One version of a collection's fields. Every collection has a variant called `default`. Others, such as `spain`, usually have the same fields with other words.

## Rule

"When `country` is `ES`, show `spain`." A rule belongs to a collection, has one or more conditions, and either shows a variant or hides the collection.

- Rules are tried from the lowest priority number up. The first one that matches decides.
- Every condition of a rule has to match.
- When no rule matches, the visitor gets `default`.
- A condition on a value your site did not send never matches, not even with `!=`.
- Text is compared exactly. `ES` is not `es` and not `Spain`.
- A collection without rules of its own uses the rules of its project, if there are any.

The operators are `=`, `!=`, `>`, `<`, `>=`, `<=` and `contains`. Text takes `=`, `!=` and `contains`. Yes or no values take `=` and `!=`. Numbers and dates take all but `contains`. A date has to be sent in full, such as `2026-12-26T00:00:00Z`.

## Context

What your site tells Operon about a visitor. Operon finds out nothing by itself: no country lookup, no profile. There are two lists, one in each product:

- **In Compose**, a context variable is something a rule can use. You send its value with each request for content.
- **In Analytics**, it is something an event can carry. You register its value with `setContext`, and only events set up to carry it send it.

## Tracker

Ties one element on your page to one event: "when `buy-button` is clicked, send `buy_clicked`". It finds the element by its `data-operon-id`. An element has at most one tracker in each environment.

A tracker counts on one of these: `click`, `form_submit`, `change`, `visible`, `hover` or `focus`. New and changed trackers reach open pages within about 30 seconds, without a release.

## Event

One time that a tracker fired, with the address of the page and any details you chose.

## Page view

One time that somebody saw a page. It needs no tracker, and your site turns it on once, see [Page views](/docs/sdk#page-views). Operon counts them for each day and keeps no list of who saw what.

A **visitor** is one browser, and a **visit** is what it looks at with less than half an hour between two pages. Somebody who comes back on three days is one visitor in the week and three visits.

## Promote

Copies what you tested from one environment to another. You see what changes there first, and only an owner can do it. A connected agent cannot.

- **A collection**, in Compose: all its variants and its own rules. The target gets a new version, so its history is kept.
- **Trackers**, in Analytics: the ones you choose. A tracker that is already there is replaced and keeps its count. Its old settings are not kept. One that is only in the target stays.

API keys are **not** copied. Make one in each environment.

Rules set for a whole project, and context variables, are shared by every environment, so a change to them is live in all of them.
