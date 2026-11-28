# Cutroom

This is Andrew Ulloa's independent take-home for Runway's Prototype Researcher role. Read `docs/take-home.md` before making product decisions. Andrew owns the editor interaction direction.

## Development

- Use Node 24 and the pinned pnpm version. Start with `pnpm install --frozen-lockfile` and `pnpm dev`.
- Read `src/app/sequence.ts` for the current in-memory timeline. Keep demo fixtures deterministic and make simulated output visible in the experience.
- Start in an open demo workspace with local media. The prototype runs locally with no authentication, hosted backend, or service credentials.
- Prioritize Tailwind's `lg` breakpoint (1024 CSS px) and the 14-inch MacBook Pro reference viewport (1512 × 982 CSS px). Also verify the stacked layout at 390 CSS px and check 1023 and 1024 CSS px at the layout boundary.
- Use `pnpm verify` before handoff. Check the affected interaction in a browser. Keep commits small and reviewable. There is no merge queue or CI gate.

## Orchestration

The project config sets the requested defaults for new Codex sessions in this repository.

- One Codex coordinator owns scope, integration, final interaction review and commits. Use GPT-6.1 Sol xhigh for coordination and ambiguous research. Use GPT-6.1 Sol high for bounded implementation or review. Use GPT-6 Luna high for mechanical chores only.
- Use native Codex agents when independent work can proceed alongside the coordinator. Give each worker a single outcome, clear file ownership, constraints and expected checks. Use isolated branches or worktrees for parallel writers with shared surfaces.
- Workers return evidence to the coordinator. The coordinator integrates completed work, runs local gates and verifies the user-facing experience before handoff.
- Keep the private GitHub repository on a simple `main` workflow. Use a feature branch when isolation is needed. Review and merge directly when ready.
