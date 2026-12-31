---
title: Install the Runway Dev plugin
summary: Install the Runway Dev plugin in Codex, Cursor, Grok Bot or Claude Code to give your coding agent the Runway Dev MCP and Runway Dev skills in one step.
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: Connect without the plugin
  - /guides/setup: Create the key your app needs
---

The Runway Dev plugin sets up your coding agent to build with Runway Dev in one install. It bundles two parts:

* **The Runway Dev MCP** connects the agent to your Runway Dev account. The agent can check which models your project can use, with their limits and prices, set up Model Routers, manage Characters and look into failed tasks and routing decisions.
* **Skills** show the agent how to integrate the API with the official SDKs and how to build with models, Model Routers, Characters, Recipes and Workflows.

The plugin does not generate media. Generations run in your app through the API.

> [!NOTE] Tip
> Install the plugin if your agent supports it: one install sets up both the Runway Dev MCP and the skills. Agents without plugin support can follow [Other agents](#other-agents).

## Codex

Run these commands in a terminal:

::sample install-the-coding-agent-plugin--codex

The last command opens your browser to sign in to your Runway Dev account. Start a new Codex session to use the plugin.

Runway Dev is also in the plugin directory that ChatGPT and Codex share. To install from there instead, open [Runway Dev in the plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6ad36f4026088191ac7238d242beecad), search for it in the **Plugins** tab or enter `/plugins` in Codex CLI. Install from one place only, so the agent does not load two copies of the skills.

The Codex IDE extension does not support plugins.

## Cursor

Type this in Cursor's Agent chat, then select **Install**:

::sample install-the-coding-agent-plugin--cursor

You can also open **Customize** in the sidebar, search for **Runway Dev**, select **Install** and choose user or project scope. The plugin is listed in the [Cursor Marketplace](https://cursor.com/marketplace/runway/runway-api).

## Grok Bot

Open [Runway Dev for Grok Bot](https://x.ai/bot/plugin/78556856), select **Add to Grok Bot** and confirm with **Add** in Grok Bot. On a Mac with Grok Bot installed, you can open the same install link from a terminal:

::sample install-the-coding-agent-plugin--grok-bot

Check that Runway Dev appears under **Installed** in **Connect apps**.

## Claude Code

Run these commands in a terminal:

::sample install-the-coding-agent-plugin--claude-code

The last command opens your browser to sign in to your Runway Dev account. On Claude Code versions older than 2.1.186, run `/mcp` in a session instead and select the Runway Dev server. Start a new Claude Code session to use the plugin. These steps also work for the Code tab in the Claude desktop app.

Inside a Claude Code session, you can also install it with `/plugin install runway-api@claude-plugins-official`. The plugin is listed as [Runway Dev in Anthropic's plugin directory](https://claude.com/plugins/runway-dev).

If you installed an earlier version of the plugin, update it, then restart Claude Code:

::sample install-the-coding-agent-plugin--claude-code-update

If you set up Runway Dev in Claude Code another way, remove that setup first so your agent doesn't load two copies.

The plugin connects to a Claude-specific MCP endpoint, which can't create new Characters. Create them in your Runway Dev account.

In Claude Chat and Cowork, install Runway Dev from the plugin directory to add the skills, then add the Runway Dev MCP as a connector. See [Connect Runway Dev](/guides/mcp#claude-desktop).

## Other agents

Agents that support MCP and Agent Skills but not the plugin can set up the same two parts separately.

1. Connect the Runway Dev MCP. The server URL is `https://dev.runwayml.com/mcp`. [Connect Runway Dev](/guides/mcp) has the setup for each client.

2. Install the skills, replacing `<agent>` with your agent's name from the [supported agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) list, such as `gemini-cli` or `github-copilot`:

::sample install-the-coding-agent-plugin--other-agents

This installs `runway-dev-setup` and `runway-dev`, which every integration needs, plus `runway-dev-models` for model endpoints. To build with Model Routers, Characters, Recipes or Workflows, add that skill too, for example `--skill runway-dev-characters`.

## Skills

The plugin includes all seven skills. When you install skills separately, always include `runway-dev-setup` and `runway-dev`, then add the skills for what you are building:

| Skill | What it covers |
| - | - |
| `runway-dev-setup` | Connecting your Runway Dev account and project |
| `runway-dev` | Current docs, credentials, SDKs and errors for every integration |
| `runway-dev-models` | Model endpoints for video, image and audio |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | Characters and real-time Sessions |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | Published Workflows |

`npx skills add` installs into the current project. Add `-g` to install for every project.

> [!WARNING] Caution
> Install the skills one way only. If you installed the plugin, do not also run `npx skills add`, or your agent gets two copies of each skill.

## After you install

If you haven't signed in yet, your agent asks you to sign in to your Runway Dev account in your browser the first time it uses Runway Dev. Complete sign-in yourself; do not ask the agent to automate it. If you don't have an account yet, [create one](/sign-up).

To check the connection, ask your agent which Runway Dev account it is connected to. Then try a first task:

* "Help me integrate video generation into this app."
* "Help me investigate a failed Runway task."
* "Configure a Model Router to favor lower-cost models."

Your app makes its own API calls with a Runway API key, created in your Runway Dev account and stored on your server as `RUNWAYML_API_SECRET`. Never put the key in the plugin or MCP config. See [Create your account](/guides/setup).
