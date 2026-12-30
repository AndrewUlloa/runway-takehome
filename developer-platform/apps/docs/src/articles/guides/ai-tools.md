---
title: Build with AI tools
summary: Give your coding agent the current docs, so it writes requests that work.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: One install for Codex, Cursor, Grok Bot and Claude Code
  - /guides/mcp: Connect an agent to your account
---

## Choose how to connect

| | |
| --- | --- |
| [Plugin](/guides/plugin) | The quickest start. It connects your account and teaches the agent how to use the API. |
| [MCP](/guides/mcp) | For an agent without plugin support. It connects your account only. |
| [llms.txt](/llms.txt) | For an assistant that can only read. It lists every page here as plain text. |

## Give an assistant one page

Every page has a **Copy for LLMs** button, which copies the page as Markdown with its samples. You can also add `.md` to a page's address, as in `/guides/quickstart.md`.

## Ask for the right thing

Name the model, the endpoint and the language you use. For example:

- "Add image to video to this Next.js app with Gen-4.5. Read the key from `RUNWAYML_API_SECRET` on the server."
- "This task failed with `ASSET.INVALID`. Check the image we send against the input limits."
- "Compare the price of ten five-second clips on Gen-4.5 and Seedance 2.5."

## Keep your key safe

Never paste a key into a chat, a plugin or an MCP setting. Your app reads it from `RUNWAYML_API_SECRET` on your server. The plugin and the MCP sign in through your browser instead.
