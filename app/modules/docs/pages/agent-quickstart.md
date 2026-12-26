Operon has an MCP server, so a coding agent can set it up: it reads your code, makes the content, rules and trackers in Development, adds the SDK and checks that an event arrives. You sign in with your browser. There is no key or token to paste.

You need an Operon account with a workspace. [Create one](/register) first.

## 1. Connect your agent

The address is the same for every agent:

```text Address
%MCP_URL%
```

### Claude Code

Run both in your site's folder. The second one opens your browser. Choose **Allow**.

```bash Terminal
claude mcp add --transport http operon %MCP_URL%
claude mcp login operon
```

### Codex

```bash Terminal
codex mcp add operon --url %MCP_URL%
codex mcp login operon
```

### Cursor

Save this in your site's folder. If the file exists, add the `operon` part to it. Then find operon in Cursor's list of MCP servers and connect it.

```json .cursor/mcp.json
{
  "mcpServers": {
    "operon": { "url": "%MCP_URL%" }
  }
}
```

### VS Code

Save this in your site's folder, open the file and choose **Start** above `operon`.

```json .vscode/mcp.json
{
  "servers": {
    "operon": { "type": "http", "url": "%MCP_URL%" }
  }
}
```

### Another agent

Add a remote MCP server with the address above. The transport is Streamable HTTP and the sign-in is OAuth.

## 2. Allow it

The browser page shows which agent is asking and what it can do. Choose the workspace and **Allow**. The connection lasts 30 days, and you can end it at any time in Studio under **Connected agents**.

## 3. Say what you want

```text Prompt
Set up Operon for this site with the operon MCP server.

Call explain_operon and get_workspace first, then read the code here.
Before you create anything, show me a short plan: the project, the
collections and their variants, the context variables, the rules and the
trackers, with the exact words of all content. Then wait for my yes.

Work in Development. Prove each rule with simulate_visitor. Install the SDK
with get_install_steps, keep my current words as the fallback, and do not
tell me it works before check_events shows an event.
```

Studio has a longer version of this prompt on its start page.

## 4. Read the plan, then say yes

Operon tells every agent to propose a plan and wait. That is an instruction, and an agent could ignore it. What it cannot get around is on the server: it works in Development only, and it has no tool to publish, delete or invite. See [what an agent cannot do](/docs/mcp#what-an-agent-cannot-do).

## 5. Publish it yourself

When you like what you see, open the collection in Compose and choose **Promote**. Do the same under **Trackers** in Analytics, and make a Production key for the live site. Only a person who owns the workspace can do this, not the agent.
