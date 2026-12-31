# Cutroom

> An earlier, separate experiment. The main work in this repository is the [developer docs concept](../README.md).

An independent take-home prototype for Runway Labs. On Home, describe an edit, attach a local reference or sketch, and try a prepared response. New Chat starts a fresh draft. Account selection and responses are simulated, and attachments stay in the browser.

Select **Edit in Timeline** on Home or open **Cut** under Agent to scrub the playhead, split a shot at the current frame, and undo the split.

Open the workspace profile to choose System, Light, or Dark. The preview updates immediately and saves the preference in the browser.

## Run locally

Requires Node 24 and pnpm 12.10.1.

```sh
cd cutroom
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm verify` for lint, type checking, and a production build.

Shared UI primitives live in `src/components/ui`. The shadcn configuration selects Base UI and uses Cutroom’s semantic theme tokens.

Read the [take-home brief](docs/take-home.md), [Runway visual references](docs/runway-reference.md), and [Codex orchestration guide](AGENTS.md).
