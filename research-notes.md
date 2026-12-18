
## Additional platform guidance consulted

- `/home/ubuntu/skills/webdev/references/custom-auth.md` — explicitly requested app-kept password accounts use Better Auth; do not reuse `webdev_app_session`; the app owns its cookie. Password resets and email verification would require a mail service, so this site avoids those flows without a mail provider.
- `/home/ubuntu/skills/webdev/references/3d-parallax-website.md` — 2K native 16:9 plates and RGBA layers; remove alpha specks and bleed edge RGB; upload WebP as project public storage; keep at most six large textures active; deterministic `?p`, `?screenshot=1`, and `?reducedMotion=1` QA hooks; one bounded visual review.
- `/home/ubuntu/skills/webdev/references/database.md` and `/home/ubuntu/skills/webdev/references/isolated-test-environment.md` — managed MySQL is shared by development/publication; migration and write tests must run in the ephemeral `manus-webdev-test` database before any shared-schema migration.
- `/home/ubuntu/skills/webdev/references/storage.md` — browser assets use immutable `/manus-storage/public/<key>` paths; direct development-port requests do not validate those stable routes.
- `/home/ubuntu/skills/webdev/guides/web.md` — HTTPS Preview cookies require `SameSite=None; Secure`, route manifest must return JSON before first dev-server start, diagnostics are host-registered, and checkpointing is separate from publication.
- `/home/ubuntu/skills/image-processing/SKILL.md` — use Pillow for deterministic same-pixel conversion/optimization; keep raw generated source files unchanged and verify transparency once after encoding.

The Nano Banana WebP layer work preserves 2720×1530 dimensions. Processed alpha layers were visually checked over their matching chapter plates; the closing chapter uses a CSS depth glow while its generated foreground-overlay request remains unavailable under the image quota.

The custom-account implementation and bootstrap also follow `/home/ubuntu/skills/webdev/references/custom-auth.md`, `/home/ubuntu/skills/webdev/references/authentication.md`, `/home/ubuntu/skills/webdev/references/secrets.md`, `/home/ubuntu/skills/webdev/references/runtime.md`, and `/home/ubuntu/skills/webdev/references/configuration.md`: Better Auth owns its separate cookie, server-side role enforcement, public signup stays disabled, bootstrap values use the protected-input card, resident Preview servers are controlled through `runtime/dev-commands`, and published visibility remains independent from app login.
