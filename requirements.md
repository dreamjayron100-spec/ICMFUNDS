# Product Requirements

## Audience and device
- The product is for ICM Young People, San Juan, and must be mobile-first and usable by authorized team members on phones.
- Show the supplied ICM Young People logo and keep the brand palette close to the reference logo.
- Use Nano Banana 3 for the requested layered 3D/parallax visual treatment with distinct background/midground/foreground depth planes, while maintaining financial data readability and reduced-motion support.

## Access and security
- Gate finance records behind an app-level username/password sign-in.
- The initial administrative account uses the username and password the user supplied, entered through protected configuration rather than embedded in source code.
- Only authenticated authorized users can read or change finance data. Disable public registration.
- Never store or deliver plain-text credentials in code, browser JavaScript, project docs, Git, or logs. Store passwords using the authentication library's password hashing.

## Funds and transactions
- An authenticated administrator can create multiple funds and choose their names (e.g. Savings, Study, Allowance).
- The system records incoming amounts and outgoing amounts against a specific fund.
- A withdrawal must include a reason. Reject an empty reason, non-positive amount, and any withdrawal that would make a fund balance negative.
- Show each fund's current balance, computed from saved transactions.
- Maintain a durable transaction ledger with type, amount, selected fund, timestamp, and withdrawal reason where applicable.
- Create-fund and transaction operations persist server-side.

## Reports and updates
- Provide one-click full report access/export with fund balances and transaction details.
- Current totals update immediately after each successful addition or withdrawal, and after refresh/session reload.
- Reports are always based on persisted ledger entries; no manual refresh should be required after a successful write.
- Default currency presentation is Philippine pesos (₱), based on the San Juan, Philippines context; keep this easy to adjust later if the organization uses a different currency.
