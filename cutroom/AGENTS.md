# Cutroom

This is Andrew Ulloa's independent take-home for Runway's Prototype Researcher role. Read `docs/take-home.md` before making product decisions. Andrew owns the editor interaction direction.

## Development

- Use Node 24 and the pinned pnpm version. Start with `pnpm install --frozen-lockfile` and `pnpm dev`.
- Read `src/app/sequence.ts` for the current in-memory timeline. Keep demo fixtures deterministic and make simulated output visible in the experience.
- Start in an open demo workspace with local media. The prototype runs locally with no authentication, hosted backend, or service credentials.
- Prioritize Tailwind's `lg` breakpoint (1024 CSS px) and the 14-inch MacBook Pro reference viewport (1512 × 982 CSS px). Also verify the stacked layout at 390 CSS px and check 1023 and 1024 CSS px at the layout boundary.
- Use `pnpm verify` before handoff. Check the affected interaction in a browser. Keep commits small and reviewable. GitHub runs `pnpm verify` for both projects on every pull request. There is no commit hook or merge queue.

## Orchestration

The project config sets the requested defaults for new Codex sessions in this repository.

- One Codex coordinator owns scope, integration, final interaction review and commits. Use GPT-6.1 Sol xhigh for coordination and ambiguous research. Use GPT-6.1 Sol high for bounded implementation or review. Use GPT-6 Luna high for mechanical chores only.
- Use native Codex agents when independent work can proceed alongside the coordinator. Give each worker a single outcome, clear file ownership, constraints and expected checks. All pods use this shared checkout and the same dev server on localhost:3000. Assign one writer per file and sequence changes that touch the same files.
- Workers return evidence to the coordinator. The coordinator integrates completed work, runs local gates and verifies the user-facing experience before handoff.
- Each pod owns its outcome through integration and keeps a prioritized queue within its boundary. After each item, post a checkpoint, take the next ready item, and verify it in the running app. Assign every actionable QA finding an owner and track it through retest or explicit deferral. Stop when the outcome is verified and the queue is empty, or when a decision or file conflict blocks progress. The coordinator checks for ready work whenever a pod finishes.
- Keep the private GitHub repository on a simple `main` workflow. The coordinator owns branch changes, Git integration, shared configuration, and the dev server lifecycle. Pods verify in separate browser contexts on the shared server.
