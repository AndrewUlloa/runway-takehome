---
title: Install the plugin
summary: Teach your coding agent to use Runway Dev. One install adds the skills and connects your account.
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: Connect without the plugin
  - /guides/setup: Create the key your app needs
---

## What it adds

- **A connection to your account.** Your agent can check models, limits and prices, set up Model Routers, manage Characters and find out why a task failed.
- **Skills.** These show the agent how to use the SDKs, models, Model Routers, Characters, Recipes and Workflows.

The plugin doesn't make images or video. Your app does that through the API.

## Codex

Run this in a terminal. The last line opens your browser so you can sign in. Then start a new session.

::sample install-the-coding-agent-plugin--codex

You can also find Runway Dev in the **Plugins** tab, or type `/plugins` in the Codex command line. Install it from one place only. The Codex extension for code editors doesn't support plugins.

## Cursor

Type this in the Agent chat, then select **Install**.

::sample install-the-coding-agent-plugin--cursor

Or open **Customize** in the sidebar and search for Runway Dev.

## Grok Bot

On a Mac with Grok Bot installed, run this and confirm with **Add**. You should then see Runway Dev under **Installed** in **Connect apps**.

::sample install-the-coding-agent-plugin--grok-bot

## Claude Code

Run this in a terminal, sign in, then start a new session. It also works for the Code tab of the Claude desktop app.

::sample install-the-coding-agent-plugin--claude-code

Before version 2.1.186, sign in by running `/mcp` in a session instead of using the last line.

If you already have an older plugin, update it and restart.

::sample install-the-coding-agent-plugin--claude-code-update

In Claude, the connection can't create a new Character. Create it in your account first.

## Other agents

[Connect the MCP](/guides/mcp), then install the skills. Replace `<agent>` with your agent's name, such as `gemini-cli` or `github-copilot`.

::sample install-the-coding-agent-plugin--other-agents

Every integration needs the first two skills. Add others for what you build, and add `-g` to install them for all your projects.

| Skill | Covers |
| --- | --- |
| `runway-dev-setup` | Your account and project |
| `runway-dev` | Docs, keys, SDKs and errors |
| `runway-dev-models` | Video, image and audio models |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | Characters and live sessions |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | Published workflows |

> [!WARNING] Install the skills one way
> The plugin already includes them. If you also install them on their own, the agent loads every skill twice.

## Check that it works

Ask your agent which Runway Dev account it is signed in to. Then try a first task, such as "Help me find out why this Runway task failed."

Complete the sign-in yourself, and keep your API key out of the plugin's settings.
