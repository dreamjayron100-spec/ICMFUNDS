# ICM Young People Finance Monitor — Build Plan

## Product scope
A mobile-first internal finance tracker for ICM Young People, San Juan. The main flow is a protected sign-in, overview of available funds, creation/naming of fund buckets, deposits, reason-required withdrawals, transaction history, and a current full report with CSV download. Every balance is derived from posted transactions and updates immediately. Use PHP as display currency (₱) unless the team later specifies another currency.

## Visual direction
Respect the supplied ICM Young People logo and its navy, royal blue, cyan, and flame-orange identity. Build a clean, trustworthy finance interface with restrained warm paper surfaces and brand blue controls. The product remains usable first; visual layers are atmospheric and kept behind content at low contrast. Mobile is the primary layout.

## Four scroll chapters
1. **Stewardship overview (opening)** — compact title, total balance, income/withdrawal summary and quick actions; soft sunrise church-courtyard setting.
2. **Purpose funds** — named fund cards and create-fund control; airy church-campus courtyard and detached low foreground planting.
3. **Recent movements** — searchable/filterable transactions with visible withdrawal reasons; close interior window/light details as the atmospheric plate.
4. **Full report** — period summary and category totals with one-tap CSV export; golden evening chapel silhouette and quiet lower copy area.

Each visual plate is 16:9 and produced with Nano Banana 3. Where a foreground subject is detached, it is a separate transparent RGBA layer referenced to its own plate. Desktop scroll and pointer input move far/mid/near planes at different rates; on mobile they become a restrained, fixed-height vertical editorial hero with no horizontal clipping. Reduced-motion disables the movement. Finance surfaces use their own opaque or sufficiently translucent surfaces for contrast.

## Implementation sequence
1. Add the mobile-first dashboard and sign-in experience using the existing React/TypeScript/Vite shell.
2. Add server-side custom username authentication via Better Auth username + password and managed MySQL; only the initialized administrator account may access the finance APIs.
3. Add managed schema/migrations for named funds and append-only income/withdrawal transactions. Validate positive amounts, withdrawal reason, sufficient balance, transaction atomicity, and fresh report calculations on the server.
4. Build reusable forms, fund controls, recent activity, quick filters, automatic refresh after every write, and full report/CSV action.
5. Stage Nano Banana 3 plates outside the Webdev project, inspect them, add reference-matched native-transparent planes, optimize/register them, upload site assets, and implement mobile/reduced-motion-safe parallax.
6. Run type checks, isolated database/migration and behavior tests, verify the development server/health and route manifest, and save a project checkpoint when ready.

## Security and data handling
Do not place the supplied credential values in source code, client bundles, Git, or logs. Use the platform's protected secret-input surface for one-time account bootstrap; persist only Better Auth's salted password hash and session data in the managed database. Disable public sign-up. Every finance read/write API is authenticated and validates all input server-side. Reports and CSV are generated from persisted transactions, not stale client totals.
