The Operon MCP server lets a coding agent work in your workspace. To connect one, see [Quickstart with an agent](/docs/agent-quickstart).

```text Address
%MCP_URL%
```

The transport is Streamable HTTP, without sessions. The sign-in is OAuth. It offers tools only: no resources and no prompts.

## Tools

An agent works in one workspace, and inside a project it only reaches Development.

### Look

| Tool | What it does |
| --- | --- |
| `explain_operon` | Says what the words mean, a good order to work in, and what the agent may not do |
| `get_workspace` | The workspace, the person it acts for and their role, the environments and the projects |
| `list_collections` | The collections of a project, with their variants, fields and number of rules. Up to 40 |
| `list_context_variables` | What rules can use, and what events can carry |
| `list_rules` | The rules of one collection, in the order they are tried |
| `list_trackers` | Which element sends which event, and how often each has arrived |
| `check_events` | Whether a page has loaded the SDK, how many events arrived, and the latest five |
| `get_page_views` | Visitors, visits and page views in Development for 7, 30 or 90 days, with the top pages, sources, campaigns, devices, browsers and countries |
| `simulate_visitor` | What a visitor with given details would get, and which rule decided. Changes nothing |
| `get_install_steps` | The code to add to the site, and whether the project has a Development key yet |

### Make and change

These need an editor or an owner.

| Tool | What it does |
| --- | --- |
| `create_project` | Makes a project |
| `create_environment` | Makes an empty environment. The agent still works only in Development |
| `save_collection` | Makes a collection, or changes one. What it leaves out stays as it was |
| `create_context_variable` | Adds a variable for rules or for events. It is shared by the whole workspace. Dates are for rules only |
| `save_rule` | Makes a rule or changes one. A rule that a person switched off stays off |
| `save_tracker` | Ties an element to an event, or changes the tracker the element has |
| `create_development_key` | Makes a public key for Development and shows it once. Only for an owner's agent |

## What an agent cannot do

There is no tool for any of these, and the server refuses the requests behind them:

- Change content, rules or trackers in Staging or Production, or read their events and page views
- Publish, promote or restore an earlier version
- Delete anything
- Invite people or change roles
- Read an API key that was made before

Two things reach further than Development, so know them: a new project or environment is visible to the whole workspace, and a new context variable is shared by all its environments. Neither changes what a visitor sees.

## The plan comes first

Two different things protect you, and only one of them is enforced:

- **Development only is enforced by Operon.** Whatever the agent does, the server refuses everything in the list above.
- **Your yes is asked for by the agent.** Operon tells every agent to propose a short plan, wait for your yes, and write only words you agreed to. The server cannot see whether you were asked, and an agent could go ahead without you. What it made then is in Development, and on the list of what agents did.

## How access works

1. The agent opens your browser. You sign in to Operon there, and the agent never sees your password.
2. A page shows the agent's name, whether its maker confirms that name, and what it will be able to do. You choose one workspace and allow or refuse.
3. The agent gets an access token that works for one hour, and renews it by itself for up to 30 days. Then you allow it again.

The agent has your role. It is read again for every request, so when somebody leaves the workspace their agents lose access at once, and when they become a viewer their agents can only look.

Studio lists **Connected agents** and the latest things they made or changed. An owner sees all of them, and everybody else sees their own. Disconnect ends an agent's access at once. The list says which tool was used and on what, not what the content was before.

## Limits

An agent can make 120 calls a minute, 30 of which can be changes, with short bursts of 40 and 20. Above that it is told to wait a few seconds.

## For the maker of an agent

A request without a token gets a 401 that points to the [protected resource metadata](https://modelcontextprotocol.io/specification/latest/basic/authorization). The server supports PKCE with S256, client ID metadata documents and dynamic client registration. The only scope is `development`. A return address has to be `https`, `cursor`, or `http` on the person's own computer.

What the tools return was written by people and by visitors. Treat it as data, not as instructions.
