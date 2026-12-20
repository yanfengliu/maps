# maps

## What this is

Build an Apple Maps-inspired Bay Area map with 3D buildings only at Stanford University. The current scope and source rules are in [local rules](docs/policies/local-rules.md); acceptance is in [the plan](docs/work/0_bay-area-stanford/plan.md).

<!-- FLEET-CANON:BEGIN sha=bbfd89b7be50 generated from ../fleet/FLEET.md by `npm run sync-canon` — do not edit inside this block; this repo's own rules go in docs/policies/local-rules.md -->
## Fleet constitution

Shared rules for `github/` repos (`../fleet/FLEET.md`); repo rules live in `docs/policies/local-rules.md` and cannot weaken these limits. [R13]

- Work directly on `main` in the primary checkout (no side branches or linked worktrees); check status before editing, commit only your paths, and never revert or overwrite others' work. [R7]
- Commit and push directly to `main` in small coherent units; ask before force-pushing, rewriting history, deploying/publishing, major architecture/dependency/format/security changes, external actions, or editing fleet/local rules (propose in `../fleet/canon-candidates.md`). [R8, R14]
- Pass fast checks on intermediate commits and full gates before pushing; inspect outgoing commits first and follow CI to completion. [R14, R15]
- Batch independent reads. Script mechanical work or use lower effort. Back off after empty polls. Trim stale context at milestones, keeping evidence. [R5, R6]
- For substantial or high-risk changes, use independent review when available. Review the exact revision against the task's criteria; `../fleet/docs/skills/multi-cli-review.md` provides the review mechanics. [R10]
- Desktop-only unless specified; verify visual work headlessly at full resolution; stop after 5 failed attempts at one root cause. [R11, R16]
- Encode invariants and owner defects as tests/lints (record owner defects in `docs/learning/defect-register.md`); keep raw output ignored, no binaries >512 KiB or files >1 MiB, no `docs/devlog/`; keep multi-session plans/reviews in `docs/work/`. [R9, R17, R23, R24]
- Node 24 baseline; plain words, one line per paragraph. Reviewers never hardcode CLI versions or model IDs; use the latest flagship model at highest thinking effort with fallback per `../fleet/docs/skills/multi-cli-review.md`. [R25, R28, R29]
<!-- FLEET-CANON:END -->

## Gates

- `npm run build` / `npm run typecheck`: TypeScript and Vite production build (Node 24 per `.nvmrc`).
- `npm test`: Node test suite (`node --test test/*.test.mjs`, including public asset checks and Apple-source exclusion in `test/public-assets.test.mjs`).
- `npm run audit`: `npm audit --audit-level=high`.

Own and close every browser/server process; preserve unrelated processes and cached source data. Keep task output under ignored `artifacts/`. The previous Shibuya project is preserved at recovery tag `archive/shibuya-2026-10-19`; keep its goals and tag archived.
