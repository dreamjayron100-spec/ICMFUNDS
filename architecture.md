# Architecture & Design

## Product architecture
- **Runtime:** Managed Webdev Web project using the initialized React 19, TypeScript, Vite, Express, tRPC 11, Drizzle ORM, and MySQL stack.
- **Persistence:** MySQL tables for users, funds, and append-only transactions; balances and report totals are calculated from transactions on the server. Deposits and withdrawals are committed atomically, with withdrawals rejected if the fund would go negative.
- **Access:** Better Auth custom username/password account for the explicitly requested single administrator. Password storage/hashing and cookie sessions are owned by Better Auth; public sign-up is disabled after one-time bootstrap. All financial procedures require an authenticated account.
- **Frontend:** Wouter single route with React Query/tRPC queries and mutations; successful transaction writes invalidate balance, activity, and report queries for immediate updates.
- **Visual assets:** Nano Banana 3 generated 16:9 environments and reference-conditioned transparent foreground groups staged as native 2K PNGs outside the Webdev project, inspected, edge-cleaned, and uploaded as managed public WebP assets. The user-supplied PNG logo is used as supplied, not redrawn.

## Style options considered
- **Sanctuary ledger:** Warm paper ledger surfaces, disciplined church-blue typography, calm spiritual illustration; selected (<0.10 tail probability).
- Neon youth-tech: saturated cyan-on-charcoal fintech panels with glow; rejected (the visual energy would overpower real fund balances).
- Heritage finance office: mahogany, brass, and dense serif bookkeeping; rejected (too formal for a youth mobile workflow).

## Selected visual system — Sanctuary ledger
- **Design Movement:** Contemporary editorial stewardship, combining a clean mobile finance app with gentle layered paper-cut environment art.
- **Core Principles:** Make balances and accountability obvious; keep the entire transaction path short on a phone; treat every withdrawal as accountable rather than casual; reserve parallax for scenery, never for financial controls.
- **Color Philosophy:** Navy and ICM blue convey trust, cyan marks incoming money, flame-orange marks action and withdrawals, and warm ivory keeps long reports approachable. Color is paired with labels/icons so it is never the only meaning carrier.
- **Layout Paradigm:** A compact top identity rail over a vertically flowing set of data chapters, with a bottom mobile action bar and touch-sized controls. On desktop, the same sections open into a restrained reading column with a fixed ambient depth stage.
- **Signature Elements:** Thin blue ledger rules; small orange flame/compass accents echoing the emblem; translucent environment silhouettes behind the app's solid data surfaces.
- **Interaction Philosophy:** Immediate, direct feedback. Deposits and withdrawals are explicitly differentiated; users see the updated balance and the saved transaction as soon as it commits. Withdrawal reason is required. Report export is one action.
- **Animation:** Scroll-linked scene dolly/translation at visibly different far/mid/near rates on fine pointers, damped scroll smoothing, no motion on reduced-motion, and no horizontal overflow. Forms and money data do not animate independently of input/result state.
- **Typography System:** System sans for compact mobile legibility; tabular numerals for balances; display headings sized responsively and kept clear of bright art. Body and controls maintain WCAG AA contrast.
- **Brand Essence:** “A clear record of how the young people steward every peso.” Personality: faithful, clear, encouraging.
- **Brand Voice:** Short and practical. Example lines: “Every peso, accounted for.” “Add a fund for its purpose.”
- **Wordmark & Logo:** Use the supplied official ICM Young People San Juan logo as the brand mark; preserve its proportions and do not recreate its lettering.
- **Signature Brand Color:** ICM navy `#102842`, supported by cobalt `#1E55B8`, cyan `#19B6CE`, and ember orange `#F0642B`.

## Delivery/operation notes
The starter health route remains public and contains no finance data. The website stays in Preview unless the user separately requests publication. App-only login is independent of Manus project visibility; project visibility and public site access need to be reviewed separately before any publication.
