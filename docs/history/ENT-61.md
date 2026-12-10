# ENT-61: Database Diagramm Planning

Ticket: https://linear.app/it-mobile-team/issue/ENT-61 · Date: 2026-12-10
Builds on: ENT-21 (Prisma & PostgreSQL setup), ENT-25 (data contract)

## Goal

Replace the placeholder database diagram with a normalized 3NF ER diagram in Excalidraw covering the MVP tables and open schema decisions.

## Decisions

- **6-table 3NF core**: `users`, `refresh_tokens`, `loop_identities`, `planned_routes`, `completed_walks`, and `favorite_routes`. Split `loop_identities` from `planned_routes` for direction-invariant loop deduplication (`ENT-38`, `ENT-60`), extracted `refresh_tokens` for multi-device sessions (`ENT-28`), and separated `favorite_routes` from walk history.
- **Planned vs. recorded separation**: Planned geometry and estimates stay on `planned_routes`; recorded metrics stay on `completed_walks` (`NULL` = unmeasured, never `0`). `users.daily_step_goal` is nullable (`ENT-36`, `ENT-55`).
- **No blanket `deleted_at`**: Soft deletes complicate standard `UNIQUE` constraints and account deletion. Use `created_at` everywhere, `updated_at` on `users`, `revoked_at` on `refresh_tokens`, and hard deletes with `ON DELETE CASCADE`.
- **Lean MVP scope & diagram**: Deferred post-MVP / array-based draft tables (`places`, `route_segments`, `segment_feedback`, `route_reports`). Trimmed per-table index footers and extra side callouts from the diagram to keep it readable.

## Final scope

Updated `docs/diagrams/database/er-diagram.excalidraw`, `docs/diagrams/database/er-diagram.excalidraw.svg`, and `docs/architecture.md`.

## Verification

- Validated `er-diagram.excalidraw` as valid Excalidraw v2 JSON and reviewed the layout visually in Excalidraw.

## Open points

- **ENT-25**: Finalize `canonical_fingerprint` hashing, start/budget similarity thresholds, `STEP_LENGTH_M` / step bounds, recorded completion fields, and favorites deduplication key.
- **ENT-20 / ENT-56 / ENT-57**: Confirm JWT TTLs, email verification/reset MVP scope, and `local_date` / ISO-week boundaries.

## Contributors

- Jakob Laschober (table design, edits & direction), Jánosi Csongor (ENT-61 plan), Antigravity (schema draft & docs)
