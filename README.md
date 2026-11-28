# Cutroom

An independent take-home prototype for Runway Labs. Cutroom opens into a local workspace with a shared sidebar, Runway’s Creative navigation labels, and local Timeline and Media routes. The additional Creative pages are placeholders. Open the sample project from Home. Scrub the playhead, split a shot at the current frame, and undo the split.

Appearance offers System, Light and Dark settings and saves the preference in the browser.

## Run locally

Requires Node 24 and pnpm 12.9.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm verify` for lint, type checking, and a production build.

Read the [take-home brief](docs/take-home.md), [Runway visual references](docs/runway-reference.md), and [Codex orchestration guide](AGENTS.md).
