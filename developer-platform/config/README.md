# Lint baselines

`pnpm lint` runs Biome, then two sets of rules that Biome doesn't have.

| Command | What it checks | Findings it still allows |
| --- | --- | --- |
| `pnpm lint:interface` | [Outtrue](https://interfaces.dev/lint-rules)'s recommended rules: accessibility, layout, motion and design system use. Oxlint reads the React files, and ESLint reads the Astro markup. | `outtrue/baseline.json` |
| `pnpm lint:anti-slop` | Ultracite's 15 anti-slop rules for TypeScript, such as unexplained type assertions. | `anti-slop/baseline.json` |

A baseline lists what was there when the rules were turned on. A new finding fails, and so does an entry that is no longer needed, so the lists only shrink. After you fix one, run `pnpm lint:interface:baseline` or `pnpm lint:anti-slop:prune`. Don't use the first to accept a new finding.
