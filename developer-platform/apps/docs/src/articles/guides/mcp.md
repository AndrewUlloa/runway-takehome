---
title: Connect the MCP
summary: Let a coding agent look up tasks, manage routers and read the docs from your editor.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: Get the MCP and the skills in one install
  - /guides/setup: Create an account first
---

## Before you start

You need a [Runway Dev account](/guides/setup). If you use Codex, Cursor, Grok Bot or Claude Code, [install the plugin](/guides/plugin) instead. It includes this connection.

This MCP works with your developer account. It is separate from the one at mcp.runwayml.com, which makes images and video in a chat.

## Server address

Use this address in every client except Claude.

::sample connect-the-mcp-server--server-address

Claude uses `https://dev.runwayml.com/mcp/claude`. That version can't create a new Character, so create it in your account.

> [!INFO] Sign in yourself
> Each client opens your browser so you can approve access. Don't ask an agent to do that step, and don't add an API key to the settings.

## Cursor

Add this to `~/.cursor/mcp.json`, or to `.cursor/mcp.json` in one project. Restart Cursor, open the MCP settings and connect Runway Dev.

::sample connect-the-mcp-server--cursor

If an older entry has an `auth` block with a `CLIENT_ID`, remove that block and connect again.

## Claude Code

Add the server, then sign in.

::sample connect-the-mcp-server--claude-code

The second command needs version 2.1.186 or later. Before that, run `/mcp` in a session and choose `runway-dev-mcp`.

On a machine without a browser, version 2.1.191 or later can print the sign-in address for you.

::sample connect-the-mcp-server--claude-code-without-a-browser

If you see **Needs authentication**, run `/mcp`, choose the server and sign in. Then try the tool again in the same session.

## Claude desktop app

Open the connector settings and add a custom connector named Runway Dev, with the address `https://dev.runwayml.com/mcp/claude`. Claude Code doesn't share these connectors.

## Codex

::sample connect-the-mcp-server--codex

Or add the address to `~/.codex/config.toml`, then run the login command.

::sample connect-the-mcp-server--codex-config-toml

## Check the connection

Ask the agent to call `whoami`. It should answer with the email address of your account. If it doesn't, sign in again with the steps above.
