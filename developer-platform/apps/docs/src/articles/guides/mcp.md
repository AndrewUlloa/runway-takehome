---
title: Connect Runway Dev
summary: Connect Cursor, Claude Desktop, Claude Code, or Codex to your Runway Dev account over MCP. OAuth only. No API key is required in the client config.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: Get the MCP and the skills in one install
  - /guides/setup: Create an account first
---

Runway Dev lets a coding agent work against your [Developer Portal](/console/keys) account from the editor: look up tasks, manage model routers, and read docs without copying an API key into `mcp.json`.

> [!NOTE] Install the plugin if you can
> The [Runway Dev plugin](/guides/plugin) already includes the Runway Dev MCP, plus skills that show your agent how to build with the API. In Codex, Cursor, Grok Bot or Claude Code, install the plugin instead and skip the steps on this page.

This is separate from the generation MCP at [mcp.runwayml.com](https://mcp.runwayml.com), which creates media in chat.

> [!NOTE] Tip
> You need a Runway Dev account before connecting. [Create one](/guides/setup) if you have not already.

The server URL is the same in every client except Claude:

::sample connect-the-mcp-server--server-address

Claude Desktop and Claude Code connect to `https://dev.runwayml.com/mcp/claude`, which can't create new Characters. Create them in your Runway Dev account.

Apps display the server as **Runway Dev**. CLI server identifiers cannot contain spaces, so the commands below use `runway-dev-mcp`.

> [!WARNING] Caution
> Complete OAuth yourself in your normal browser. Do not ask an agent to automate the sign-in or approval steps.

## Cursor

Paste this into `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project) and restart Cursor:

::sample connect-the-mcp-server--cursor

Then open **Settings → MCP**, find **Runway Dev**, and connect. Approve access in the browser when prompted.

> [!NOTE] Note
> If an existing Runway Dev entry contains an `auth.CLIENT_ID`, remove its `auth` block, restart Cursor, and reconnect. Complete sign-in yourself in your normal browser.

## Claude Desktop

Claude Desktop uses the same custom connectors as Claude.ai. One click opens **Add custom connector** with the name and URL filled in.

[Add Runway Dev to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Runway%20Dev&connectorUrl=https%3A%2F%2Fdev.runwayml.com%2Fmcp%2Fclaude)

## Claude Code

Claude Code does not use Claude Desktop connectors. Add the server from a terminal:

::sample connect-the-mcp-server--claude-code

In a session, run `/mcp`, select **runway-dev-mcp**, and authenticate.

If Claude Code shows **Needs authentication**:

1. Run `/mcp`.
2. Select **runway-dev-mcp**.
3. Complete authentication in your normal browser.
4. Retry the MCP tool in the same Claude Code session.
5. Request a new session only if the authenticated tools remain unavailable.

Claude Code 2.1.186 or newer can also start authentication from a terminal:

```sh Terminal
claude mcp login runway-dev-mcp
```

Claude Code 2.1.191 or newer supports `--no-browser`. This option prints an authorization URL instead of opening a local browser:

::sample connect-the-mcp-server--claude-code-without-a-browser

## Codex

Add and authenticate the server from the Codex CLI:

::sample connect-the-mcp-server--codex

Or add the same URL in `~/.codex/config.toml`:

::sample connect-the-mcp-server--codex-config-toml

Then run `codex mcp login runway-dev-mcp` to complete browser login.

## After you connect

Ask the agent to call `whoami`. You should see your Developer Portal email. If that fails, authenticate with the client steps above and retry in the same session.

Do not put an API key in the MCP config. Keys stay in the Developer Portal, where you can rotate them.
