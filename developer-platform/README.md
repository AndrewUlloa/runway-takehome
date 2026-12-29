# First-call demo

An independent concept by Andrew Ulloa for Runway's developer platform. Not affiliated with Runway. A person can read the quickstart, create a key, add credits, run a model and copy the matching code.

## Run locally

Requires Node 24 and pnpm 12.9.1. This is a separate project from Cutroom, with its own lockfile.

```sh
cd developer-platform
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321). Run `pnpm verify` for lint, types, tests and a production build. The code sample tests also need `bash` and `python3`.

## Pages

| Address | What it does |
| --- | --- |
| `/guides/quickstart` | The first docs page, also served as Markdown at `/guides/quickstart.md` |
| `/sign-up` | A sample account, email code and project |
| `/console/keys` | Create, copy, check and disable sample keys |
| `/console/billing` | Add simulated credits, with one sample card that is declined |
| `/playground` | Run an image or a video edit. **Demo outcome** picks a finished, queued, blocked or failed run |
| `/components` | Shared components, for review |

**Start the demo over** in the footer clears everything saved in the browser.

## What is simulated

Everything. The demo never calls Runway, spends credits or asks for a real key.

| File | What it does |
| --- | --- |
| `src/sim/request.ts` | Rules and prices for `gen4_image`, `gen4.5` and `aleph2`, from Runway's public docs and SDK types |
| `src/sim/presets.ts` | The playground's starting points and the quickstart request. Swap a model, prompt or clip here |
| `src/sim/keys.ts` | Sample keys starting with `key_demo_`. The secret is returned once and never saved |
| `src/sim/task.ts` | Task states worked out from the clock: success, throttled, blocked prompt and internal error |
| `src/sim/code.ts` | The same request for the Runway CLI, Node, Python, cURL and Go. Only Node and Python have official SDKs |
| `src/sim/store.ts` | Keys, runs, terms and balance, kept in this browser |

A blocked prompt uses credits, as Runway documents. An internal error returns them. The 100 trial credits are a proposal, not a Runway offer. The image costs 5 and the 3 second edit costs 84. Trial credits work only in the playground, so an API call needs a simulated purchase first, as it would on Runway.

## Rules for every page

- Use `src/layouts/Shell.astro`, or `Docs.astro` and `Console.astro` on top of it. They add the label, `noindex`, skip link, header and phone menu.
- Inside any bar, panel or sheet, the space above and below matches the sides, measured from what people see.
- Never use the device's own menus, date picker or checkbox. Use the components in `src/components/ui/`.
- Never add a field that accepts a real key, payment, ID or account details.
- Don't publish the demo to a public URL without Andrew's approval, or use a domain containing "runway".

## Components

Shared components are in `src/components/ui/`, built on Base UI and Tailwind. Looks are `cva` variants. `cn` only joins class names, so add a variant instead of overriding a class.

Use `CopyButton` for every copy action. Its pop layout animation matches the Install button in Side Glance's header:

| Part | Value |
| --- | --- |
| Label and icon swap | `AnimatePresence` with `mode="popLayout"`, from and to opacity 0, scale 0.94, blur 2 px |
| Swap and width | Spring, `visualDuration` 0.22 s, `bounce` 0.12 |
| Time in the copied state | 1.4 s |
| Time in the failed state | 3 s |
| Reduced motion | The label and width change at once |

Screen readers hear "Copied" or "Couldn't copy. Select the text instead."

## Tokens

`src/styles/tokens.css` is a copy of `design-system/tokens.css`. After the design system changes, run `pnpm sync:tokens`.

## Preview

Vercel builds the `first-call-demo` project from this folder. Deployments are started by hand, and the preview requires a Vercel login.
