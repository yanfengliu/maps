# Local rules evidence — maps

Supporting history for the active guardrails in [local-rules.md](local-rules.md).

## Work-document allocation adoption (2026-10-30)

This repository's `docs/work` was adopted in place into the fleet work-docs allocator on 2026-10-30 by fleet work unit 18's `adopt` at fleet `0a61b55`. ID 0 is `bay-area-stanford`, by the owner's decision of 2026-10-27 that `2d18833` cleared `docs/work` as a deliberate fresh start. The registry acknowledges, by commit, blob, and digest, the two contradictory historical registries for ID 0: `00ff7e6f7f5cdee2e60b03132b72e6a452b473b9` (`shibuya-1km`) and `af4403654cfa2917c17bc52caf838da61939770e` (`unreal-shibuya`). It also supersedes the stale local witness by its exact digest. Adopted history is frozen once present: never edit those records.

Six work folders have existed across all refs: ID 0 under `bay-area-stanford`, `shibuya-1km`, and `unreal-shibuya`; ID 1 under `local-rules-refresh` and `walk-speed-fps`; and ID 2 under `medieval-city`. The allocator knows only registry revisions, so `create` allocates ID 1 next; the old folders stay in history, and `2_medieval-city` stays on its own branch.

Unit 0 keeps 17 historical documents frozen by digest in its `inPlaceHistory`: the 8 notes at its root and its reviews `002` to `008`, `1`, and `2`. `plan.md`, which the owner approved restructuring into the current format on 2026-10-28, and any future `design.md` are ordinary canonical documents.

A fresh clone of this repository, or a clone whose local witness predates the adoption, refuses every allocator command until an owner-approved witness restore exists, a later fleet unit. Until then, allocate on `main` in this machine's `maps` checkout, whose witness recorded the adoption.
