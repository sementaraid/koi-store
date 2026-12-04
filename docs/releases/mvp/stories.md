# Koi Store: MVP Stories and Tasks

**Source of truth:** `plan.md` (this folder). Every story here traces back to a plan
section. Nothing here adds rules the plan doesn't contain. Gaps are listed under
[Open questions](#open-questions) and need an owner decision before they're built.

**Owner:** the `product-owner` agent maintains this file. Builders (`backend`,
`frontend`) and `qa` refer to story IDs in their reports.

**Release status:** in progress. See `docs/releases/README.md`.

IDs, statuses and task tags follow the conventions in `docs/README.md`. Roles
are defined in `docs/product/overview.md`.

---

## Status as of 2026-11-26

**Progress (2026-11-26):** 58/66 stories `done` (88%), 0 `in progress`, 0 `todo`, 7 `blocked`, 1 `parked`. 293/334 tasks done (88%), 41 open (3 of them parked). Done: US-095, US-096, US-097, US-098, US-099, US-100, US-101, US-102, US-103, US-105, US-106, US-107, US-108, US-109, US-110, US-111, US-112. `in progress`: none. `parked`: US-104. `todo`: none. `blocked`: Epic 7 x6 and US-090 (`mvp-Q12`). US-109 accepted 2026-11-26: AC1 to AC3 are covered by 30 integration tests and by browser checks of the winner control on a `won` lot and of the admin queue without a pending proof. The winner-side pending/rejected/confirmed renders, a real admin thumbnail/time/reject dialog and a real upload to reject to resubmit to confirm round-trip are data-gated in follow-up T-109.5 because the shared DB holds no lot with a transfer proof. US-105 accepted 2026-11-25: AC1 to AC4 and AC6 are integration-spec, unit-test and browser verified, and AC5's code is built and unit-tested. The populated koi data paths (counts/filters, card subtitle, spec rows, video dialog, upcoming session varieties) are data-gated in follow-up T-105.5 because no seeded lot carries a koi field and there is no scheduled auction. US-112 accepted 2026-11-25: AC1/AC4 are integration-spec verified and AC2/AC3 unit-test verified, but no `paid`/`shipped`/`delivered` row exists to browser-check the reached-step dates (data-gated in T-101.6). US-100 accepted 2026-11-25: the earlier gap-analysis misses (AC3 poll errors, the won panel's next-step line) are built and qa-verified. The `paid`/`shipped`/`delivered` next-step sentences are unit-test-only in follow-up T-100.5. US-099 accepted 2026-11-25 with the data-gated post-submit states in follow-up T-099.9. US-106 accepted 2026-11-25 with AC3's browser render data-gated in follow-up T-106.4. US-103 accepted 2026-11-25 with AC5 (footer) deferred by the owner to T-103.9. Its dev on-screen brand still reads "Indokoi" until the owner updates the uncommitted `.env`, and T-103.10 covers the review-dialog focus. US-107 accepted 2026-11-25: qa T-107.8 PASS on a freshly restarted storefront. The AC7 clauses that need a shared-DB mutation and the AC8 join dialog stay data-gated in the story's open-verification note, and AC6/AC7/AC9/AC12 were reconciled with the accepted US-103 on 2026-11-25. US-111 accepted 2026-11-26: qa PASS on AC1 to AC6. The money, refund and race paths are spec-verified, multi-process locks are unproven (one API process) and the Rp0 route path is code-read, as recorded in the story. US-110 accepted 2026-11-26: qa PASS on AC1 to AC6 after one LOW compensation bug was fixed (the due step's compensation now restores `status`, `due_reason` and `due_at`). Payout creation, the two due paths, the claim hold/refund/replacement rules, the admin queue, the recorded transfer and the farmer labels are covered by 53 integration tests and browser checks, with the shared-DB scenarios data-gated in follow-up T-110.8 and the observations in Unplanned.

**Owner decisions 2026-11-25, second set (new design export, answers relayed by
the main session from `ui_ux/gap-analysis.md`):** **D-068** the winner transfers
the winning price to the company bank account (the platform bank setting) within
1x24 h and an admin confirms it (`won → paid`). The farmer no longer marks paid
and the winner never sees farmer bank details (supersedes D-058, D-044, D-057).
**D-069** an admin pays the farmer manually, price minus the bank transfer fee
only, due on the winner's arrival photo/video or 3 days after shipped.
**D-070** join fee per lot at the category amount (supersedes D-065's fee half).
**D-071** koi fields return (supersedes D-067, US-105 unparked, now `todo`
with formats D-081). **D-072** paid/shipped/delivered dates stored and shown.
**D-073** brand "Koi Auction House". Top-up check "biasanya kurang dari 60
menit" (`mvp-Q60`, `mvp-Q61` answered). New [Epic 10](#epic-10-money-through-the-company-account-per-lot-join-fee-and-koi-details-owner-2026-11-25):
US-108 `done (AC1–AC6; T-108.7 is todo per D-079)` (winner pays the company account, admin confirms), US-109
`done (accepted 2026-11-26)` (transfer proof), US-110 `done (accepted 2026-11-26)`
(farmer payout), US-111 `done (accepted 2026-11-26)` (per-lot join), US-112 `done (accepted 2026-11-25)`
(step dates). **Owner answers 2026-11-25, third set (all recommended):** D-074 to D-081 settle
`mvp-Q66` - `mvp-Q73`, and the four stories blocked on them are now `todo`.
`mvp-Q74` (the cart's placement) stays open and non-blocking, raised by the US-107 AC reconciliation. Footer redesign is out of scope for now (US-103 AC5 deferred to T-103.9, US-103 accepted 2026-11-25).

**Reconciliation 2026-11-25 (product-owner, from `git log` and the code):** the
statuses below were stale. US-096 (backend `1008b7c`, storefront helpers
`c8b31ff`), US-097 to US-101, US-103 and US-106 (`c8b31ff`, follow-ups `0056c2c`,
`992b1ea`, `bf44fdf`, `a9e1c5f`, `c530957`) and US-107 (`8dbe711`, "chore: update
ui": 32 `loading.tsx`, `PageShell` gone) were **built without a qa run or
acceptance**. They move from `todo` to `in progress`. None is `done` and no task
is ticked until qa reports PASS. US-102 (top-up) was not built at that point
(only a prop change in `8dbe711`). It was built later, went through a qa FAIL
and a fix, and was accepted 2026-11-25 (T-102.10 follow-up open). US-107's T-107.1 "baseline before any
build" can no longer be taken before the build. The new export's gaps
(`ui_ux/gap-analysis.md`) are added to these stories as ACs marked *(new export
2026-11-25)*, not as duplicate stories. **Next: the remaining qa passes on
what is built (T-100.3, T-103.4, T-106.2).** US-096, US-097, US-098
and US-099 were accepted 2026-11-25, then US-101, US-102, US-107 and US-108. US-099's
post-submit and ready-join states have no data to exercise, so they sit in
follow-up T-099.9 and do not hold the story open. The counts table below was recounted on 2026-11-25 (see
**Progress** above).

**Owner decisions 2026-11-25:** the four held redesign questions are answered.
**D-065** - the redesign keeps the join fee once per auction from the fee table,
refunded on cancel (`mvp-Q55` (a)), and the one extend window
`extend_window_minutes` (`mvp-Q56` (a)). **D-066** - no watch list in the MVP
(`mvp-Q59` (a)). US-104 `parked`. **D-067** - no new koi fields in the MVP
(`mvp-Q58`). US-105 `parked`. At this point Epic 9 had no blocked story left
(D-071 later unparked US-105, now `todo` with formats D-081). The design drops
the heart, `Dipantau` tab, "Ingatkan saya", the koi spec rows and the
variety/size/certificate filters.

**Owner calls 2026-11-24: UI redesign phase 1 is in the MVP, scope B.** New
[Epic 9](#epic-9-ui-redesign-phase-1-owner-call-2026-11-24-in-the-mvp-scope-b):
US-095 `done` (tokens and primitives, qa PASS, accepted 2026-11-24). US-096,
US-103 `todo` (API fields, auction list, lot page, join and bid status,
finished/disconnected states, Bid Saya, top-up, nav and copy). US-104 to US-105
`parked` (D-066, D-067, 2026-11-25, were blocked by `mvp-Q59` and `mvp-Q58`). US-106 `todo` after D-064 (`mvp-Q57`
answered). The
design's held bid amount and auto-pay from the wallet into escrow are
**rejected** (D-058 and plan "Store credit wallet" stand, no decision changes).
The design is being revised to drop them. Per-lot join fee, 2-minute extend and
new koi fields (`mvp-Q55`, `mvp-Q56`, `mvp-Q58`) are answered by D-065 and D-067
(current rules kept, no koi fields). Live-room removal
is answered by D-064 (`mvp-Q57`). Watch list `mvp-Q59` answered by D-066 (not in the MVP). Brand name, top-up
estimate and the `/rekber` page copy are non-blocking `mvp-Q60` - `mvp-Q62`. **Next: T-096.1 and T-096.2 (backend),
then US-097 and US-098.** The MVP no longer ships before Epic 9 is `done`.
**Owner request 2026-11-24:** US-107 `todo` (header, footer and bottom nav move
into the route-group layouts. A skeleton on every route), after US-099, US-103
and US-106 are accepted. Non-blocking questions `mvp-Q63` - `mvp-Q65`.

**Owner decisions 2026-11-20:** **D-062** - the phone in Medusa's address
snapshots (`cart_address`, `order_address`, `fulfillment_address`,
`stock_location_address`) is encrypted too. US-092 gains T-092.10 to T-092.14.
**D-063** - a bid-removal reason caps at 500 characters, the same as US-059's
strike reason (`mvp-Q52` answered). **D-044 is on hold again** - the owner
re-confirmed the hold on 2026-11-20, so the winner sees no farmer contact at all.
US-051 stays `done` and nothing is rebuilt. **`mvp-Q12` stays parked** - Epic 7
(US-080 to US-085) and US-090 remain `blocked`, and **the MVP ships web-only
unless the owner reverses this**.

**Owner decision 2026-11-24: D-064** - the lot page (`/lelang/<lot>`) is the
only bidding surface. The separate live room (`/lelang/<lot>/live`, US-046) is
removed and old links redirect to the lot page (`mvp-Q57` answered, option b).
Bid rules are unchanged: D-058, the join fee and the extend window stay as they
are, and the held-balance, auto-pay and escrow items stay rejected. US-106 moves
from `blocked` to `todo`.

**Last accepted stories: US-107 (shell in the layouts, loading skeletons), US-099 (join and bid from the lot page), US-108 (winner
pays the company account) and US-101 (Bid Saya), all 2026-11-25. Before them
US-096, US-097 and US-098 (2026-11-25).**
US-095 (design tokens and primitives), qa PASS on AC1 to AC9, accepted 2026-11-24. T-095.1 to T-095.5 `[x]`. Two non-blocking
follow-ups, T-095.6 (four remaining 6 px boxes) and T-095.7 (first-caller
keyboard check for Dialog/Accordion/Alert, which have no caller yet). Before it:
US-093 (orphan KTP cleanup), qa PASS, accepted 2026-11-21. Both tasks `[x]`,
2 suites / 15 tests pass. The owner pulled it
into the MVP on 2026-11-20. **No story is `in progress`. US-100, US-103, US-106 and US-107 are `done` (2026-11-25). US-090 the pilot is `blocked (mvp-Q12)`.** Before it: US-092 (the PII shipping gate), qa PASS,
accepted 2026-11-20, 14 of 14 tasks. Its D-062 snapshot-phone gap is closed by
`pii-address-snapshots.spec.ts` 6/6, plus `pii-encryption` 4/4 and `pii-leaks`
7/7. Before it: US-071 and
US-091 (Epic 6), qa PASS, 0 bugs, accepted
2026-11-20, closing Milestone 6. Before them: US-070 and US-072 (Epic 6), qa
PASS, accepted 2026-11-20. US-070 had one fix round (Indonesian not-found card,
Laporan count label). US-072 had no fix round, with two follow-ups recorded as
T-072.4/T-072.5. **Milestone 5 is complete, 12 of 12 stories `done`.** **M6 is
complete: 6 of 6 stories `done` (US-070, US-071, US-072, US-091, US-092,
US-093). 37 of 37 tasks done.**

Before it: US-061 (Epic 5), qa PASS on AC1, no fix rounds,
accepted 2026-11-18. It is the last M5 story. Before it: US-057 and US-060 (Epic 5), qa PASS on every
AC after one fix round, accepted 2026-11-18. Before them: US-056 and US-059 (Epic 5), qa PASS on every
AC, no fix rounds, accepted 2026-11-18. Before them: US-046 (Epic 4) and US-058
(Epic 5), qa PASS on every AC, one fix round each, accepted 2026-11-18. Before them: US-051 and US-052 (Epic 5), qa PASS on every AC,
accepted 2026-11-18 after D-058/D-059 re-opened them. Before them: US-055
(Epic 5), qa PASS on AC1 to AC2, accepted
2026-11-17, plus the unplanned `@koi/ui` tab-orientation fix. Before it: US-054
(Epic 5), qa PASS on AC1 to AC4, fix round 1. US-045 (Epic 4), qa PASS fix round 1. US-044
(Epic 4), qa PASS on both ACs. US-051, US-052 (the shipped half only, both
re-opened for the bank-reveal and paid halves and accepted again 2026-11-18,
see below), US-053 (Epic 5),
qa PASS on every in-scope AC, fix round 1, accepted 2026-11-17. Before them:
US-043, US-050, then US-040, US-041, US-042 (Epic 4). T-030.8, T-032.6, T-032.7
and T-020.10 (seed fix) were accepted earlier. The `bid` model and the bid/join
code are committed (`d67d3c8`).

**Counts** (recounted from the story headers and task checkboxes in this file, 2026-11-26, D-058, D-060, D-061, D-063 to D-081 in force, D-059 superseded, D-062 drafted pending approval):

| Epic | Stories done | In progress | Todo | Parked | Blocked | Tasks done | Tasks open | Tasks parked |
|---|---|---|---|---|---|---|---|---|
| 0 Foundations | 3 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| 1 Wallet | 6 | 0 | 0 | 0 | 0 | 22 | 0 | 0 |
| 2 Becoming a farmer | 2 | 0 | 0 | 0 | 0 | 16 | 0 | 0 |
| 3 Auctions for farmers | 4 | 0 | 0 | 0 | 0 | 23 | 0 | 0 |
| 4 Joining and bidding | 7 | 0 | 0 | 0 | 0 | 27 | 0 | 0 |
| 5 Closing and after-sale | 12 | 0 | 0 | 0 | 0 | 59 | 1 | 0 |
| 6 Admin operations | 6 | 0 | 0 | 0 | 0 | 37 | 0 | 0 |
| 7 WhatsApp bot | 0 | 0 | 0 | 0 | 6 | 0 | 12 | 0 |
| 8 Pilot | 0 | 0 | 0 | 0 | 1 | 0 | 6 | 0 |
| 9 UI redesign phase 1 | 12 | 0 | 0 | 1 | 0 | 70 | 15 | 3 |
| 10 Company account, per-lot join fee, koi details | 5 | 0 | 0 | 0 | 0 | 29 | 4 | 0 |
| Unplanned | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| **Total** | **58** | **0** | **0** | **1** | **7** | **293** | **41** | **3** |

Stories: 58 done of 66 (88%), none in progress, no todo,
7 blocked (Epic 7 x6 and US-090 by `mvp-Q12`), 1 parked (US-104, D-066).
Tasks: 293 done of 334 (88%), 41 open (Epic 9: 15, Epic 10: 4, Epic 7: 12.
Epic 8: 6. Epic 5: the T-055.5 follow-up), 3 parked (US-104). The open count
used to read 92 although the checkboxes summed to 87. Recounted 2026-11-25 at
US-099 acceptance. T-105.5 (the data-gated koi-data check) is new at US-105
acceptance. T-109.5 (the data-gated proof round-trip) is new at US-109
acceptance. T-110.8 (the data-gated payout browser pass) is new at US-110
acceptance. The other unblocked tasks were already open.

**Payment model decided (2026-11-17, D-058).** The MVP pays off-platform: the
winner pays the farmer directly within 1x24 h, the farmer marks the lot paid
(`won → paid`) and then ships. The platform holds and pays out no money. No
wallet debit, no ledger type, no payout balance. Xendit escrow stays the planned
beta direction, out of MVP scope. D-059 brings D-044 and D-057 back: the winner
reveals the farmer's full account number and holder name on their own won lot,
one logged reveal, no phone (D-052 stands).

**Unparked on 2026-11-17:** US-056 and US-058 back to `todo`. T-052.4,
T-051.1a, T-051.3a, T-051.2a back to `[ ]`. US-059's "winner didn't pay" strike
part back in scope. **US-051 and US-052 are `done` again (2026-11-18):** the
bank reveal (T-051.1a/.3a/.2a) and AC1's `won → paid` (T-052.4) landed and qa
reported PASS on every AC, so T-052.2, T-052.3 and T-051.4 close with them.
US-046's readiness no longer waits on an owner answer: D-061 settles
`mvp-Q43`.

**Wording fix (2026-11-18):** D-059 said the account "is never in a list
response, never masked-and-partially-shown", which contradicted US-051 AC3's
required mask on the winner's row. The decision now reads "a list or detail
response carries at most a mask (last 4), never the full number", with a
correction note. No rule changed: the mask on the row and the logged reveal
were already what the story required.

**Blocked by a question: Epic 7 x6 and US-090 (`mvp-Q12`, the owner's deliberate
hold). The four money and koi questions are answered (D-074 to D-081) and US-110
joined US-105, US-109 and US-111 as `done` (accepted 2026-11-26), so no story is
`todo`. Epic 10 is complete except T-108.7.** mvp-Q12 is PARKED by a deliberate owner hold,
not an unanswered question (owner re-confirmed 2026-11-20). US-080 to US-085 and
US-090 stay `blocked (mvp-Q12)`. No task under Epic 7
(T-080.* - T-085.*) may start until the owner lifts the hold. Treat Epic 7 as
absent from the milestone plan, not as a queued next step. **The MVP ships
web-only unless the owner reverses this.**

**Owner calls (recorded 2026-11-20):**
1. `mvp-Q12` - WhatsApp bot, **deliberately held** 2026-11-20 ("hold for now").
   This is an owner hold, not an open question waiting on research. Blocks
   US-080 to US-085 **and US-090** (the pilot needs the bot decision). No agent
   may start Epic 7 or the pilot until lifted. **The MVP ships web-only under
   this hold**. Only an owner reversal changes that.
2. `mvp-Q52` - **answered 2026-11-20 (D-063):** bid-removal reason caps at 500
   characters, matching US-059's strike reason. In progress by backend in
   `packages/api/src/api/admin/bids/validators.ts` (500-char `refine` + spec case).
3. **D-062 wording approval** - still pending. D-062 is built (US-092 done) and
   marked drafted/pending in `docs/product/decisions.md`. The owner's final
   wording sign-off is not recorded. Only the owner edits an approved decision.
4. **D-044 / D-057 (winner bank reveal) - on hold again, re-confirmed by the
   owner on 2026-11-20.** The winner sees no farmer contact at all. US-051's
   built reveal stays shipped (status unchanged) and nothing is rebuilt. D-059's
   2026-11-17 return is superseded. D-044/D-057 carry the hold.
5. **`docs/releases/mvp/plan.md:38,350-351`** still say encryption and
   `payout_account.data` masking are not built. Both shipped in US-092, but the
   plan is owner-approved, so ticking those boxes waits on the owner.
6. **`docs/releases/README.md`** - D-062, D-063 and US-093's scope change are not
   listed there. Add when the owner approves the D-062 wording.

**Stands between the MVP and shipping:** US-103's deferred footer (AC5, T-103.9)
and Epic 10's T-108.7 (D-079), the owner's
`mvp-Q12` hold, then US-090
(pilot) and its six ops tasks. US-105 shipped (accepted 2026-11-25, koi data
gated in T-105.5). US-110 shipped (accepted 2026-11-26, shared-DB payout
scenarios gated in T-110.8). Every functional story in Milestones 1-6 is `done`, US-092 and
US-093 included, and **the MVP ships web-only unless the owner reverses the bot
hold**.

**Docs out of date (owner edit needed, not edited here):**
- `apps/storefront-koi/CLAUDE.md:97-98` still says the farmer's WhatsApp and
  bank details are shown to the winner and the farmer sees the winner's
  WhatsApp. It contradicts D-052 (no phone either way), D-059 (winner sees the
  bank account, logged reveal) and D-056.
- `plan.md:11` still says how the winner pays the farmer "is open". D-058
  answers it. The plan is approved, so only the owner edits it.
- `docs/releases/README.md:32` still calls escrow the planned direction for the
  MVP stories. D-058 keeps it for beta only.

**Owner scope change (2026-11-18, lifted 2026-11-19): work paused at the M5
boundary. The owner lifted the pause on 2026-11-19.** M6 work (US-070, US-071,
US-072, US-091) may start. **Milestone 5 is complete: 12 of 12 stories `done`**,
US-061 included after qa PASS on 2026-11-18. **M6 is complete: 4 of 4 stories
`done`** - US-070 and US-072 accepted, then US-071 and US-091 on qa PASS with
0 bugs, all 2026-11-20. (Earlier figures of 10 and 11 of 12 are superseded:
US-057 and US-060 were accepted in that round, then US-061.)

**Next in milestone order (as of 2026-11-21, superseded by Progress above):**
1. **US-093 (orphan KTP cleanup) - `done` (accepted 2026-11-21).** T-093.1 and
   T-093.2 are `[x]`. 2 suites / 15 tests pass. Nothing buildable is next:
   US-090 stays `blocked (mvp-Q12)`.
2. **D-063 bid-removal cap - answered 2026-11-20 (500 chars).** Backend is
   landing the `refine` + spec case in
   `packages/api/src/api/admin/bids/validators.ts` now. When it reports, qa
   verifies the 501/500 boundary and US-072's AC1 cap is complete.
3. US-072's remaining follow-ups **T-072.4 and T-072.5 are `done` (2026-11-20)**.
   Nothing else is open from US-072. (History: T-072.4 returns `removed_by`, T-072.5
   shows the admin beside the reason and time. The reason cap is now D-063.)
4. **US-092 is `done` (accepted 2026-11-20).** The gate between M6 and shipping
   is cleared: no PII screen ships before it, and encryption + masking are both
   in tree and verified. D-062's snapshot-phone gap (T-092.10 to T-092.14) closed
   by `pii-address-snapshots.spec.ts` 6/6.
5. Epic 7 (WhatsApp bot, US-080 to US-085) is **PARKED by a deliberate owner hold on
   2026-11-20 (`mvp-Q12` "hold for now")** - it is neither next nor schedulable.
   US-090 the pilot is `blocked (mvp-Q12)` too. Do not start it on the assumption
   the bot ships. **The MVP ships web-only unless the owner reverses this.**
6. **Known CI limitation (no story, not blocking):** the full
   `test:integration:http` run OOMs in a single process at ~37/49 suites. Every
   suite passes individually or in small groups, which is how qa evidence is
   collected. Tracked as non-blocking T-090.6.
7. US-055 T-055.5 (D-060) remains a small backend swap that can run any time.
US-046, US-051, US-052, US-053, US-054, US-055, US-056, US-058, US-059 and US-061 remain `done`. T-020.10 can run any
time. QA's admin browser checks need it.

## Epic 0: Foundations (Milestone 1)

### US-001 Admin signs in to the admin app - `done`
As an **admin**, I want to sign in to the admin app so that only the admin team
can reach admin screens.
- AC1: Signing in with a Medusa admin user's email and password opens the admin home.
- AC2: A customer account is refused with "Akun ini tidak punya akses admin."
- AC3: A wrong email or password shows one generic message.
- AC4: Every page under `(app)` redirects to `/masuk` when no one is signed in.
- [x] T-001.1 [admin] Login form, httpOnly cookie `_koi_admin_jwt`, `requireAdmin()` guard
- [x] T-001.2 [admin] Tests for `actor-id` and `safe-redirect`

### US-002 Customer registers and signs in - `done (evidence: packages/api/integration-tests/http/register-e2e.spec.ts:25-68; password-reset-smtp.spec.ts:119-185; password-reset.spec.ts:53-73; customer-phone.spec.ts:46-99; qa PASS)`
As a **visitor**, I want to register and sign in so that I can top up, join
auctions and bid. *(Plan: Users and roles)*
- AC1: Registering with name, email, phone and password creates a customer account.
- AC2: Sign in, sign out, forgotten password and setting a new password all work. The reset email is actually delivered (D-013: SMTP via `nodemailer`. Mailpit in dev).
- AC3: The phone number is required and is stored on the customer as the account's WhatsApp number (US-080). *(D-008, answers mvp-Q1)* The backend enforces it too: `POST /store/customers` without a phone is rejected (D-014).
- [x] T-002.1 [storefront] Pages `daftar`, `masuk`, `lupa-sandi`, `atur-sandi`, `keluar` exist
- [x] T-002.2 [qa] Verify AC1 to AC2 end to end against the backend - `register-e2e.spec.ts:25-68` (register, phone saved normalised, sign-in, exactly one wallet). `password-reset-smtp.spec.ts:119-160` (real SMTP send, reset link, new password signs in). `:162-185` (redelivered event sends one email)
- [x] T-002.3 [qa] Verify AC3: registering without a phone is refused, by the form and by `POST /store/customers` directly, and the phone is saved on the customer - `customer-phone.spec.ts:46-99` (missing/empty/malformed refused. `/me` can't clear it. Valid phone normalised)
- [x] T-002.4 [backend] Password-reset email delivery over SMTP with `nodemailer` (D-013). `SMTP_*` vars in `.env.template`. Mailpit for dev - `src/subscribers/password-reset.ts`, `src/modules/smtp-notification/service.ts`, `medusa-config.ts:57-81`, `.env.template:12-21`
- [x] T-002.5 [backend] Reject `POST /store/customers` without a phone (D-014) - `src/api/middlewares.ts:51-91`, `src/api/store/customers/validators.ts:3-16`. `customer-phone.spec.ts:46-99`
- **Accepted 2026-11-14.** AC2's Mailpit caveat doesn't block: `password-reset-smtp.spec.ts:119-160` boots the real SMTP provider and asserts delivery through `nodemailer`, which is the code path. Mailpit is only the SMTP endpoint, and the missing env vars are container config, not code. qa's copy bug (`NewPasswordForm.tsx:92`, 15 minutes) is fixed. Phone uniqueness across accounts is not enforced. That belongs to US-080, not this story.

### US-003 One shared design system - `done`
As the **owner**, I want the storefront and the admin app to share one UI kit so
that they look and work the same. *(Plan: Frontends)*
- [x] T-003.1 [ui] `packages/ui` with Button, Card, Badge, Input, FormField, RenderIf, primitives
- [x] T-003.2 [storefront] [admin] Both apps import `@koi/ui`

---

## Epic 1: Store-credit wallet (Milestone 2)

Rules for every story in this epic: money is whole rupiah in integer columns.
Transactions are append-only. Balance = sum of transactions. Credit only pays
platform fees (no withdrawals, no transfers, no paying farmers).

### US-010 Customer sees balance and history - `done (evidence: packages/api/integration-tests/http/wallet.spec.ts:86-161; packages/api/integration-tests/http/customer-wallet.spec.ts:33-171; packages/api/src/modules/wallet/__tests__/wallet.spec.ts:15-53; qa PASS)`
As a **customer**, I want to see my balance and every transaction so that I
know what I can spend. *(Plan: Store credit wallet)*
- AC1: Balance equals the sum of my transactions.
- AC2: History lists type, signed amount, reference and date, newest first.
- AC3: The wallet is created when the profile is complete (D-011). Each customer has exactly one wallet, enforced by a unique constraint.
**PII (D-039, D-043):** the wallet and top-up tables are encrypted in US-092 (T-092.8). US-010 stays `done`. US-092 delivers it.
- [x] T-010.1 [backend] Wallet module: `wallet`, `wallet_transaction` (type, amount as whole rupiah with no size cap (D-012), reference, created_by). Link wallet to customer, with a unique constraint so there is one wallet per customer (D-011) - `src/modules/wallet/`, `src/links/customer-wallet.ts`, `src/migration-scripts/customer-wallet-unique-customer.ts`
- [x] T-010.2 [backend] Store route `GET /store/wallet` (balance + paginated transactions), identity from `auth_context` - `src/api/store/wallet/route.ts:28-75`. `wallet.spec.ts:86-161`
- [x] T-010.3 [storefront] Balance and history page under `akun` - `akun/saldo/page.tsx`. `AccountPage/components/Wallet.tsx`
- [x] T-010.4 [qa] Balance = sum. No update or delete path exists on transactions. A customer with an incomplete profile has no wallet, and completing the profile creates exactly one (also when the event fires twice) - `wallet.spec.ts:86`. `wallet.spec.ts` (module) `:36`. `customer-wallet.spec.ts:33-65,153-171`
- [x] T-010.5 [backend] Subscriber on `customer.created` and `customer.updated` runs an idempotent create-wallet workflow when the profile is complete (D-011) and no wallet exists - `src/subscribers/customer-wallet.ts`, `src/workflows/create-customer-wallet.ts`

### US-011 Customer requests a top-up - `done (evidence: packages/api/integration-tests/http/topup-requests.spec.ts:102-354; packages/api/src/api/store/topup-requests/route.ts:14-42; apps/storefront-koi/src/lib/data/topups.ts:65-88; qa PASS fix round 1)`
As a **customer**, I want to upload my transfer screenshot so that admin can
credit my wallet. *(Plan: How credit moves 1-2)*
**Depends on:** US-015 (the platform bank account is a setting in the settings table, D-009, D-010)
**Note:** the bank account lives in the settings table (D-009, D-010). Its admin
surface stays admin-only. The storefront reads the three bank fields from the
customer-facing `GET /store/platform-bank-account`, added by this story. That
route was the agreed way to keep the settings surface off `/store/*`.

**Screenshots are private (fix round 1, backend):** files go to a non-public
directory. The customer API returns `has_screenshot: boolean` instead of a
`screenshot_url`, so no customer ever receives a link to anyone's transfer
proof. Admins fetch the image through `GET /admin/topup-requests/:id/screenshot`
(admin token, D-018).
- AC1: Any amount is accepted (no minimum), as an integer.
- AC2: Uploading a screenshot creates a `pending` top-up request. The balance doesn't change yet.
- AC3: The page shows the platform's bank account to transfer to, read from the admin setting. *(D-009, answers mvp-Q2)*
- AC4: I can see my requests and their status (pending, approved, rejected with reason).
**PII (D-039):** the screenshot stays a private file (D-018). Any account number or phone shown with a request is masked. The top-up table is encrypted by US-092 (D-043, T-092.8).
- [x] T-011.1 [backend] `topup_request` model (amount, screenshot file, status, reviewed_by, reason) + create workflow - `src/modules/wallet/models/topup-request.ts`. `topup-requests.spec.ts:102,126,131,138,165`
- [x] T-011.2 [backend] Store routes: create request (with file upload), list my requests, read the platform bank account from settings (US-015) - `src/api/store/topup-requests/route.ts`, `src/api/store/platform-bank-account/route.ts`. `topup-requests.spec.ts:180,222,231,264-354`. Private files at `medusa-config.ts:84-105`
- [x] T-011.3 [storefront] Top-up form with the platform bank account, and the request list - `apps/storefront-koi/src/lib/data/topups.ts:65-88` (auth headers, `no-store`). TopupPage
- [x] T-011.4 [qa] Pending requests never change the balance - `topup-requests.spec.ts:102` (pending, 0 ledger rows)

### US-012 Admin approves or rejects a top-up - `done (evidence: packages/api/integration-tests/http/admin-topup-requests.spec.ts:102-309; admin-topup-requests-compensation.spec.ts:43-80; topup-requests.spec.ts:314-349; qa PASS)`
As an **admin**, I want to approve a top-up after checking the bank statement so
that credit only exists for real transfers. *(Plan: How credit moves 3)*
- AC1: Approving records one `manual_topup` (+) with the admin and a bank reference.
- AC2: Rejecting needs a reason that the customer can see. No transaction is recorded.
- AC3: A request can be decided only once.
- AC4: The screenshot is shown only to an admin, fetched through `GET /admin/topup-requests/:id/screenshot` (admin token), never from a stored public URL (D-018).
**PII (D-039, D-043):** the account number the customer transcribes, and any phone shown beside a request, are masked in API results and screens. The top-up table is encrypted by US-092 (T-092.8). US-012 stays `done`.
- [x] T-012.1 [backend] Approve/reject workflow (one mutation per step, compensation) + `/admin` routes - `src/workflows/decide-topup-request.ts:28-73`, `src/workflows/steps/decide-topup-request.ts:21-95`, `src/api/admin/topup-requests/`. `admin-topup-requests.spec.ts:196-309`, `admin-topup-requests-compensation.spec.ts:43-80`
- [x] T-012.2 [admin] Top-up queue `/saldo/topup`: screenshot via the admin route (not a stored URL), amount, approve/reject with reason - `apps/admin-koi/src/lib/data/topups.ts:91,112,142` (`requireAdmin` on each action)
- [x] T-012.3 [qa] Double approval impossible. Audit fields saved. The screenshot route answers 200 with an admin token and 401 with a customer token or none - `admin-topup-requests.spec.ts:255-272,292-309`. `topup-requests.spec.ts:314-349`
- **Accepted 2026-11-14.** Known limits, not AC failures: a double decision shows a generic toast because Medusa replaces the 409 text. The lock is in-memory (see US-090 T-090.4). The confirm/busy UI and screenshot render were read in code, not driven in a browser.

### US-013 Admin adjusts a balance - `done (evidence: packages/api/integration-tests/http/admin-wallet-adjustments.spec.ts:91-207; qa-wallet-adjustments-concurrency.spec.ts:66-125; packages/api/src/modules/wallet/service.ts:8-25; qa PASS fix round 1)`
As an **admin**, I want to correct a balance with a written reason so that
mistakes are fixed without editing history. *(Plan: Transaction types, Rules)*
- AC1: An adjustment can be + or -, and needs a reason. The admin is recorded.
- AC2: Existing transactions are never changed.
- AC3: A correction that would make the balance negative is refused with a clear error, and nothing is written (D-019).
**Note:** admin-koi shows Indonesian copy for the no-wallet error and the below-zero error.
**PII (D-039, D-043):** no PII of its own. The wallet table it reads is encrypted by US-092 (T-092.8). US-013 stays `done`.
- [x] T-013.1 [backend] Adjustment workflow + `/admin` route - `src/workflows/create-wallet-adjustment.ts:27-57`, `src/workflows/steps/create-wallet-adjustment.ts:25-59`. `admin-wallet-adjustments.spec.ts:91-207`
- [x] T-013.2 [admin] `/saldo/koreksi` screen - `apps/admin-koi/src/lib/data/wallet-adjustments.ts:60,86,120` (`requireAdmin`. Signed amount built server-side from direction + magnitude), `src/lib/helpers/wallet-error.ts` (Indonesian copy, tested)
- [x] T-013.3 [qa] Reason required. Append-only holds. A correction below Rp0 is refused and writes nothing (AC3) - `admin-wallet-adjustments.spec.ts:116-146,180-207`. `qa-wallet-adjustments-concurrency.spec.ts:104-125` (lock released on the refused path)
- **Accepted 2026-11-15.** Not AC failures: the history doesn't show `created_by` after a reload (the GET route omits it, the DB stores it). A signed-out redirect loses the deep link (pre-existing). The UI wasn't driven in a browser.

### US-014 Admin edits the fee table - `done (evidence: packages/api/integration-tests/http/fee-categories.spec.ts:50-172; packages/api/src/modules/platform-settings/models/fee-category.ts:7-17; apps/admin-koi/src/components/FeeTable.tsx; qa PASS; AC3 carried forward to US-030 AC7)`
As an **admin**, I want to edit each category's listing and join fees so that
pricing can change without code. *(Plan: Fees)*
- AC1: The fee table holds category name, listing fee per lot and join fee per auction (integers).
- AC2: It's seeded with the four approved categories and fees (Lokal no cert 50.000/100.000, Lokal cert 100.000/250.000, Import cert 200.000/500.000, Premium 400.000/1.000.000).
- AC3: *(Carried forward to US-030 AC7.)* A change applies only to auctions created after it, never to approved ones. It needs the auction table, which US-030 builds, so this story can't prove it.
- [x] T-014.1 [backend] `fee_category` model, seed, `/admin` CRUD routes - `src/modules/platform-settings/models/fee-category.ts:7-17`, `src/scripts/seed-fee-categories.ts:6-30`, `src/api/admin/fee-categories/`. `fee-categories.spec.ts:50-172`
- [x] T-014.2 [backend] *(Superseded, moved to US-030 T-030.6)* Auctions store the fees they were created with (snapshot) - passed as T-030.6, `farmer-auctions.spec.ts:255-281,445-512`
- [x] T-014.3 [admin] `/pengaturan/biaya` screen - `apps/admin-koi/src/components/FeeTable.tsx`, `src/lib/data/fee-categories.ts`
- **Accepted 2026-11-14 with AC3 carried forward.** AC3 and T-014.2/T-014.4 are not passed here: they need the auction table. US-030 AC7, T-030.6 and T-030.7 prove them, and US-030's qa must check them.
- [x] T-014.4 [qa] *(Superseded, moved to US-030 T-030.7)* Editing a fee doesn't change an existing auction's fees - passed as T-030.7, `farmer-auctions.spec.ts:255-281`

### US-015 Admin edits auction settings - `done (evidence: packages/api/integration-tests/http/admin-settings.spec.ts:84-217; apps/admin-koi/src/components/SettingsForm.tsx; qa PASS)`
As an **admin**, I want to change the platform limits so that rules can be tuned.
*(Plan: Structure, Extend, Dead-on-arrival claims, How credit moves 1)*
- AC1: Editable values: extend window (default 5 min), max lots per auction (20), auction length (1-7 days), claim window (4 h), platform bank account (D-009).
- AC2: *(Carried forward to US-030 AC6.)* An extend-window change applies only to auctions that haven't started. It needs the auction table, which US-030 builds. No auction exists yet, so this story can't prove it.
- AC3: Settings are stored in a settings table in the database, not in env vars or config. *(D-010, answers mvp-Q3)*
- [x] T-015.1 [backend] Settings table + `/admin` routes (D-010) - `src/modules/platform-settings/`, `src/api/admin/settings/route.ts`. `admin-settings.spec.ts:84-217`
- [x] T-015.2 [admin] Settings section in `/pengaturan/biaya`, including the platform bank account - `apps/admin-koi/src/components/SettingsForm.tsx`
- [x] T-015.3 [qa] Live auctions keep their original extend window - superseded, moved to US-030 T-030.5, because it needs the auction table. Passed as T-030.5, `farmer-auctions.spec.ts:255-281`

---

## Epic 2: Becoming a farmer (Milestone 2)

Uses option A from D-003 (`docs/product/decisions.md`): a member login, `POST /vendor/sellers`,
the seller starts as `pending_approval`, a second member login right after registration
(D-030), and admin approval grants farmer access.

### US-020 Customer registers a farm - `done (evidence: packages/api/integration-tests/http/farm-registration.spec.ts:182-505; packages/api/src/api/utils/farm-registration.ts:55-142; packages/api/src/workflows/hooks/seller-registration.ts:52-96; packages/api/src/api/middlewares.ts:110-122,277-290; apps/storefront-koi/src/lib/data/farm.ts:52-232; qa PASS)`
As a **customer**, I want to submit a farm registration so that I can sell koi
at auction. *(Plan: Becoming a farmer)*
- AC1: The form requires farm name, location, KTP photo, KTP number (16-digit NIK), farm photos, and a bank account in my own name (D-017).
- AC4: The farm WhatsApp number is my registration phone, copied to `seller.phone`. The form shows it prefilled and not editable (D-016).
- AC5: KTP photo, NIK and bank details are stored privately and never appear on a public route, including `/store/sellers` (D-017).
- AC6: The seller's `member_email` must match my signed-in auth identity's email. Any other email is rejected.
- AC2: Submitting creates the seller as `pending_approval` under my same email and password.
- AC3: I can see my registration status.
**PII (D-039, D-043):** the stored NIK, bank details, phone and the KTP photo are encrypted at rest, and every API result and screen shows them masked, except the farmer's own registration screen, which shows the owner's own full values (self-view, D-045). US-092 delivers it (D-042, D-043, D-045). The private-key return to the uploader is confirmed by D-040.
- [x] T-020.1 [backend] Native seller fields cover name, description, address, `payment_details` (bank) and `phone`. Store KTP photo, NIK and farm photos as Mercur Custom Fields on `Seller` (`resources/best-practices/custom-fields`). List the doc pages used
- [x] T-020.5 [backend] Private upload route for the KTP photo. Mercur's `POST /vendor/uploads` needs an existing seller and stores files publicly, so it can't be used (D-017)
- [x] T-020.6 [backend] Middleware on public `/store/sellers` routes that strips `payment_details`, `professional_details` and `custom_fields` (KTP, NIK) (D-017)
- [x] T-020.7 [backend] Validate hook on `POST /vendor/sellers`: `member_email` from the body must match the caller's auth identity email (AC6)
- [x] T-020.8 [backend] Copy the customer's phone to `seller.phone` at registration (D-016)
- [x] T-020.2 [storefront] Member sign-in with the same credentials + `POST /vendor/sellers` flow, then member sign-in again right after registration to get a token for the new seller (D-030)
- [x] T-020.3 [storefront] Farm registration form + status page in the Farmer area
- [x] T-020.4 [qa] KTP photo, NIK and bank data never appear on public pages or any `/store/*` response. A mismatched `member_email` is rejected
- [x] T-020.9 [backend] *(Seed fix, not an AC. Found during the T-033.2 render check.)* Seed one dual-actor demo farmer: a customer row, its wallet and balance (D-011), the member login and an `open` seller under the same email, so the Farmer area (`/akun/kebun*`) and top-up work for that account. Today `sakura.koi.farm@koi.dev` exists only as member + seller: no customer row, no wallet, so no seeded farmer can use the Farmer area, while US-020 assumes a farmer is a customer. Extend `src/scripts/seed-koi.ts`. Keep the existing logins. The `docs/process/flow.md` credential line for the Farmer area is only accurate once this lands. - commit `1dc43de`, `packages/api/src/scripts/seed-koi.ts:701-710,911-981` (customer + wallet Rp500.000 + member + `open` seller. Idempotent re-run). Farmer area signed in as that login in the US-033 render check
- [x] T-020.10 [backend] *(Seed fix, not an AC. Found during the 2026-11-16 acceptance. Built in `4f35799`.)* The seed creates **no admin user**. Add a seeded admin to `src/scripts/seed-koi.ts` so `apps/admin-koi` (`/masuk`) and the `[qa]` browser checks have a login. Read `ADMIN_EMAIL` and `ADMIN_PASSWORD` from env, defaulting to `admin@koi.dev` / `supersecret`. Add both to `packages/api/.env.template` with the safe placeholder (never commit a real password). Idempotent re-run: an existing identity is reused, not duplicated. Document the pair in `docs/process/flow.md`'s accounts table (Admin row currently says "Seeded admin user" with no address). - not started

### US-021 Admin approves or rejects a farm - `done (evidence: packages/api/src/api/admin/farms/route.ts:120-128,194-219; packages/api/src/workflows/reveal-farm-pii.ts:19-27; packages/api/src/workflows/steps/pii-reveal.ts:15-71; packages/api/src/modules/pii-audit/service.ts:6-24; packages/api/src/workflows/steps/validate-seller-open.ts:28-33; packages/api/src/api/middlewares.ts:176-215; apps/admin-koi/src/components/FarmQueue.tsx:120-183,205-321,357-421; apps/storefront-koi/src/components/sections/AccountPage/FarmHomePage.tsx:34-44; packages/api/integration-tests/http/admin-farms.spec.ts:139-335; packages/api/integration-tests/http/pii-reveal.spec.ts:126-208; packages/api/integration-tests/http/farmer-auctions.spec.ts:283-315,604-630; qa PASS)`
**Depends on:** US-092 (masking and the logged reveal delivered here, column encryption also shipped in US-092, 2026-11-20).
As an **admin**, I want to review farm registrations so that only real farmers
can create auctions. *(Plan: Becoming a farmer)*
**PII (D-039, D-042):** the queue shows masked NIK, bank account and phone, plus a reveal action to compare the KTP/NIK, bank account and phone with the applicant. Every reveal is logged (D-042). US-092 delivers it.
- AC1: The queue shows the KTP photo, farm photos, and the bank account name versus the account holder's name. NIK, bank account and phone appear masked. The full value comes through the logged reveal (D-042).
- AC2: Approving gives farmer access. Rejecting needs a reason the applicant sees.
- AC3: Rejection is final, with no resubmission. It uses Mercur's `POST /admin/sellers/:id/suspend` with `reason` (sets `status_reason`, `rejected_at`). admin-koi never offers unsuspend for a rejected farm, because unsuspend goes straight to `open` (D-015).
- AC4: Farmer actions require `seller.status === open`. Mercur's `/vendor/*` doesn't check status, so our routes and workflows must.
- [x] T-021.1 [backend] `/admin` routes that use Mercur's seller approval workflow and, for rejection, the suspend workflow with a reason (D-015). Don't write new ones - `src/api/admin/farms/route.ts`, `src/api/middlewares.ts:176-215`. `admin-farms.spec.ts:201-335`
- [x] T-021.5 [backend] Shared check that a farmer's seller is `open`, used by every custom `/vendor/*` route and workflow (AC4, also US-030) - `src/workflows/steps/validate-seller-open.ts:16-34`. `farmer-auctions.spec.ts:283-315,604-630`
- [x] T-021.6 [backend] *(fixed 2026-11-20: when `input.member_id` is empty the guard now resolves the member by the same verified emailpass email before `assertNoRejectedRegistration`. `src/workflows/hooks/seller-registration.ts:116-136`. Rejected resubmit with a pre-registration token to 400 with the Indonesian message (was Mercur's 500) and 0 seller rows. Genuine first registration with the same token shape still 201 to `pending_approval`. Spec 2/2, `admin-farms` 6/6, unit 44/44.)* Rejected-registration guard misses the pre-registration member token (empty `actor_id`), so `POST /vendor/sellers` hits Medusa's duplicate-metadata 500 instead of the guard's 400. Finality holds (nothing written), only the error shape is wrong. Fix so the guard runs for that token too - `src/workflows/hooks/seller-registration.ts:120-125`. Spec exists at `integration-tests/http/admin-farms-rejection-stale-token.spec.ts` (reports `[low]`).
- [x] T-021.2 [admin] `/kebun` queue screen *(verified 2026-11-20: render check as `admin@koi.dev`, pending queue "Menunggu (1)", masked `*********003` / `3273**********01` / `******0099` / `S*** R*****`, reveal to full NIK + exactly 1 `pii_reveal_audit` row, approve to `open` + `approved_at`, reject with empty reason refused then `suspended` + `status_reason` + `rejected_at`. `apps/admin-koi/src/app/(app)/kebun/page.tsx:14-31`, `components/FarmQueue.tsx`, `lib/data/farms.ts:74-190`. Snapshot `.playwright-mcp/qa-t0212-kebun-queue.png`)*
- [x] T-021.3 [storefront] Farmer area appears once the seller is `open` *(verified 2026-11-20 at runtime: pending to "Menunggu persetujuan admin" closed state on `/akun/kebun/beranda`, `/lelang/baru` and `/lelang/<id>`. Approved via the admin queue to Farmer home + create form after a plain reload with **no re-login**, answering the open question. Rejected to "Pendaftaran kebun ditolak" with the exact reason. `apps/storefront-koi/src/lib/helpers/farm-status.ts:29-79`, `FarmHomePage.tsx:65,74-104`, `CreateAuctionPage.tsx:31`. API corroboration `admin-farms.spec.ts:201-215`. Snapshot `.playwright-mcp/qa-t0214-rejected-closed.png`)*
- [x] T-021.4 [qa] An unapproved or rejected (suspended) seller can't reach farmer actions *(verified 2026-11-20: 2 new cases in `farmer-auctions.spec.ts` - rejected (`suspended` + `approved_at` null) on create and submit to 403 with 0 rows written and the draft unchanged. Terminated likewise. 13/13 pass. Reason renders on `/akun/kebun/beranda` (documented render check). No unsuspend: `grep -rli unsuspend apps/admin-koi/src` to 0, backend `admin-farms.spec.ts:239-240` rejected unsuspend to 400, `:305-335` post-approval unsuspend to `open`)*

---

## Epic 3: Auctions for farmers (Milestone 3)

**Release risk to US-030's qa - closed 2026-11-15.** US-015 AC2 (extend
window) and US-014 AC3 (fee table) were accepted with those criteria carried
forward. US-030 AC6/AC7 (T-030.5/T-030.6/T-030.7) now prove both:
`packages/api/integration-tests/http/farmer-auctions.spec.ts:255-281` changes
the extend window and the fee table after creation and the stored values stay
the same. Fee recompute at submit (D-032) is proven by US-031 T-031.1
(`farmer-auctions.spec.ts:445-512`).

### US-030 Farmer creates an auction - `done (evidence: packages/api/integration-tests/http/farmer-auctions.spec.ts:154-224,226-253,255-281,283-315,317-347,349-416,445-512; qa PASS)`
As a **farmer**, I want to create an auction with lots so that customers can bid
on my koi. *(Plan: Structure, Pricing per lot, Fees, Delivery)*
- AC1: An auction has one category, a start and an end (1-7 days), and a delivery method (self-delivery or courier).
- AC2: Up to 20 lots. Each lot is one koi, with photos, OB (starting price) and KB (bid step), as integers. No reserve, no buy-it-now.
- AC3: Every lot belongs to the auction's category.
- AC4: The join fee and listing fee come from the fee table. The farmer can't set fees.
- AC5: A banned farmer can't create auctions. Only a seller with `status === open` can create one (US-021 AC4).
- AC6: *(Carried forward from US-015 AC2.)* The auction stores the extend window (`extend_window_minutes`) it was created with. A later settings change never alters an auction that already exists.
- AC7: *(Carried forward from US-014 AC3, changed by D-032.)* The auction stores its listing and join fees. They are computed from the fee table when the auction is created, and recomputed at every submit (US-031 AC2). A later fee-table change never alters an auction that is `scheduled` or later.
- AC8: A new auction starts as `draft`. The farmer can edit it until submit (US-031) (D-031).
- [x] T-030.1 [backend] Auction module: `auction` (farmer, category, start, end, join fee, listing fee, delivery method, status enum `draft | pending_approval | scheduled | live | closed | cancelled` (D-031), payer `customer_id` (D-033), fee override with reason (D-032), rejection reason (D-031), extend window snapshot (US-015 AC2), fee snapshot (US-014 AC3)), `lot` (OB, KB, current price, end time, winner, final price, status enum incl. `cancelled` with cancel reason (D-035)). Links to seller and product - `farmer-auctions.spec.ts:154-224`
- [x] T-030.2 [backend] Create-auction workflow that checks the limits from US-015, snapshots the current extend window and the category's fees onto the auction - `farmer-auctions.spec.ts:154-224,317-347`
- [x] T-030.3 [storefront] Farmer area: create auction and add lots with photos - `apps/storefront-koi/src/components/sections/AccountPage/CreateAuctionPage.tsx`. Storefront-koi `bun run check` (129 tests) clean. Browser screenshot `/tmp/koi-qa/10-create-auction-form.png` (read-only fees)
- [x] T-030.4 [qa] Limits enforced on the server, not only in the form - `farmer-auctions.spec.ts:317-347` (21 lots, `ob` 1.5, empty photos, fee in body all 400)
- [x] T-030.5 [qa] *(moved from T-015.3)* Changing the extend window doesn't change an existing auction's stored window - `farmer-auctions.spec.ts:255-281`
- [x] T-030.6 [backend] *(moved from T-014.2)* Auctions store their listing and join fees (recomputed at submit in T-031.1, D-032) - `farmer-auctions.spec.ts:255-281,445-512`
- [x] T-030.7 [qa] *(moved from T-014.4)* Editing a fee doesn't change a `scheduled` or later auction's fees - `farmer-auctions.spec.ts:255-281`
- [x] T-030.8 [backend] **Required before US-050.** Editing a draft's `end_at` doesn't update its existing lots' `end_time`: `updateDraftAuctionStep` (`packages/api/src/workflows/steps/auction.ts:436-485`) updates only the auction. Once US-050 closes lots on `end_time`, those lots would close at the old time. Fix so the lots' `end_time` follows the auction's `end_at` in the same workflow, with compensation, and add a test. Found after acceptance. US-030 stays `done`. - `farmer-auctions.spec.ts:392-408` (lots follow the new `end_at`, a lot added later takes it), `:483-528` (forced failure, compensation restores old `end_time`). Farmer-auctions 11 passed

### US-031 Farmer submits an auction. Listing fee charged at approval - `done (evidence: packages/api/integration-tests/http/farmer-auctions.spec.ts:445-512,553-602; packages/api/integration-tests/http/admin-auction-approval.spec.ts:162-184,186-201,203-222,259-305; apps/storefront-koi/src/components/sections/AccountPage/components/SubmitAuctionButton.tsx:67-82; apps/admin-koi/src/lib/helpers/auction-format.ts:49; qa PASS)`
As the **platform**, I want the listing fee checked when a farmer submits an
auction and charged when the admin approves it, so that farmers pay only for
auctions the platform accepts. *(Plan: How credit moves 5, Fees, Key flows: approve auction, D-020, D-031, D-032, D-033)*
**Depends on:** US-030 (auction exists), US-032 (the charge runs inside its approve workflow).
- AC1: Submit moves the auction `draft → pending_approval` (D-031).
- AC2: Submit recomputes the fees from the current fee table: listing fee = the category's listing fee x number of lots. Join fee = the category's join fee (D-032).
- AC3: Submit saves the farmer's `customer_id`, read from the member token's `app_metadata` (mvp-Q15, verify at runtime in this story), on the auction (D-033).
- AC4: At submit, a balance below the recomputed listing fee refuses the submission with a "top up" prompt, and nothing changes (status, fees and `customer_id` stay as they were).
- AC5: Approval records one `listing_fee` (-) on the wallet of the `customer_id` saved on the auction, at the final fee: the recomputed fee, or the admin's override for this auction (US-032 AC3).
- AC6: Approval re-checks that wallet's balance. If it's below the final fee, approval fails with a clear error, and nothing is saved (no charge, the auction stays `pending_approval`).
- AC7: All or nothing: the charge and `pending_approval → scheduled` are saved together, or neither is.
- AC8: Nothing is charged before approval, so rejecting an auction or lowering its fee never writes a refund (D-020).
**mvp-Q15 verified at runtime:** the member token's `app_metadata` carries the same identity's `customer_id` (`farmer-auctions.spec.ts:496`. QA also confirmed in the dev DB).
- [x] T-031.1 [backend] Submit workflow (`draft → pending_approval`): recompute fees, save `customer_id`, balance check (AC1 to AC4) + store/vendor route - `farmer-auctions.spec.ts:445-512,553-602`
- [x] T-031.4 [backend] Balance re-check + `listing_fee` charge steps inside US-032's approve workflow, with compensation (AC5 to AC7) - `admin-auction-approval.spec.ts:162-184,186-201,203-222`
- [x] T-031.2 [storefront] Submit action in the Farmer area. Short-balance prompt that links to top-up - `SubmitAuctionButton.tsx:67-82`. Storefront-koi `bun run check` clean. Screenshot `/tmp/koi-qa/31-after-submit.png`
- [x] T-031.5 [admin] Clear error in the `/lelang` queue when approval fails on a short balance - `apps/admin-koi/src/lib/helpers/auction-format.ts:49`, `auction-format.test.ts:56`. Admin-koi `bun run check` (28 tests) clean
**D-055 sweep (2026-11-16):** T-031.1/T-031.2: `insufficient_balance` on submit is English in source (`steps/listing-fee.ts:21`) and the storefront shows it **verbatim** to the farmer (`auction-submit.ts:18`) - breaks D-055. T-031.4/T-031.5: the same English message is embedded inside admin-koi's Indonesian sentence (`auction-format.ts:51-52`) - mixed language.
- [x] T-031.3 [qa] A failure after the charge rolls it back. A short balance refuses submission and approval and writes nothing. Resubmitting after a category or lot change recomputes the fees. The charge lands on the saved `customer_id`'s wallet. Rejection and a lowered fee write no refund - `farmer-auctions.spec.ts:445-512,553-602`. `admin-auction-approval.spec.ts:186-222,259-305`. Not verified: two truly concurrent approvals (a sequential second approve gets 409 and charges nothing, `admin-auction-approval.spec.ts:179-184`)

### US-032 Admin approves or rejects auctions - `done (evidence: packages/api/integration-tests/http/admin-auction-approval.spec.ts:131-160,162-184,224-257,259-305; apps/admin-koi/src/components/AuctionQueue.tsx; apps/storefront-koi/src/components/sections/AccountPage/components/EditAuction.tsx:76,226; qa PASS)`
As an **admin**, I want to approve each auction before it's scheduled so that
category, photos and fees are checked. *(Plan: Structure, Fees, D-020, D-031, D-032)*
- AC1: The queue lists only `pending_approval` auctions, with category, lots with photos, and fees (D-031).
- AC2: Approving moves `pending_approval → scheduled` and charges the listing fee in the same workflow (US-031).
- AC3: Admin can override the listing or join fee for this one auction, with a saved written reason. The listing-fee charge uses the overridden fee (D-020).
- AC4: Rejecting needs a written reason. The auction moves `pending_approval → draft`, the farmer sees the reason, fixes it and resubmits. No rejected status (D-031).
- AC5: Rejecting clears any fee override. The admin applies it again at approval if it's still wanted (D-032).
- AC6: *(Follow-up, D-049.)* Approving an auction whose `start_at` is now or in the past is refused with a clear error. Nothing is charged and the auction stays `pending_approval`. The admin rejects it with a reason so the farmer picks new dates.
- [x] T-032.1 [backend] Approve workflow + fee override with a reason + `/admin` routes - `admin-auction-approval.spec.ts:162-184,224-257`
- [x] T-032.4 [backend] Reject workflow: saves the reason, clears the override, moves `pending_approval → draft` (D-031, D-032) + `/admin` route - `admin-auction-approval.spec.ts:259-305`
- [x] T-032.2 [admin] `/lelang` approval queue (filters on `pending_approval`) with approve, override and reject-with-reason - `apps/admin-koi/src/components/AuctionQueue.tsx`. Admin-koi `bun run check` clean. Screenshots `/tmp/koi-qa/42-admin-queue.png`, `51-after-approve.png`, `61-after-reject.png`
- [x] T-032.5 [storefront] Farmer area: show the rejection reason on the draft and let the farmer edit and resubmit - `EditAuction.tsx:76,226`. `admin-auction-approval.spec.ts:285-305`. Screenshot `/tmp/koi-qa/21-draft-detail.png`
- [x] T-032.3 [qa] An override or a rejection without a reason is refused. A rejected auction is `draft` with the reason visible to its farmer and no override. A `draft` auction never shows in the queue. No status outside the plan's enum is written - `admin-auction-approval.spec.ts:131-160,224-257,259-305`
- [x] T-032.6 [backend] *(Follow-up, AC6, D-049.)* In `approveAuctionWorkflow` (`packages/api/src/workflows/decide-auction.ts`), refuse when `start_at <= now`: `MedusaError` `INVALID_DATA` (400) with code `start_passed`, checked before the wallet lock and charge. Add `start_at` to what the approve path reads (`getPendingAuctionStep`, `steps/auction.ts:304-337`, is shared with reject. Reject must keep working on a passed start). Spec in `admin-auction-approval.spec.ts`: a `pending_approval` auction with a past `start_at` to 400 `start_passed`, no `listing_fee` row, status still `pending_approval`. Rejecting the same auction still works. No route shape change, no codegen. - `steps/auction.ts:340-348` (`refuse_started`), `decide-auction.ts` approve passes it before the payer read, wallet lock and charge. `admin-auction-approval.spec.ts:203-223`. Browser: past-start approve to 400, 0 `listing_fee` rows, still `pending_approval`, reject works
- [x] T-032.7 [admin] *(Follow-up, AC6.)* `/lelang`: map code `start_passed` in `auctionApproveErrorMessage` (`apps/admin-koi/src/lib/helpers/auction-format.ts:49`) to a clear Indonesian message that tells the admin to reject with a reason so the farmer picks new dates. Add a case to `auction-format.test.ts`. `bun run check` clean. - `auction-format.ts:54-56`, `auction-format.test.ts:61-66`. Admin-koi `bun run check` (29 tests) clean. Browser toast shows the Indonesian message
**D-055 sweep (2026-11-16):** T-032.6/T-032.7: `start_passed` (admin-only) is English in source (`steps/auction.ts:347`). Admin-koi translates it client-side (`auction-format.ts:54-56`), so the admin reads Indonesian.
**Follow-up (2026-11-15):** T-032.6 and T-032.7 were added after acceptance (`mvp-Q31` to D-049). US-032 stays `done`. Both were qa-verified and product-owner-accepted on 2026-11-16 (commit `c323956`). AC6 is now proven (`admin-auction-approval.spec.ts:203-223` 400 `start_passed`, no fee row, still `pending_approval`. Reject path still works. Admin-koi toast).

### US-033 Auctions start and farmers track them - `done (evidence: packages/api/src/modules/auction/models/auction.ts:6-13; packages/api/src/jobs/start-auctions.ts; packages/api/src/workflows/start-auction.ts; packages/api/integration-tests/http/auction-start-job.spec.ts:83-105; packages/api/integration-tests/http/admin-auction-approval.spec.ts:203-223,282-305; apps/storefront-koi/src/components/sections/AccountPage/FarmHomePage.tsx:212-241; apps/storefront-koi/src/lib/helpers/auction-status.ts:16-28,33-40; live job tick in dev DB scheduled → live, log "found 1, started 1"; screenshot .playwright-mcp/qa-us033-farm-beranda-tabs.png; qa PASS)`
As a **farmer**, I want to see my auctions and their status so that I know
what's live. *(Plan: Design rules, statuses)*
- AC1: Statuses follow `draft → pending_approval → scheduled → live → closed | cancelled`. A rejected auction returns `pending_approval → draft`. There is no rejected status (D-031).
- AC2: A scheduled auction becomes `live` at its start time automatically.
- [x] T-033.1 [backend] Scheduled job moves `scheduled → live` (idempotent, batched, logs a summary) - `src/jobs/start-auctions.ts` (pages of 50, per-id try/catch, summary log), `src/workflows/start-auction.ts` (lock `auction:<id>`, guard, `setAuctionFieldsStep`). Auction-start-job + admin-auction-approval 11 passed. Real minute tick in dev DB: scheduled to live at 21:49:09, log `found 1, started 1`, lot untouched
- [x] T-033.2 [storefront] Farmer area: my auctions list with status - `FarmHomePage.tsx:212-241` (Semua + six D-031 tabs, `aria-current`), `auction-status.ts:16-28,33-40`. Storefront-koi `bun run check` (131 tests) clean. Browser all 7 tabs filter, screenshot `.playwright-mcp/qa-us033-farm-beranda-tabs.png`. Render check 25 loads, 0 hydration errors from our code (remaining intermittent `useId` mismatch is the known upstream React issue, `.claude/skills/render-check/SKILL.md` "Known upstream issue", not blocking)
- [x] T-033.3 [qa] Job is safe to run twice - `auction-start-job.spec.ts:83-105` (second run: `updated_at` identical, workflow returns `started: false`). Not verified: one bad row not stopping the batch (code read only, `start-auctions.ts:36-46`). Two truly concurrent ticks (guarded by the per-auction lock + re-check, not run)

**Readiness (2026-11-15):** ready. No open question blocks it. AC1 is D-031's enum, which already exists (`packages/api/src/modules/auction/models/auction.ts:5-12`). AC2 is a plan Key flow. `mvp-Q31` is answered (D-049): approval refuses a passed `start_at` (US-032 T-032.6). The job is unchanged.
**Lots: the job does not touch them.** Lots are created `open` with `end_time` = the auction's end (`packages/api/src/workflows/steps/auction.ts:207-226`). The plan's lot lifecycle starts at "Open for bids" and has no state before it. Closing (`open → unsold | won`) and `live → closed` belong to US-050 (T-050.1, T-050.2). Because a lot is `open` while its auction is still `scheduled`, the bid gate must check that the **auction** is `live`, not the lot's status (US-042).
**Was a gap. Now closed.** Editing a draft's `end_at` didn't update its existing lots' `end_time`. T-030.8 fixed it (commit `c323956`, `farmer-auctions.spec.ts:392-408,483-528`): lots follow the auction's new `end_at`, with compensation. US-050 can rely on `lot.end_time`.

#### Briefs

```text
Story: US-033 (task T-033.1)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria
- AC1: Statuses follow `draft → pending_approval → scheduled → live → closed | cancelled`. A rejected auction returns `pending_approval → draft`; there is no rejected status (D-031).
- AC2: A scheduled auction becomes `live` at its start time automatically.

## Decisions in force
D-031: the enum and its transitions. This job writes only `scheduled → live`.
CLAUDE.md §8/§9: every mutation is a workflow with compensation; jobs fetch by id, run a workflow, are idempotent and batch.

## Build
- `src/jobs/start-auctions.ts`, schedule `* * * * *`. Read the ids of auctions with
  `status = scheduled` and `start_at <= now` through query.graph. Confirm the `$lte`
  filter in the Medusa docs; if it isn't supported, say so before you improvise.
  Process the ids in chunks of 50. Run `startAuctionWorkflow` once per id. A failure
  on one id is logged and the job continues with the rest. Finish with one logger
  line: found / started / skipped / failed.
- `src/workflows/start-auction.ts`: lock `auction:<id>` (same key as approve), then
  a guard step that re-reads the auction and skips (does not throw) unless it is
  still `scheduled` with `start_at <= now`, then reuse `setAuctionFieldsStep`
  ({ status: "live" }, which has compensation built in), then release the lock.
- Lots are NOT touched (see Readiness above).

## Start from
- packages/api/src/workflows/decide-auction.ts:31-37,91-96 (lock key + release pattern; import only)
- packages/api/src/workflows/steps/auction.ts:304-340 (guard-step shape), :356-388 setAuctionFieldsStep (reuse by import)
- packages/api/src/jobs/README.md (job file shape)
- packages/api/integration-tests/http/admin-auction-approval.spec.ts:48-110 (seeding a seller + auction directly)

## Do not touch
- apps/** (no frontend in this task)
- packages/api/src/workflows/{decide-auction,submit-auction,create-auction,update-draft-auction,draft-auction-lots}.ts,
  src/workflows/steps/{auction,listing-fee}.ts, src/api/vendor/auctions/**, src/api/admin/auctions/** (import only, no edits)
- docs/

## Spec
packages/api/integration-tests/http/auction-start-job.spec.ts. Call the job's default export with getContainer():
- scheduled + start in the past → live; lots unchanged (status `open`, same end_time)
- scheduled + start in the future → stays scheduled
- draft / pending_approval / cancelled with start in the past → unchanged
- run the job twice → second run changes nothing, no error

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                                   → clean
cd packages/api && bun run test:integration:http -- auction-start-job        → pass (alone)
No route changed, so no codegen.
Report: standard header + the job's log line from a run.

## Open questions
none
```

```text
Story: US-033 (task T-033.2)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=45 min

## Acceptance criteria
- AC1 (shown to the farmer): each auction shows its status label from the D-031 enum; no other status is invented.
- AC2 (visible result): a scheduled auction shows "Live" once the job has run. No client-side status flipping: show what the server returns.

## Decisions in force
D-003: member token + x-seller-id through the existing vendorHeaders().
D-005: @koi/ui components only. Typed @mercurjs/client only, never raw fetch.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /vendor/auctions?limit&offset&status | yes, packages/api/src/api/vendor/auctions/route.ts:152-180; validators.ts status enum | { auctions: (VendorAuction & { lot_count })[], count, limit, offset } |

## Build
Turn the minimal list in FarmHomePage into the status tracker:
- status filter tabs: Semua + the six statuses, using auctionStatusLabel; sent as `status` to the route
- pagination from `count`
- each row: lot count, start–end as date + time (id-ID), status badge
Keep the existing Ubah/Lihat links and the draft submit button as they are.

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/FarmHomePage.tsx:173-262 (MyAuctions)
- apps/storefront-koi/src/lib/data/auctions.ts:125-136 getMyAuctions: add an optional status argument
- apps/storefront-koi/src/lib/helpers/auction-status.ts (labels; has a test)
- the FeedPagination / FeedFilters cells already used by the lelang feed

## Do not touch
- packages/api/**, apps/admin-koi/**
- SubmitAuctionButton.tsx, CreateAuction*.tsx, EditAuction*.tsx, akun/kebun/lelang/**

## Definition of done
cd apps/storefront-koi && bun run check                            → pass
Browser check (render-check skill / playwright MCP): http://127.0.0.1:3001/akun/kebun/beranda signed in as sakura.koi.farm@koi.dev; filter to one status, then page
Note: that login is now a full dual-actor demo farmer — customer row, wallet (Rp500.000), member and `open` seller (`seed-koi.ts:701-710,911-981`, T-020.9, commit `1dc43de`). Sign in with it directly; no hand-made farmer account needed.
Report: standard header + screenshot path.

## Open questions
none
```

```text
Story: US-033 (task T-033.3)   Release: mvp
Agent: qa   Expected: <=30 min

Verify AC1, AC2. Decisions: D-031.
Code under test: packages/api/src/jobs/start-auctions.ts, src/workflows/start-auction.ts, FarmHomePage.tsx.
Commands (alone, nothing else on Jest): cd packages/api && bun run test:integration:http -- auction-start-job;
cd apps/storefront-koi && bun run check.
Watch for: the job writing any status except `live`; touching lots; a second run writing again;
one bad row stopping the batch; a draft/pending auction going live.
Browser: the Farmer area list shows Live after the job runs on a seeded scheduled auction whose start is in the past.
Report PASS/FAIL per AC with file:line and command output. Don't change app code.
```

---

## Epic 4: Joining and bidding (Milestone 4)

### US-040 Customer browses real auctions - `done (evidence: packages/api/integration-tests/http/store-lots.spec.ts:153-410 (8/8); packages/api/src/api/store/lots/route.ts:80,105-125; apps/storefront-koi/src/lib/data/lots.ts:67,175; apps/storefront-koi/src/components/sections/LotDetailsPage/components/LotPage.tsx:83,243-251; LotDetailsPage.tsx:26 (real 404); storefront bun run check pass (161 tests); browser closed-sold/unsold/cancelled and tab counts; qa PASS)`
As a **customer**, I want to browse live and upcoming auctions and their lots so
that I can choose what to bid on. *(Plan: Milestone 4)*
- AC1: `lelang` and lot pages show API data. The demo constants are removed.
- AC2: Each lot shows photos, OB, KB, current price and time left.
- AC3: Lots of `scheduled`, `live` and `closed` auctions are public. `draft`, `pending_approval` and `cancelled` auctions never are. A closed lot shows its final price and "Terjual" or "Tidak terjual", never who won: no winner field of any kind on a public route or page (D-046). A cancelled lot inside a public auction stays visible, labelled "Dibatalkan", with no price, no final price, no sold label, no winner and no bids (D-050).
- [x] T-040.1 [backend] Public store routes `GET /store/lots` and `GET /store/lots/:id` (the storefront is lot-centric: `lelang` lists lots, and `/lelang/[id]` takes a lot id) - built 2026-11-16, qa PASS 2026-11-16 (committed in `c323956`. `store-lots.spec.ts` 8 specs pass per backend report)
- [x] T-040.2a [storefront] `lib/data/lots.ts` + `lib/adapters/lot.ts` (+ test). The `lelang` feed on API data - built 2026-11-16, qa PASS 2026-11-16 (uncommitted. `lot.test.ts` 5 cases, cancelled-lot card). **Browser render NOT verified**: the app container can't launch chromium. Only `curl` was run. qa must run the render check on `/lelang`.
- [x] T-040.2b [storefront] The lot page `/lelang/[id]` on API data (photos, OB, KB, current price, time left). Remove the demo lots from `const/auctions.ts`
- [x] T-040.2c [storefront] Home page hero and lot strip on API data (`const/home.ts` demo lots link to ids `1…n`, which 404 once T-040.2b lands)
- [x] T-040.3 [qa] No demo data left in auction views

**Readiness (2026-11-15):** ready. `mvp-Q28` answered (D-046): public statuses are `scheduled`, `live` and `closed`. Closed lots show final price and sold/unsold, never the winner. The "Selesai" tab stays. `mvp-Q32` answered (D-050): a cancelled lot inside a public auction stays visible as "Dibatalkan", with no price, no final price, no sold label, no winner and no bids. No lot can be cancelled before US-091, so the tasks build it now (flag, labels) and US-091 only produces the cancelled lots.
**Known interim:** the live room (`/live`) keeps its demo lots until US-046 T-046.2. Its tiles link to demo ids, which 404 once T-040.2b lands. Accepted until US-046 and recorded here so qa doesn't fail US-040 on it.
**Interpretation of AC2, for qa:** the lot page shows all five (photos, OB, KB, current price, time left). The feed card keeps photo, current price and time left. OB and KB are on the lot page.
**Out of this story:** bids, bid counts and bidder names (US-044), join (US-041), the live room's demo data (US-046 T-046.2), the cart demo (fixed-price cart is out of MVP scope).

#### Briefs

```text
Story: US-040 (task T-040.1)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria
- AC1: `lelang` and lot pages show API data. (Backend part: the routes those pages read.)
- AC2: Each lot shows photos, OB, KB, current price and time left. (Backend part: the response carries them.)
- AC3: Lots of `scheduled`, `live` and `closed` auctions are public; never `draft`, `pending_approval`, `cancelled` auctions. A closed lot returns final price and sold/unsold, never any winner field (D-046). A cancelled lot inside a public auction is returned too, with `cancelled: true` and null price fields (D-050).

## Decisions in force
D-017: seller payment_details, professional_details and custom_fields (KTP, NIK) never appear on a /store route.
D-039 / D-045: no one else's PII in a store response. A public route returns no phone, email, bank or NIK for anyone.
D-044: the farmer's bank details reach only the winner, through US-051's reveal. Never here.
D-032: the join fee shown is the final one: fee_override_join_fee ?? join_fee.
D-046: PUBLIC_AUCTION_STATUSES = ["scheduled", "live", "closed"] in one constant. A closed lot returns final_price and
  sold; never winner_customer_id or any other winner field.
D-050: a cancelled lot (lot status `cancelled`, D-035) inside a public auction is still listed. It returns
  cancelled: true, and current_price, final_price and sold are all null. No bids for it. Its auction status still
  decides visibility; a `cancelled` auction is never public.

## Build (reads only, query.graph, no workflow)
Response shape (the storefront brief pins it):
  StoreLot = {
    id, title: string|null, description: string|null, photos: string[],
    ob, kb, current_price: number|null (null when the lot is cancelled), end_time (ISO),
    final_price: number|null   (null while the lot is open, and when cancelled),
    sold: boolean|null         (null while open, and when cancelled; true for won/paid/shipped/delivered/claimed; false for unsold),
    cancelled: boolean         (true when the lot status is `cancelled`, D-050),
    auction: { id, status, start_at, end_at, join_fee, delivery_method,
               category: { id, name } | null,
               seller: { id, name, handle } | null }
  }
  GET /store/lots?limit&offset&status → { lots: StoreLot[], count, limit, offset }, default limit 20, max 100.
    status = auction status, one of PUBLIC_AUCTION_STATUSES (anything else → 400). No status → scheduled + live,
    ordered by end_time ASC. status=closed → closed auctions' lots, ordered by end_time DESC (newest result first).
  GET /store/lots/:id → { lot: StoreLot }; 404 when the lot is missing OR its auction isn't public (a draft lot id must not leak)
    A lot cancelled inside a public auction is 200, with cancelled: true (D-050).
The raw lot status is not returned (won/paid/shipped would tell about the winner); `sold` and `cancelled` are the only
  result flags. `cancel_reason` stays private.
Never selected: payer_customer_id, winner_customer_id, listing_fee, fee_override_*, rejection_reason,
  cancel_reason, extend_window_minutes, any seller field other than id/name/handle.
Filtering lots by auction status: try a same-module relation filter on `lot` (filters: { auction: { status } }).
  If query.graph won't do it, query `auction` by status with nested lots and flatten/sort/slice in memory, with a
  `ponytail:` comment (ceiling: a few hundred public auctions; upgrade: SQL or the Index module). Say which one you used.
Category: one batched fee_category read (no link exists), same as toAdminAuctions.
Photos/title: lot → product readOnly link (product.title, product.description, product.images.url).
Store routes need the publishable key only. No customer auth: the pages are public.
Write the mapper in the store route file. Don't import from src/api/vendor/** (different, private shape).

## Start from
- packages/api/src/api/admin/auctions/route.ts:40-75 (batched category read + lot mapping, copy the idea, don't import)
- packages/api/src/api/vendor/auctions/route.ts:100-125 (product.title / product.images.url fields)
- packages/api/src/links/{auction-seller,lot-product}.ts (readOnly links Query walks)
- packages/api/src/api/middlewares.ts:242-245,325-328 (storePiiMask + seller-field guard already on all of /store; add validateAndTransformQuery entries next to /store/wallet :265-278)
- integration-tests/http/admin-topup-requests.spec.ts:70-80 (publishable key in a spec)

## Do not touch
- apps/**
- src/modules/auction/models/** (no schema change in this task)

## Spec
packages/api/integration-tests/http/store-lots.spec.ts:
- a live and a scheduled auction's lots are listed, ordered by end_time; lots of draft / pending_approval / cancelled auctions and closed auctions' lots are not (no status)
- a cancelled lot (D-050) inside a live auction, in both the list and GET /store/lots/:id: 200, cancelled true, current_price, final_price and sold all null, and no cancel_reason; same for one inside a closed auction, listed under status=closed
- status=closed lists a closed auction's lots: a won lot with final_price set and sold true, an unsold lot with sold false
- status=cancelled or status=draft → 400
- GET /store/lots/:id: 200 for a public lot, including a closed one; 404 for a draft and a cancelled auction's lot
- a closed lot whose winner_customer_id is set: neither the list nor GET /store/lots/:id contains the substring "winner"
  (no winner key of any kind) or the winner's customer id value
- join_fee = the override when set
- JSON.stringify(response) contains none of: payment_details, custom_fields, professional_details, phone, email,
  payer_customer_id, winner_customer_id, listing_fee, fee_override_reason

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                         → clean
cd packages/api && bun run codegen                                 → routes.d.ts has store.lots
cd packages/api && bun run test:integration:http -- store-lots     → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (method, path, query, response, errors).

## Open questions
none (mvp-Q28 answered, D-046)
```

```text
Story: US-040 (task T-040.2a)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=45 min
Starts after: T-040.1 has delivered its contract and codegen.

## Acceptance criteria
- AC1: `lelang` and lot pages show API data. The demo constants are removed. (This task: the `lelang` feed.)
- AC2: Each lot shows photos, OB, KB, current price and time left. (Card: photo, current price, time left.)
- AC3: A closed lot shows final price and "Terjual" / "Tidak terjual" under "Selesai", never who won (D-046). A cancelled lot shows "Dibatalkan" and no price (D-050).

## Decisions in force
D-005 @koi/ui; typed @mercurjs/client only; D-039 nothing beyond seller name/handle is shown; money id-ID via formatPrice.
D-046: keep the "Selesai" tab. A closed lot shows final price and "Terjual" / "Tidak terjual", never the winner.
D-050: a cancelled lot (lot status `cancelled`, D-035) stays in the feed, labelled "Dibatalkan", with no price, no final price, no sold label and no bids. Its auction may be scheduled, live or closed.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/lots?limit&offset&status | no → T-040.1 (ordered first) | { lots: StoreLot[], count, limit, offset }; no status = scheduled + live, status=closed = results |
| GET | /store/lots/:id | no → T-040.1 | { lot: StoreLot } (used by T-040.2b) |

## Build
- src/lib/data/lots.ts: listLots({ limit = FEED_LIMIT, status? }) and getLot(id), both `cache: 'no-store'`. getLot returns null on 404.
- src/lib/adapters/lot.ts: StoreLot → AuctionProduct. Cancelled (lot.cancelled, D-050) → status "cancelled",
  currentBid 0, cancelled: true, endsAt undefined (no clock). Otherwise: sold !== null (lot closed) → "ended"; else auction
  scheduled → "upcoming", live → "live". Ended: currentBid = final_price ?? current_price, plus a sold flag for the
  "Terjual" / "Tidak terjual" label. Otherwise currentBid = current_price. endsAt = end_time,
  image = photos[0], listing = { seller: auction.seller.name, sellerKind: "farm",
  category: auction.category.name, note: description }.
  Leave bidCount and bids undefined (no bids until US-044). Add a node:test file next to it (include the cancelled case).
- Add `openingBid` and `bidStep` (optional numbers) to AuctionState in src/types/product.ts, filled from ob/kb (T-040.2b renders them).
  Add `cancelled?: boolean` there too. Keep `currentBid` required: the adapter sets `currentBid: 0` for a cancelled lot
  (a cancelled lot is closed, so no bid, cart, terminal or sheet ever receives it — those readers are untouched) and
  the cancelled flag gates every place a price would render. One `ponytail:` note on the 0: ceiling is the four readers
  above; upgrade is making `currentBid` optional if a cancelled lot ever reaches one of them.
- Add `cancelled` to AuctionStatus (src/types/product.ts:25) with `{ label: "Dibatalkan", variant: "muted", pulse: false }`
  in AUCTION_STATUS (src/const/stamps.ts:50) and a `cancelled: "lot dibatalkan"` key in STATUS_LABEL
  (src/const/auctions.ts:268, `Record<AuctionStatus|"all">` forces it). No "Dibatalkan" tab: DEFAULT_AUCTION_TABS is
  explicit, leave it.
- AuctionProductCard: with `cancelled`, pass no `sale` to ProductFacts (the price row and "Bid" label disappear,
  ProductFrame.tsx:324) and no `trailing` (no tally, no clock). The status pill already says "Dibatalkan".
- Tabs: a cancelled lot appears under "Semua" only. The "Selesai" tab stays closed (ended) lots; there is no
  "Dibatalkan" tab (D-050).
- If this no longer fits 45 min, split it: T-040.2a keeps the data layer, adapter and test; a new
  T-040.2d [storefront] takes the `cancelled` status (types/product.ts, const/stamps.ts, const/auctions.ts) and the
  AuctionProductCard rendering. Say in the report which one you did.
- AuctionsPage (server) loads listLots() and listLots({ status: "closed" }) and passes both, joined, as `lots` down
  through AuctionsFeed → Auctions; the "Selesai" tab shows the ended ones. Never render a winner. Remove the
  DEFAULT_AUCTION_LOTS default from Auctions.tsx. Keep client-side filterGoods over the first FEED_LIMIT lots,
  like CategoryPage, with a `ponytail:` note (ceiling 100 lots; upgrade: server-side filter params).

## Start from
- src/components/sections/AuctionsPage/AuctionsPage.tsx, components/AuctionsFeed.tsx, components/Auctions.tsx:67-79
- src/lib/adapters/product.ts + product.test.ts (adapter + test pattern)
- src/components/sections/CategoryPage/CategoryPage.tsx:71 (FEED_LIMIT loader pattern)

## Do not touch
- packages/api/**, apps/admin-koi/**
- LivePage/**, const/live.ts (US-046), Cart/** (out of scope), akun/kebun/** (US-030–033)

## Definition of done
cd apps/storefront-koi && bun run check                        → pass
render-check skill on http://127.0.0.1:3001/lelang with a seeded live + scheduled auction: real lots, no picsum images
Report: standard header + screenshot path.

## Open questions
none
```

```text
Story: US-040 (task T-040.2b)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=45 min
Starts after: T-040.2a (shares lib/data/lots.ts and lib/adapters/lot.ts).

## Acceptance criteria
- AC1: `lelang` and lot pages show API data. The demo constants are removed.
- AC2: Each lot shows photos, OB, KB, current price and time left. (The lot page shows all five.)
- AC3: A closed lot's page shows final price and "Terjual" / "Tidak terjual", never who won (D-046). A cancelled lot's page is a normal 200 page (not 404) showing "Dibatalkan" and no price (D-050).

## Decisions in force
Same as T-040.2a. D-050: a cancelled lot's page is a normal 200 page (not 404) showing "Dibatalkan" and no price, no
final price, no "Terjual" / "Tidak terjual", no winner and no bids.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/lots/:id | no → T-040.1 | { lot: StoreLot }; a cancelled lot inside a public auction is 200 |
| GET | /store/lots | no → T-040.1 | grid under the lot (same list as the feed) |

## Build
- app/(main)/lelang/[id]/page.tsx: generateMetadata uses getLot(id).
- LotDetailsPage (server) loads getLot(id) (null → notFound()) and listLots(), and passes lot, lots and
  media = photos.map(src => ({ src, kind: "image" })) to LotDossier → LotPage. LotDossier stops reading demo data.
- LotPage: render OB (openingBid) and KB (bidStep) with formatPrice next to the current price. A closed lot (D-046):
  final price and "Terjual" / "Tidak terjual" in place of the current price and countdown; no winner shown. A cancelled
  lot (D-050): "Dibatalkan" where the price and countdown sit, no price figure, no OB/KB price row, no bid controls, no
  bid history. Remove the
  DEFAULT_AUCTION_LOT / DEFAULT_AUCTION_LOTS / DEFAULT_LIVE_MEDIA defaults for lot, lots and media.
- const/auctions.ts keeps only UI config (DEFAULT_AUCTION_FILTER, _TABS, _SORTS, STATUS_LABEL). Delete DEFAULT_AUCTION_LOTS,
  DEFAULT_AUCTION_LOT, the demo bidders and bidsFor. Move what other screens still import:
  LiveRoom/LiveRoomPage → into const/live.ts with `ponytail:` "US-046 T-046.2 replaces";
  const/cart.ts → inline its one demo product; lib/helpers/filter-goods.test.ts → a local fixture in the test.

## Start from
- src/components/sections/LotDetailsPage/LotDetailsPage.tsx, components/LotDossier.tsx:21-36, components/LotPage.tsx:55-62,150-215
- src/components/cells/MediaGallery/MediaGallery.tsx:7-13 (MediaItem)
- grep -rn "const/auctions" src (every importer)

## Do not touch
- packages/api/**, apps/admin-koi/**, akun/kebun/**; don't rewire LiveRoom to the API (US-046)

## Definition of done
cd apps/storefront-koi && bun run check                                  → pass
grep -rn "DEFAULT_AUCTION_LOTS\|DEFAULT_AUCTION_LOT\b\|bidsFor" apps/storefront-koi/src → only const/live.ts (live room)
render-check skill on http://127.0.0.1:3001/lelang/<seeded lot id> and on an unknown id (404 page, no crash)
Report: standard header + screenshot paths.

## Open questions
none
```

```text
Story: US-040 (task T-040.2c)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=30 min
Starts after: T-040.2a (reuses listLots + the lot adapter).

## Acceptance criteria
- AC1: `lelang` and lot pages show API data. The demo constants are removed. (This task: the home page links into them, so it must not point at demo ids.)

## Decisions in force
Same as T-040.2a.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/lots?limit | no → T-040.1 | { lots: StoreLot[], count, limit, offset }; no status = scheduled + live only |

## Build
HomePage (server) loads listLots(SHELF_LIMIT) once. featured = the lot whose end_time comes first; lots = the rest.
Pass both into Landing → Home. With no lots, hide the hero card and the strip; don't fall back to demo data.
Delete DEFAULT_FEATURED / DEFAULT_LOTS from const/home.ts and the defaults in Home.tsx:51-52.
A cancelled lot can land in `lots`; it renders through the same card (no price, "Dibatalkan" pill, T-040.2a). Don't
filter it out.

## Start from
- src/components/sections/HomePage/HomePage.tsx (it already loads listSellers the same way), components/Landing.tsx, components/Home.tsx:51-52,125-150

## Do not touch
- packages/api/**, apps/admin-koi/**, the partner band (already on real sellers)

## Definition of done
cd apps/storefront-koi && bun run check                       → pass
render-check skill on http://127.0.0.1:3001/ ; the hero card links to a real /lelang/<lot id>
Report: standard header + screenshot path.

## Open questions
none
```

```text
Story: US-040 (task T-040.3)   Release: mvp
Agent: qa   Expected: <=30 min

Verify AC1, AC2, AC3. Decisions: D-017, D-039, D-044, D-045, D-032, D-046, D-050.
Code under test: packages/api/src/api/store/lots/**, apps/storefront-koi/src/lib/{data/lots.ts,adapters/lot.ts}, AuctionsPage/**, LotDetailsPage/**, const/auctions.ts.
Commands (alone): cd packages/api && bun run test:integration:http -- store-lots; cd apps/storefront-koi && bun run check.
Browser (render-check): /lelang and /lelang/<id> signed out. Every lot is a seeded API lot; OB, KB, current price and countdown are on the lot page.
A seeded closed auction: its lots are under "Selesai" with final price and Terjual / Tidak terjual; no winner on the card or lot page.
A cancelled lot inside a public auction (seed one by hand if needed, D-050): still in the feed and its /lelang/<id> page is 200, labelled "Dibatalkan", no price, no final price, no Terjual label, no winner, no bids.
Watch for: any PII or private field in /store/lots responses (curl it and grep for phone/email/payment_details/custom_fields/
payer_customer_id/winner_customer_id/cancel_reason, and "winner" at all on a closed or cancelled lot); a draft, pending or cancelled auction's lot reachable by id; demo picsum images or "Sakai Fish Farm" left anywhere in /lelang.
Report PASS/FAIL per AC with file:line and command output. Don't change app code.
```

### US-041 Customer joins an auction - `done (evidence: packages/api/integration-tests/http/join-auction.spec.ts:126-266 (12/12); packages/api/src/modules/auction/__tests__/auction-participant.spec.ts:33-63 (3/3); apps/storefront-koi/src/lib/helpers/join-auction.ts:72-81; JoinAuction.tsx:52-58,100-117; browser join wrote 1 participant + 1 join_fee −100000; qa PASS; ban clause → US-059, D-047)`
As a **customer**, I want to join an auction by paying the join fee once so that
I can bid on all its lots. *(Plan: Structure, Fair play, Strikes)*
- AC1: Join fee recorded as `join_fee` (-) once per auction. The participant is added in the same workflow.
- AC2: Short balance blocks joining with a "top up" prompt.
- AC3: Joining is allowed any time until the auction ends, including after bidding starts.
- AC4: A farmer can't join their own auction. A banned customer can't join. *(Ban clause delivered and verified by US-059 T-059.1, D-047, not checked in this story.)*
- [x] T-041.1a [backend] `auction_participant` model + migration (unique per auction + customer) - built 2026-11-16, qa PASS 2026-11-16 (committed in `c323956`. `Migration20261115211617.ts:10` unique index. `auction-participant.spec.ts` 3 cases)
- [x] T-041.1b [backend] Join workflow + `POST`/`GET /store/auctions/:id/join` (balance check, charge, participant) - built 2026-11-16, qa PASS 2026-11-16 (committed in `c323956`. `join-auction.spec.ts` 12 specs pass per backend report)
- [x] T-041.2 [storefront] Join button with the fee shown and a short-balance prompt
- [x] T-041.3 [qa] Joining twice charges once. Own-auction users are blocked (banned users: US-059, D-047)
**D-055 sweep (2026-11-16):** T-041.1b: `insufficient_balance` (`steps/join-fee.ts:112,165`) and `own_auction` (`:61`) are English in source. T-041.2 translates them client-side (`join-auction.ts:72-87`), so the customer reads Indonesian. Backend copy to be translated when the join code is next touched. `already_joined`/`auction_not_joinable` are 409 (never shown).

**Readiness (2026-11-15):** ready. `mvp-Q29` answered (D-047) and `mvp-Q30` answered (D-048). Depends on US-040 (below). Where each rule comes from:
- **Charge:** plan "How credit moves" step 4 and Key flows "Join auction". One workflow checks the balance, records `join_fee` (-) and adds the participant, all or nothing. The amount is the final join fee, `fee_override_join_fee ?? join_fee` (D-032). The balance is a sum of the ledger, never a stored number (CLAUDE.md section 8). The wallet row is locked with the same `wallet:<id>` key as approval and adjustments. No wallet (profile incomplete, D-011) counts as Rp0 and gets the top-up prompt.
- **Joining twice:** AC1 "once per auction". A database unique index on (auction_id, customer_id), plus a refusal before any charge (409 `already_joined`). Nothing is charged a second time.
- **Own auction:** plan Fair play, "A farmer cannot join or bid on their own auction". Checked by comparing the caller's customer id with `auction.payer_customer_id`, the farmer's customer id saved at submit (D-033). Every `scheduled`/`live` auction passed submit, so the field is always set. No customer-to-seller link is needed (D-003). ponytail: a farm with a second member isn't caught. Upgrade path: also match seller members, when a farm can have more than one.
- **Closed auction:** AC3 / plan Structure, "any time until the auction ends". `draft`, `pending_approval`, `closed` and `cancelled` are refused. `scheduled` (before the start) and `live` are allowed, including while a lot runs past `end_at` on extends (D-048).
- **Banned customer:** AC4. No ban exists in the code yet. US-041 ships without a ban check. US-059 T-059.1 adds it to join (and bid) and US-059's qa verifies it (D-047). **Dependency note for qa:** don't fail US-041 on the ban clause.
- **No refund on leaving** (plan Cancellations): no leave route is built. Refunds on cancel are US-060 / US-091. They will find participants in this table and charges by `reference = auction_id`.
- Depends on US-040 (the lot page the button sits on, and `GET /store/lots/:id`).

#### Briefs

```text
Story: US-041 (task T-041.1a)   Release: mvp
Agent: backend   Expected: <=30 min

## Acceptance criteria
- AC1: Join fee recorded as `join_fee` (−) once per auction. The participant is added in the same workflow. (This task: the participant table and its once-per-auction constraint.)

## Decisions in force
plan "Custom modules": `auction_participant (customer, joined at)` lives in the auction module.
CLAUDE.md §9: soft reference `customer_id` (text), never a foreign key into another module. No link is added now (nothing reads participant → customer yet).

## Build
- src/modules/auction/models/auction-participant.ts: id prefix "apart", customer_id text, belongsTo auction
  (hasMany `participants` on Auction). created_at is the "joined at".
  Index: unique on [auction_id, customer_id], scoped to live rows like fee_category's name.
- Register the model in AuctionModuleService (service.ts) and export a DTO type.
- Migration: `medusa db:generate auction` (DATABASE_URL inline, see the koi-delivery skill).

## Start from
- packages/api/src/modules/auction/models/lot.ts (belongsTo + index shape)
- packages/api/src/modules/platform-settings/models/fee-category.ts:14 (unique index) and its migration :9 (partial unique index SQL)
- packages/api/src/modules/wallet/__tests__/wallet.spec.ts (module test runner)

## Do not touch
- the existing Auction/Lot columns, the existing migration Migration20261115115753.ts, src/workflows/**, src/api/**, apps/**

## Spec
packages/api/src/modules/auction/__tests__/auction-participant.spec.ts: a second participant row for the same
auction + customer is refused by the database; the same customer in another auction is fine.

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                      → clean
cd packages/api && bun run test:integration:modules -- auction-participant → pass (alone)
cd packages/api && npx medusa db:migrate (inside the container)  → migration applied
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + the generated migration file name.

## Open questions
none
```

```text
Story: US-041 (task T-041.1b)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: T-041.1a.

## Acceptance criteria
- AC1: Join fee recorded as `join_fee` (−) once per auction. The participant is added in the same workflow.
- AC2: Short balance blocks joining with a "top up" prompt.
- AC3: Joining is allowed any time until the auction ends, including after bidding starts.
- AC4: A farmer can't join their own auction. (Ban part: delivered by US-059 T-059.1, D-047. Not in this task.)

## Decisions in force
D-032: fee = fee_override_join_fee ?? join_fee.
D-033: auction.payer_customer_id = the farmer's customer id (own-auction check).
D-047: no ban check in this task. D-048: joinable while status is scheduled or live, also past end_at.
D-011 / D-019 spirit: no wallet = Rp0. The balance never goes below Rp0 (check under the lock).
CLAUDE.md §8: ledger append-only; balance = SUM; lock the wallet; every mutation in a workflow.

## Build
src/workflows/join-auction.ts (input: auction_id, customer_id from req.auth_context.actor_id):
  1. acquireLockStep `auction-join:<auction_id>:<customer_id>`
  2. guard step (read-only): the auction exists (404); its status is scheduled or live, otherwise 409 code
     `auction_not_joinable` (D-048: no end_at check); payer_customer_id !== customer_id (403 code `own_auction`);
     not already a participant (409 code `already_joined`). Returns the fee and the customer's wallet id.
  3. acquireLockStep `wallet:<wallet_id>` (same key as decide-auction.ts:57-62)
  4. balance check step: SUM via walletBalance(); short → 400 code `insufficient_balance`, message names the join fee
  5. create participant step (compensation: delete it)
  6. charge step: append `join_fee`, amount −fee, reference = auction_id, created_by = customer_id. Last mutation,
     no compensation (same reasoning as chargeListingFeeStep).
  7. release both locks
  Fee Rp0 (an admin override): still adds the participant. Write no Rp0 ledger row; say so in a comment.
  New steps go in src/workflows/steps/join-fee.ts. Don't edit steps/listing-fee.ts; import walletBalance from api/store/wallet/route.ts.
Routes: src/api/store/auctions/[id]/join/route.ts
  POST → 201 { participant: { auction_id, joined_at }, wallet_transaction_id }
  GET  → { joined: boolean, join_fee: number }
  Both: authenticate("customer", ["bearer","session"]) in middlewares.ts. Identity only from auth_context. No body (POST strict empty).
Ban (D-047): no ban step. Leave a `ponytail:` in the guard naming US-059 T-059.1 as the place the ban check lands.

## Start from
- packages/api/src/workflows/decide-auction.ts:31-99 (lock order, balance check, last-mutation charge)
- packages/api/src/workflows/steps/listing-fee.ts:12-65 (copy the shape; don't edit)
- packages/api/src/api/store/wallet/route.ts:28-36 walletBalance
- packages/api/src/api/middlewares.ts:265-278 (customer auth on a store route)
- integration-tests/http/admin-auction-approval.spec.ts:48-110 (seeding farmer, auction, wallet)

## Do not touch
- apps/**; src/workflows/{decide-auction,submit-auction,create-auction,update-draft-auction,draft-auction-lots}.ts,
  steps/{auction,listing-fee}.ts; src/api/vendor/**, src/api/admin/auctions/**; src/api/store/lots/** (US-040)

## Spec
packages/api/integration-tests/http/join-auction.spec.ts:
- live auction, balance ≥ fee → 201; one `join_fee` row = −fee with reference = auction id; balance drops by fee
- scheduled auction → allowed (AC3, before the start)
- live auction with end_at in the past (a lot in extension) → allowed (D-048)
- second POST → 409 already_joined; still one ledger row
- two concurrent POSTs → exactly one 201, one ledger row
- balance < fee → 400 insufficient_balance; no participant, no ledger row
- no wallet → 400 insufficient_balance
- override join fee used when set
- caller = the auction's payer customer → 403 own_auction
- draft / pending_approval / closed / cancelled → 409 auction_not_joinable
- no customer token → 401
- GET reports joined true/false

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                          → clean
cd packages/api && bun run codegen                                  → routes.d.ts has store.auctions.$id.join
cd packages/api && bun run test:integration:http -- join-auction    → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (both routes, error codes).

## Open questions
none (mvp-Q29 → D-047, mvp-Q30 → D-048)
```

```text
Story: US-041 (task T-041.2)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=45 min
Starts after: T-041.1b contract + US-040 T-040.2b (the lot page).

## Acceptance criteria
- AC1: Join fee recorded as `join_fee` (−) once per auction. (UI: the fee is shown before joining; after joining the page shows "Sudah ikut", not the button.)
- AC2: Short balance blocks joining with a "top up" prompt.
- AC3: Joining is allowed any time until the auction ends, including after bidding starts.
- AC4: A farmer can't join their own auction. (UI: show the server's refusal; don't guess client-side.)

## Decisions in force
D-005 @koi/ui; typed client only; keep ClientError.code and never branch on message text; money id-ID via formatPrice.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/lots/:id | no today → US-040 T-040.1 (must be done first) | { lot: StoreLot } with auction.id, auction.join_fee, auction.status |
| GET | /store/auctions/:id/join | no → T-041.1b (ordered first) | { joined, join_fee } (customer token) |
| POST | /store/auctions/:id/join | no → T-041.1b | 201 { participant, wallet_transaction_id }; 400 insufficient_balance; 403 own_auction; 409 already_joined / auction_not_joinable |
| GET | /store/wallet | yes, src/api/store/wallet/route.ts | { balance, … }, to show the balance beside the fee |

## Build
- src/lib/data/join.ts: getJoinState(auctionId) (null when signed out), joinAuction(auctionId) → { value } | { error, code }.
- Lot page CTA: signed out → "Masuk untuk ikut lelang" (ROUTES.login?redirect=this page);
  not joined → "Ikut lelang · Rp…" + a confirm dialog that shows the fee and the balance;
  joined → "Sudah ikut" badge (the live-room link stays);
  insufficient_balance → the top-up prompt linking ROUTES.topup (copy SubmitAuctionButton's pattern);
  own_auction / auction_not_joinable → show the server message.
- Helper join-failure.ts + .test.ts mapping code → copy (pure).

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/components/SubmitAuctionButton.tsx (insufficient_balance → top-up prompt)
- apps/storefront-koi/src/lib/helpers/auction-submit.ts + .test.ts (code → message helper)
- apps/storefront-koi/src/components/sections/LotDetailsPage/components/LotPage.tsx:150-215 (CTA block)
- apps/storefront-koi/src/lib/data/cookies.ts:4 getAuthHeaders

## Do not touch
- packages/api/**, apps/admin-koi/**, LivePage/** (US-046), akun/kebun/**

## Definition of done
cd apps/storefront-koi && bun run check                        → pass
render-check skill: /lelang/<live lot> as a seeded customer with enough balance (join → "Sudah ikut"), with a short balance (top-up prompt), signed out (login link), and as sakura.koi.farm@koi.dev on its own lot (refusal shown)
Report: standard header + screenshot paths.

## Open questions
none
```

```text
Story: US-041 (task T-041.3)   Release: mvp
Agent: qa   Expected: <=30 min

Verify AC1–AC4. Decisions: D-011, D-032, D-033, D-047, D-048, CLAUDE.md §8 (append-only, SUM, wallet lock).
Code under test: src/modules/auction/models/auction-participant.ts, src/workflows/join-auction.ts, steps/join-fee.ts,
src/api/store/auctions/[id]/join/route.ts, storefront lib/data/join.ts + the lot page CTA.
Commands (alone, one Jest run at a time): cd packages/api && bun run test:integration:modules -- auction-participant;
bun run test:integration:http -- join-auction; cd apps/storefront-koi && bun run check.
Watch for: a double charge under concurrency; a charge without a participant or the reverse; balance read outside
the wallet lock; a ledger row updated or deleted; join allowed on closed/cancelled/draft; the farmer joining their own auction;
identity taken from the body; join refused on a live auction past end_at (D-048 allows it).
Ban part of AC4: not in this story (D-047, delivered and verified by US-059). Don't fail US-041 on it.
Report PASS/FAIL per AC with file:line and command output. Don't change app code.
```


### US-042 Customer places a bid on the website - `done (evidence: packages/api/integration-tests/http/place-bid.spec.ts:139-291 (10/10, incl. :213-232 concurrent equal bids [201, 400], one row); packages/api/src/workflows/place-bid.ts:25-28 (lock `lot:<id>`); packages/api/src/api/store/bids/route.ts (POST only, no retract); apps/storefront-koi/src/components/sections/LotDetailsPage/components/PlaceBid.tsx:38-67; browser OB prefill, success, refusal; qa PASS; ban clause → US-059, D-047)`
As a **joined customer**, I want to bid on a lot so that I can win it. *(Plan: Bidding, Pricing per lot, D-023)*
- AC1: Only joined customers can bid. Not the farmer, not banned users. *(Ban clause delivered and verified by US-059 T-059.1, D-047, not checked in this story.)*
- AC2: The first bid on a lot may equal OB. Every later bid must be at least current price + KB. A lower bid is rejected with the minimum allowed amount (D-023). "First" means no bid that isn't removed: once every bid is removed, the next may equal OB again (D-036).
- AC3: The lot row is locked and the server's timestamp decides order. Of two equal bids, the first wins and the second is rejected with the new current price.
- AC4: Bids can't be retracted.
- AC5: Each bid saves bidder, amount, source (`web`) and time.
- [x] T-042.1 [backend] `bid` model + place-bid workflow with row lock - built 2026-11-16, qa PASS 2026-11-16 (**uncommitted**: `models/bid.ts`, `Migration20261116050149.ts`, `workflows/place-bid.ts`, `workflows/steps/bid.ts`. Lock key `lot:<id>`. `place-bid.spec.ts` 10 specs pass per backend report)
- [x] T-042.2 [backend] Store route `POST` bid, identity from `auth_context` - built 2026-11-16, qa PASS 2026-11-16 (**uncommitted**: `api/store/bids/{route,validators}.ts`, `middlewares.ts` `/store/bids` entry, `routes.d.ts` `store.bids`. Rules: first bid = OB, later >= current + KB, lot lock, concurrency)
- [x] T-042.3 [storefront] Bid control on the lot page `/lelang/[id]` wired to `POST /store/bids`, with rejection messages keyed on status + code
- [x] T-042.4 [qa] Concurrent equal bids: exactly one accepted
- [x] T-042.5 [qa] First bid = OB accepted. First bid < OB rejected. A later bid < current + KB rejected

**D-055 sweep (2026-11-16):** T-042.1/.2: `own_auction` (`steps/bid.ts:85`), `not_participant` (`:103`), `invalid_amount` (`:144`) are Indonesian in source. `auction_not_live`/`lot_not_open` (`:111,119`) are English but 409 (Medusa rewrites the body, never shown, T-042.3 writes its own copy, `place-bid.ts:118-123`). `bid_too_low` see the follow-up below.
**Scope note (2026-11-16):** bid removal is US-072 (T-072.1 adds `removed_at`/`removed_by` to `bid`), extend is US-043, the ban check is US-059 (D-047). None of them is in US-042. Until US-072 lands, every `bid` row is a live bid, so AC2's "no bid that isn't removed" reduces to "no bid" (`steps/bid.ts` `minimum`).
**Bid gate:** the **auction's** status must be `live` (409 `auction_not_live`). The lot must be `open` (409 `lot_not_open`). A lot is `open` while its auction is still `scheduled` (US-033 note), so the lot status alone isn't the gate.
**Lock limit:** `acquireLockStep` is in-memory without redis, so AC3 holds within one backend process only. Production needs T-090.4.
**Follow-up after acceptance (2026-11-16, not a reopen):** the `bid_too_low` refusal text was English ("Bid at least Rp...") inside the Indonesian UI. `@mercurjs/client` keeps only `message` and `code`, so a numeric `minimum` in the body never reaches the storefront. Fix in progress, per D-055: the **backend message itself** is translated ("Bid minimal Rp1.100.000. Harga sekarang Rp1.000.000.", `src/utils/bid.ts`, uncommitted, not yet qa-verified) and the storefront keeps showing it verbatim (`place-bid.ts:103-108`). Patching or wrapping the client was explicitly rejected by the owner (D-055). AC2/AC3 stay met. The amount and `current_price` are already correct. Still to fix in the same round: the test fixture `apps/storefront-koi/src/lib/helpers/place-bid.test.ts:49-58` still uses the old English text.

#### API contract (from the backend report, 2026-11-16, pinned for T-042.3)

```text
POST /store/bids            auth: customer bearer/session (middlewares.ts), publishable key
Body   { lot_id: string, amount: integer >= 1 }          (Zod: z.number().int().min(1); no customer id in the body)
201    { bid: { id, lot_id, amount, source: "web" | "whatsapp", created_at }, current_price: number }
400    invalid_amount                — not a whole rupiah >= 1
400    bid_too_low                   — message names the minimum, e.g. "Bid at least Rp1.100.000."
401    no customer token
403    own_auction                   — caller is the auction's payer customer (D-033); checked before membership
403    not_participant               — caller hasn't joined (US-041)
404    unknown lot
409    auction_not_live | lot_not_open
       Medusa's error handler rewrites 409 bodies (code and message become generic). Apps key on the
       STATUS, never the body, and re-read the lot (GET /store/lots/:id) to show the current state.
```

#### Briefs

```text
Story: US-042 (task T-042.1)   Release: mvp
Agent: backend   Expected: <=45 min
Status: built 2026-11-16, awaiting qa. Brief recorded after the fact so qa and fix rounds have it.

## Acceptance criteria
- AC2: The first bid on a lot may equal OB. Every later bid must be at least current price + KB. A lower bid is rejected with the minimum allowed amount (D-023). "First" means no bid that isn't removed: once every bid is removed, the next may equal OB again (D-036).
- AC3: The lot row is locked and the server's timestamp decides order. Of two equal bids, the first wins and the second is rejected with the new current price.
- AC4: Bids can't be retracted.
- AC5: Each bid saves bidder, amount, source (`web`) and time.

## Decisions in force
D-023: first bid may equal OB; later >= current + KB.
D-036 / D-024: removal is US-072; leave room (a comment), add no removed fields now.
CLAUDE.md §8: whole-rupiah integers; lock where order matters; save current_price when the bid happens.
CLAUDE.md §9: thin module; soft customer_id (text), no FK into the customer module; one mutation per step with compensation.

## Build
- src/modules/auction/models/bid.ts: id prefix "bid", customer_id text, amount number (check >= 1),
  source enum web | whatsapp (default web), belongsTo lot (Lot.hasMany bids). Index on lot_id.
- Register Bid in AuctionModuleService; export BidDTO. Migration via `medusa db:generate auction`.
- src/workflows/place-bid.ts: acquireLockStep `lot:<lot_id>` → getBiddableLotStep (read-only guards + minimum)
  → createBidStep (compensation: delete) → setLotCurrentPriceStep (compensation: restore previous price)
  → releaseLockStep. No retract route (AC4): only POST exists.
- Leave a `ponytail:` in the guard naming US-059 T-059.1 as where the ban check lands (D-047),
  and a comment naming US-043 as where extend hooks in (after setLotCurrentPriceStep).

## Start from
- packages/api/src/workflows/join-auction.ts (lock + guard + create shape)
- packages/api/src/modules/auction/models/auction-participant.ts (belongsTo + index)
- packages/api/src/modules/auction/models/lot.ts:48-49 (named check constraint)

## Do not touch
- apps/**; src/workflows/{join-auction,decide-auction,create-auction,update-draft-auction}.ts; src/api/store/lots/**

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                         → clean
cd packages/api && bun run test:integration:http -- place-bid      → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + migration file name.

## Open questions
none (mvp-Q6 → D-023)
```

```text
Story: US-042 (task T-042.2)   Release: mvp
Agent: backend   Expected: <=30 min
Status: built 2026-11-16, awaiting qa. Starts after T-042.1.

## Acceptance criteria
- AC1: Only joined customers can bid. Not the farmer, not banned users. *(Ban clause delivered and verified by US-059 T-059.1, D-047; not checked in this story.)*
- AC2, AC3, AC5: as T-042.1 (the route runs that workflow).

## Decisions in force
D-033: auction.payer_customer_id is the farmer's customer id (own-auction check, before membership).
D-047: no ban check. D-048 does not apply (that is join; bidding needs the auction `live`).
CLAUDE.md §9: thin route, Zod in middlewares.ts, identity from req.auth_context only, both generics typed.

## Build
- src/api/store/bids/validators.ts: StorePlaceBid { lot_id: string min 1, amount: int 1..MAX_SAFE_INTEGER }.
- src/api/store/bids/route.ts POST → placeBidWorkflow → 201 { bid, current_price } (contract above).
- middlewares.ts: POST /store/bids → authenticate("customer", ["bearer","session"]) then validateAndTransformBody.
- Guard order in getBiddableLotStep: 404 lot → 403 own_auction → 403 not_participant → 409 auction_not_live
  → 409 lot_not_open → 400 invalid_amount → 400 bid_too_low (message names the minimum in id-ID rupiah).
- bun run codegen.

## Start from
- packages/api/src/api/store/auctions/[id]/join/route.ts (customer identity, error codes)
- packages/api/src/api/middlewares.ts (the /store/auctions/:id/join entry)

## Do not touch
- apps/**; src/api/store/lots/**, src/api/store/auctions/**

## Spec (packages/api/integration-tests/http/place-bid.spec.ts)
first bid = OB → 201 + row saved; first < OB → 400 bid_too_low, no row; next = current + KB → 201, one below → 400;
two concurrent equal bids → [201, 400], one row; not joined → 403 not_participant; payer → 403 own_auction;
auction scheduled/draft/closed/cancelled → 409; cancelled lot → 409; float / 0 → 400; anonymous → 401; unknown lot → 404.

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                         → clean
cd packages/api && bun run codegen                                 → routes.d.ts has store.bids
cd packages/api && bun run test:integration:http -- place-bid      → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract.

## Open questions
none
```

```text
Story: US-042 (task T-042.3)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=45 min
Starts after: US-040 T-040.2b (the lot page on API data) and US-041 T-041.2 (the join CTA on that page).

## Acceptance criteria
- AC1: Only joined customers can bid. Not the farmer, not banned users. (UI: the bid control shows only to a joined customer
  on a `live` auction; every refusal is the server's, never guessed client-side.)
- AC2: The first bid on a lot may equal OB. Every later bid must be at least current price + KB. A lower bid is rejected with the minimum allowed amount (D-023).
  (UI: prefill the minimum — OB when the lot has no bid yet, else current + KB — and show the server's bid_too_low message, which names the minimum.)
- AC3: … Of two equal bids, the first wins and the second is rejected with the new current price.
  (UI: on bid_too_low or any 409, re-read the lot and show the new current price.)
- AC4: Bids can't be retracted. (UI: no cancel/undo control.)

## Decisions in force
D-005 @koi/ui only. Typed client only, never raw fetch. Money via formatPrice (id-ID), integers only.
D-046 / D-050: no bid control on a closed or cancelled lot. D-047: no ban UI.
409 bodies are rewritten by Medusa: branch on err.status === 409, never on its code or message.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET  | /store/lots/:id | yes (T-040.1, committed) | { lot: StoreLot } — current_price, ob, kb, end_time, cancelled, auction.status |
| GET  | /store/auctions/:id/join | yes (T-041.1b, committed) | { joined, join_fee } (customer token) |
| POST | /store/bids | yes (T-042.2, uncommitted until US-042 is accepted) | contract above |
| —    | bid count / "has any bid" for the minimum | **no** | Not needed: use OB when current_price === ob AND no bid is known; otherwise trust the server's bid_too_low. See open question 1. |

## Build
- src/lib/data/bids.ts: placeBid(lotId, amount) → { ok: true, current_price } | { ok: false, status, code?, message }.
  401 → redirect to ROUTES.login?sessionExpired=true&redirect=<lot page> (copy createTopupRequest).
- src/lib/helpers/bid-failure.ts + .test.ts (pure): (status, code, message) → { message, reload: boolean }.
  400 bid_too_low → server message, reload true; 400 invalid_amount → "Masukkan jumlah rupiah bulat.";
  403 own_auction / not_participant → server message; 409 → "Lot ini sedang tidak menerima bid.", reload true.
- Lot page (LotPage.tsx CTA card, ~:140-215): for a joined customer on a `live`, non-cancelled, open lot, replace the
  "Masuk ruang bidding" link with an amount input (prefilled minimum, step = KB) + "Pasang bid" button.
  On 201 show the new current price; on reload, router.refresh() so the page re-reads GET /store/lots/:id.
  Signed out / not joined: keep US-041's CTA. Closed / cancelled / scheduled: no bid control.
- Don't wire BidTerminal in LiveRoom (US-046 owns /live).

## Start from
- apps/storefront-koi/src/lib/data/topups.ts:93-120 (mutate + ClientError + 401 redirect)
- apps/storefront-koi/src/lib/helpers/auction-submit.ts + .test.ts (code → message helper)
- apps/storefront-koi/src/components/sections/LotDetailsPage/components/LotPage.tsx:140-215 (CTA card)
- apps/storefront-koi/src/lib/data/lots.ts (getLot) and lib/data/join.ts (from T-041.2)

## Do not touch
- packages/api/**, apps/admin-koi/**, LivePage/** (US-046), BidHistory (US-044), polling (US-045)

## Definition of done
cd apps/storefront-koi && bun run check                            → pass
render-check skill on /lelang/<live lot id> as a seeded customer who joined: first bid = OB → new price shown;
bid below current + KB → server message with the minimum; as sakura.koi.farm@koi.dev on its own lot → refusal shown;
signed out → no bid control. If chromium can't launch in the container, say so plainly and give curl output.
Report: standard header + screenshot paths.

## Open questions
1. none blocking. The prefill is a convenience; the server is the authority on the minimum. If qa wants an exact
   "first bid" prefill, US-044 T-044.1 adds a bid count to the lot route and this prefill switches to it.
```

```text
Story: US-042 (tasks T-042.4, T-042.5)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent is running Jest. T-042.4/.5 cover the backend; re-run the browser part after T-042.3.

Verify AC1–AC5. Decisions: D-023, D-033, D-036 (scope: removal is US-072), D-047 (ban: not in this story), CLAUDE.md §8.
Code under test: src/modules/auction/models/bid.ts, migrations/Migration20261116050149.ts, src/workflows/place-bid.ts,
src/workflows/steps/bid.ts, src/api/store/bids/{route,validators}.ts, the /store/bids entry in src/api/middlewares.ts;
after T-042.3: storefront lib/data/bids.ts, lib/helpers/bid-failure.ts, LotPage.tsx bid control.
Commands (alone): cd packages/api && bun run test:integration:http -- place-bid; bun x tsc --noEmit -p .;
cd apps/storefront-koi && bun run check.
T-042.4: concurrent equal bids → exactly one 201, one row, current_price = that amount (place-bid.spec.ts "lets only one…").
  Also read the lock key (`lot:<id>`) and confirm the bid read happens after acquireLockStep.
T-042.5: first bid = OB → 201; first < OB → 400 bid_too_low naming OB; next < current + KB → 400 naming current + KB; = current + KB → 201.
AC3 wording check: AC3 says the loser "is rejected with the new current price"; the route's 400 bid_too_low message names
the new MINIMUM (current + KB), and the 201 carries current_price. Judge whether that proves AC3; if not, report it as
FAIL with the exact message, don't pass it silently.
Watch for: identity from the body; a float amount accepted; a bid on a scheduled auction's open lot (must be 409);
a bid on a cancelled lot; a bid row left behind when the price update fails (compensation); any retract/DELETE route (AC4).
Not in scope, don't fail on: ban check (US-059), extend (US-043), masked bidders (US-044), multi-process locking (T-090.4).
Browser (after T-042.3): render-check skill on /lelang/<live lot id>, flows above.
Report PASS/FAIL per AC with file:line and command output. Don't change app code.
```

### US-043 Late bids extend the lot - `done (evidence: packages/api/integration-tests/http/place-bid.spec.ts:342-429 (place-bid 17/17); packages/api/src/workflows/steps/bid.ts:130-136 (AC4 gate, 409 lot_ended), :268-292 (extend, never shortened :277, compensation); packages/api/src/workflows/place-bid.ts:50-55; apps/storefront-koi/src/components/sections/LotDetailsPage/components/LotPage.tsx:86-91,236; PlaceBid.tsx:97; live DB bid end_time − created_at = 5 min; live bid 30 s past end → 409, 0 rows; browser countdown 1m 18s → 4m 57s without reload; storefront check 174 tests; commit dd5f48a; qa PASS)`
As a **bidder**, I want late bids to extend the lot so that nobody wins by sniping.
*(Plan: Extend)*
- AC1: A bid in the last 5 minutes (the setting) moves that lot's end time to 5 minutes after the bid.
- AC2: It repeats until 5 minutes pass with no bid.
- AC3: Each lot extends on its own. Other lots keep their end time.
- AC4: A bid that arrives after the lot's end time is refused (409). The timer has ended, so the lot is no longer open for bids even before the close job runs. *(Plan: Lot lifecycle, "Open for bids --(timer ends)-->", added 2026-11-16, see below.)*
- [x] T-043.1 [backend] Extend step in the place-bid workflow, plus the bid-after-end gate (AC4) - `steps/bid.ts:130-136,268-292`. `place-bid.spec.ts:342-353,400-429` (incl. compensation restores end_time). Place-bid 17/17, backend tsc clean
- [x] T-043.2 [qa] Extend applies per lot and uses the auction's setting at its start. A bid after end_time is refused - `place-bid.spec.ts:377-388` (snapshot 5 used after setting changed to 10), `:389-399` (other lot unchanged, auction.end_at unchanged), `:400-413` (409, nothing written). Live 409 check. QA PASS
- [x] T-043.3 [storefront] Lot page shows the extended end time after a bid (re-read, no new route) - `LotPage.tsx:86-91,236`, `PlaceBid.tsx:97`. Storefront check 174 tests. Browser countdown 1m 18s to 4m 57s, no reload

**Readiness (2026-11-16):** ready once US-042 T-042.1 is accepted (the workflow it hooks into). No open question.
**Brief checked against the built code (2026-11-16):** matches. `getBiddableLotStep` already reads and returns
`end_time` and `auction_id` (`steps/bid.ts:21-32,56,159-160`). The hook point is after `setLotCurrentPriceStep`
(`place-bid.ts:40`) and before `releaseLockStep` (`place-bid.ts:48`). The 201 body is built at `bids/route.ts:53-62`
(type `StorePlaceBidResponse`, `:17-21`), where `end_time` is added. Two corrections, both in the T-043.1 brief:
- **Gap found (AC4):** the guard checks the auction's `live` status and the lot's `open` status (`steps/bid.ts:106-120`)
  but never `end_time`. The close job (US-050) runs once a minute, so a bid could land up to ~60 s after the end and
  the extend step would then push `end_time` forward, reviving a finished lot. The plan's lifecycle ends bidding when
  the timer ends. T-043.1 adds the gate (`now >= end_time` to 409 `lot_ended`). The storefront needs no change: it
  already treats every 409 as "not taking bids" and re-reads the lot (US-042 T-042.3 brief).
- The workflow currently returns `{ bid, lot }` where `lot` is `setLotCurrentPriceStep`'s result, i.e. the
  **pre-extend** row. The response's `end_time` must come from the extend step's output.
- The window is already snapshotted per auction: `auction.extend_window_minutes` (`models/auction.ts:38-40`), set at
  create from the settings table (`create-auction.ts:68`), never changed by a later settings edit (US-030 AC6, US-015 AC2).
  So "the setting" in AC1 means **the auction's stored value**, not the live setting.
- The hook goes in `placeBidWorkflow` (`src/workflows/place-bid.ts`), after `setLotCurrentPriceStep` and before
  `releaseLockStep`, under the same `lot:<id>` lock. `getBiddableLotStep` already returns `end_time` and `auction_id`.
- The server's time decides (CLAUDE.md section 8). A bid accepted at time `t` with `end_time - t <= window` sets
  `end_time = t + window`. The end time is never shortened (D-024): only move it when `t + window > end_time`.
- US-050 closes lots on `lot.end_time`. T-030.8 already keeps that column in step with draft edits.

#### Briefs

```text
Story: US-043 (task T-043.1)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: US-042 T-042.1/.2 accepted.

## Acceptance criteria
- AC1: A bid in the last 5 minutes (the setting) moves that lot's end time to 5 minutes after the bid.
- AC2: It repeats until 5 minutes pass with no bid.
- AC3: Each lot extends on its own. Other lots keep their end time.
- AC4: A bid that arrives after the lot's end time is refused (409); the timer has ended, so the lot is no longer open for bids even before the close job runs.

## Decisions in force
plan "Extend": window default 5 min, admin-editable; a change applies only to auctions that haven't started → the
  auction's snapshotted extend_window_minutes (US-030 AC6). Each lot extends on its own.
plan "Lot lifecycle": bidding ends when the timer ends (AC4); US-050 closes the lot on the next job tick.
D-024: end time is never shortened (also relevant when US-072 removes a bid later).
CLAUDE.md §8: server timestamp decides; save the new end_time when the bid happens; lock the row.
CLAUDE.md §9: one mutation per step, with compensation; no if/async in the composition (use transform/when).

## Build
- getBiddableLotStep (steps/bid.ts:40): also read auction.extend_window_minutes; return it in BiddableLot (:21-32).
- AC4 gate in getBiddableLotStep, right after the lot_not_open check (:114-120): if Date.now() >= end_time →
  MedusaError CONFLICT, code `lot_ended`, "This lot has ended." (409; Medusa rewrites the body, apps key on status).
  D-055: a 409 message never reaches a user, but write it in Indonesian anyway ("Lot ini sudah selesai.").
  The same instant rule as the close job (US-050 closes `end_time <= now`): a bid is accepted only while now < end_time.
- New step extendLotEndTimeStep (steps/bid.ts): input { lot_id, end_time, window_minutes, bid_at };
  bid_at = the saved bid's created_at (server time, from createBidStep's result).
  If end_time - bid_at <= window → update lot.end_time = bid_at + window, only when that is later than end_time.
  Otherwise no write (return the unchanged end_time). Compensation restores the previous end_time.
- placeBidWorkflow: call it after setLotCurrentPriceStep (place-bid.ts:40), before releaseLockStep (:48).
  Return its end_time (setLotCurrentPriceStep's `lot` is the pre-extend row; don't read end_time from it).
- POST /store/bids response (bids/route.ts:53-62, type :17-21): add `end_time` (ISO) beside current_price, so the
  client shows the new clock. This is an additive change to the contract; run codegen.
- Touch only this lot (AC3): the update filters by lot id; never the auction's end_at.

## Start from
- packages/api/src/workflows/place-bid.ts (the hook point)
- packages/api/src/workflows/steps/bid.ts (getBiddableLotStep, setLotCurrentPriceStep compensation shape :202-228)
- packages/api/src/modules/auction/models/auction.ts:38-40 (extend_window_minutes)
- packages/api/integration-tests/http/farmer-auctions.spec.ts:18-34 (forced-failure test workflow for compensation)

## Do not touch
- apps/**; src/workflows/{create-auction,update-draft-auction,join-auction}.ts; the settings module

## Spec (packages/api/integration-tests/http/place-bid.spec.ts, new describe "extend")
- bid with end_time 3 min away, window 5 → end_time = bid created_at + 5 min (± 1 s)
- bid with end_time 10 min away → end_time unchanged
- two bids in a row inside the window → second pushes it again (AC2)
- auction A has window 5, settings changed to 10 after create → extend uses 5 (snapshot)
- two lots in one auction: bid on lot 1 inside the window → lot 2's end_time unchanged (AC3)
- the auction's end_at unchanged
- forced failure after the extend step → end_time restored (compensation)
- AC4: lot whose end_time is 1 s in the past (auction still `live`, lot still `open`) → 409, no bid row, end_time
  and current_price unchanged

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                         → clean
cd packages/api && bun run codegen                                 → store.bids response has end_time
cd packages/api && bun run test:integration:http -- place-bid      → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + updated POST /store/bids contract.

## Open questions
none
```

```text
Story: US-043 (task T-043.3)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=20 min
Starts after: T-043.1 contract + US-042 T-042.3.

## Acceptance criteria
- AC1: A bid in the last 5 minutes (the setting) moves that lot's end time to 5 minutes after the bid.
  (UI: after a bid, the lot page countdown uses the returned end_time.)

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | /store/bids | yes after T-043.1 | 201 { bid, current_price, end_time } |
| GET  | /store/lots/:id | yes | { lot } with end_time |

## Build
- lib/data/bids.ts placeBid: pass end_time through. The lot page's countdown (useCountdown) takes the new end_time
  on success; router.refresh() already re-reads the lot. No new component. Live updates for other viewers are US-045.

## Do not touch
- packages/api/**, LivePage/**, polling (US-045)

## Definition of done
cd apps/storefront-koi && bun run check → pass
render-check skill on /lelang/<live lot whose end_time is < 5 min away>: bid → countdown jumps to ~5:00.
Report: standard header + screenshot path, or "browser NOT verified" with the reason.

## Open questions
none
```

```text
Story: US-043 (task T-043.2)   Release: mvp
Agent: qa   Expected: <=30 min

Verify AC1–AC4. Decisions: plan "Extend", plan "Lot lifecycle" (AC4), US-030 AC6 (snapshot), D-024 (never shortened), CLAUDE.md §8.
AC4: a bid on a `live` auction's `open` lot whose end_time has passed → 409, no row, no extend.
Code under test: src/workflows/place-bid.ts, src/workflows/steps/bid.ts (extend step), src/api/store/bids/route.ts;
storefront lib/data/bids.ts + the lot page countdown.
Commands (alone): cd packages/api && bun run test:integration:http -- place-bid; cd apps/storefront-koi && bun run check.
Watch for: the extend reading the live setting instead of auction.extend_window_minutes; client time used anywhere;
another lot's end_time or the auction's end_at changed; end_time moved earlier; extend computed outside the lot lock;
an extend left in place after a failed bid (compensation).
Browser: render-check on a live lot close to its end, as a joined customer.
Report PASS/FAIL per AC with file:line and command output. Don't change app code.
```

### US-044 Bidders are masked - `done (evidence: packages/api/integration-tests/http/store-lots.spec.ts:476-655 (14/14, 7 new cases at :476,:523,:552,:577,:589,:612); packages/api/src/utils/mask.ts:36-42; packages/api/src/utils/__tests__/mask.unit.spec.ts:40-52; packages/api/src/api/store/lots/route.ts:66-72,117,138,204-235; packages/api/src/api/store/lots/[id]/route.ts:40-51; apps/storefront-koi/src/lib/data/lots.ts:35,38; apps/storefront-koi/src/lib/adapters/lot.ts:56-62; LotPage.tsx:278-291; bun run test:unit 17/17; storefront bun run check 187/187; render check /lelang open signed out + as budi, closed won, no-bid, cancelled — 5 routes 200, 0 issues; qa PASS)`
As a **customer**, I want other bidders shown masked so that identities stay private.
*(Plan: Bidding)*
- AC1: Public pages and `/store/*` routes show every bidder as the first 3 letters of their first name + `***` + the
  last 2 characters of their customer id, for example `Bud***x7` (D-051). No phone digits. The full name and the
  customer id never appear in any store response. The same bidder shows the same mask on every row of an auction.
- AC2: A lot's bid history shows masked bidder, amount and time, on open **and** closed lots (D-051). A closed lot
  still returns no winner id, name or `winner_*` field (D-046). A cancelled lot shows no bids (D-050).
- [x] T-044.1 [backend] The store response returns only the masked name, never raw identity
- [x] T-044.2 [storefront] `BidHistory` uses API data
- [x] T-044.3 [qa] No unmasked identity in any store response

**Acceptance (2026-11-17): accepted. qa PASS on AC1 and AC2.** Spot-checked: `maskBidder` first-name
`slice(0,3)` + `***` + lowercased `customerId.slice(-2)` (`src/utils/mask.ts:36-42`). `toStoreBids` one batched
`query.graph` on `customer` (fields `id`, `first_name` only), sort `created_at` DESC tie `id` DESC, three keys only
(`route.ts:204-235`). `bid_count` from `rows.length`, 0 when cancelled (`route.ts:117,138`).
Feed never re-emits `bids` (`STORE_LOT_FIELDS` `route.ts:66-72`). Detail forces `bids: []` on a cancelled lot
(`[id]/route.ts:49`). Storefront maps `bid_count`/`bids` and renders `bidder` verbatim (`lib/adapters/lot.ts:56-62`,
`LotPage.tsx:278-291`). Re-ran: `bun run test:unit` 17/17. `bun run test:integration:http -- store-lots` 14/14
(7 new cases at `:476,:523,:552,:577,:589,:612`, old 8 kept). Storefront `bun run check` 187/187 + ESLint clean.
`packages/api` and `apps/admin-koi` `tsc` clean.
**Recorded:** the feed carries `bid_count` with no `bids` key. The mask is derived at read time from the customer's
current `first_name` + id, nothing stored (`mask.ts:32-35` comment). mvp-Q40 stays **open, non-blocking**.
Recommendation (a) accept the derived mask.
**Citation slips (not AC failures):** qa cited unit cases at `:40-52` (they are `:40-52`, `// US-044` at `:39`) and the
mask at `route.ts:206-239` (helper is `:204-235`). Both ranges overlap and the substance matches.

**Readiness (2026-11-17): built and accepted (was `todo`).** mvp-Q33 answered (D-051): format `Bud***x7`.
Full masked history on open and closed lots, which supersedes D-046 in part (the top row of a closed lot shows the
winner's masked name. Nothing else about the winner is exposed). No decision newer than D-051 (D-052 to D-057) changes
this story. Prerequisites are met: US-042 T-042.1 (the `bid` table) and US-040 T-040.1 (`GET /store/lots(/:id)`) are
both committed (`d67d3c8`).
**US-040 unchanged:** `GET /store/lots` and `/store/lots/:id` today return no bids and no winner field
(`STORE_LOT_FIELDS`, `packages/api/src/api/store/lots/route.ts:56`). Bid history is this story's job. US-040's ACs,
tasks and qa brief stay as written.

#### Briefs

**Refreshed 2026-11-17 (step 1).** Ready, not blocked. US-040 and US-042 are committed (`d67d3c8`), so the `bid`
table and `GET /store/lots(/:id)` exist today. No decision newer than D-051 (D-052 to D-057) changes this story.
mvp-Q33 stays answered. Endpoint inventory: every route these screens read exists today. The only missing pieces are
two response fields, added by T-044.1, which is ordered first. T-044.1 is read-only (no workflow, no migration) and
leaves the bid workflow alone.
Cross-cutting items that apply: D-039/D-042/D-045 (masking, admins not exempt, no self-view on a public route),
D-055 (Indonesian copy), `codegen`, `tsc` in both Koi apps.

```text
Story: US-044 (task T-044.1)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: nothing (US-040 and US-042 are committed; D-051 answered).

## Acceptance criteria (verbatim)
- AC1: Public pages and `/store/*` routes show every bidder as the first 3 letters of their first name + `***` + the
  last 2 characters of their customer id, for example `Bud***x7` (D-051). No phone digits; the full name and the
  customer id never appear in any store response; the same bidder shows the same mask on every row of an auction.
- AC2: A lot's bid history shows masked bidder, amount and time, on open **and** closed lots (D-051). A closed lot
  still returns no winner id, name or `winner_*` field (D-046). A cancelled lot shows no bids (D-050).

## Decisions in force
- D-051: the mask is the first 3 letters of the first name + `***` + the last 2 characters of the customer id; no
  phone digits; full history on open and closed lots; supersedes D-046 in part.
- D-046 (rest): no winner id, name or any `winner_*` field on a public route, closed lot included.
- D-050: a cancelled lot shows no bids.
- D-039 / D-042 / D-045: no full PII of anyone else to anyone, admins included. D-045's self-view covers only the
  customer's own record (`/store/customers/me`) and the farmer's own `/vendor/sellers*`, so a bid row is masked for
  its own author too — no "Anda" branch in a store response.
- CLAUDE.md §9: reads go through `query.graph`; the customer is a soft reference, so read first names in one batched
  `query.graph` on `customer` (pattern: `src/api/vendor/sold-lots/route.ts:61-90`); no link, no service call.
- CLAUDE.md §8: whole-rupiah integers; no stored counters — `bid_count` is computed on every read.

## Endpoint inventory (all exist; only fields are new)
| Method | Path | Exists? | Change |
|---|---|---|---|
| GET | /store/lots | yes, `src/api/store/lots/route.ts` | + `bid_count` |
| GET | /store/lots/:id | yes, `src/api/store/lots/[id]/route.ts` | + `bid_count`, `bids` |
| POST | /store/bids | yes, `src/api/store/bids/route.ts` | unchanged |

## Response contract (pin this; T-044.2 consumes it)
GET /store/lots → 200
  { lots: [{ …current StoreLot fields…, bid_count: number }], count, limit, offset }   // no `bids` key
GET /store/lots/:id → 200
  { lot: { …current StoreLot fields…, bid_count: number,
           bids: [{ bidder: string, amount: number, created_at: string /* ISO */ }] } }
  - `bids` newest first (`created_at` DESC, tie `id` DESC); `amount` is whole rupiah, an integer.
  - each row has exactly those three keys: no bid id, no customer id, no name, phone or email.
  - no bids → `bids: []`, `bid_count: 0`. Cancelled lot → `bids: []`, `bid_count: 0` (D-050).
  - closed lot → full history, same shape; no `winner_*` key anywhere (D-046).

## Build
- `maskBidder(firstName: string | null | undefined, customerId: string)` in `src/utils/mask.ts`:
  - name part = the first 3 characters of the trimmed `first_name`; fewer than 3 → keep what there is, no padding
    (`Al` → `Al`); empty or missing → empty.
  - id part = the last 2 characters of `customerId`, lowercased. Never derived from PII.
  - result `${namePart}***${idPart}`: `Budi` + `cus_…S09X` → `Bud***9x`; blank name → `***9x`.
  - pure: no randomness, no per-request salt — the same inputs give the same mask on every row and every request.
  - derived at read time from the customer's current `first_name`; nothing is stored. Consequence: a customer who
    later edits their first name re-masks their own rows together at the next read (AC1's one-mask-per-bidder rule
    still holds within a response). Non-blocking; put to the owner with this brief (see the report).
- Add `bids.id`, `bids.customer_id`, `bids.amount`, `bids.created_at` to `STORE_LOT_FIELDS` (`route.ts:56`); strip
  them in the mapper so the feed sends no bid rows at all.
- `toStoreLot` (`route.ts:84`): set `bid_count` (row count; 0 when cancelled). Build `bids` **only** in the `[id]`
  handler: one batched `query.graph` (`entity: "customer"`, fields `id`, `first_name`, filters `id: ids`; no ids →
  no query) plus `maskBidder`. The customer row never leaves the server.
- Sort in JS: `created_at` DESC, tie `id` DESC. No cap and no pagination in the MVP; leave a comment naming the
  ceiling: add a limit plus `has_more` when a lot can carry hundreds of bids.
- Leave a comment at the bid mapper naming US-072 T-072.1: once `removed_at` exists, filter removed rows here.
- Cancelled: force `bids: []` and `bid_count: 0` in the mapper; the rows stay in the DB.
- Read-only: no new route, no workflow, no mutation, no migration. Run `bun run codegen`.

## Start from
- `src/api/store/lots/route.ts:56` (STORE_LOT_FIELDS), `:84-137` (toStoreLot), `:139-160` (toStoreLots batched
  read), `:162-184` (getPublicLots)
- `src/api/store/lots/[id]/route.ts` (the detail handler calling `getPublicLots`)
- `src/api/vendor/sold-lots/route.ts:61-90` (a batched `query.graph` on customer by id list)
- `src/utils/mask.ts`, `src/utils/__tests__/mask.unit.spec.ts` (helper and unit-spec style)

## Do not touch
- `apps/**`; `src/workflows/**`; `src/api/store/bids/**`; `src/modules/**`; migrations; the vendor routes

## Spec
- `src/utils/__tests__/mask.unit.spec.ts`: `Budi` + `cus_…9x` → `Bud***9x`; `Al` → `Al***9x`; null/blank → `***9x`;
  trimming; lowercased id part; two customers sharing a first name differ in the id part.
- `packages/api/integration-tests/http/store-lots.spec.ts` (extend the file; keep the 8 specs):
  - two customers (each with a `first_name`) bid on an open lot → the detail returns both bids, newest first,
    `bidder === maskBidder(first_name, id)`; one customer's two bids give the same string.
  - `JSON.stringify(body)` contains neither customer id, nor an email, phone, full first name or last name.
  - feed rows carry `bid_count` and no `bids` key; the detail's `bid_count` equals `bids.length`.
  - cancelled lot → `bids: []`, `bid_count: 0`, no bid data.
  - closed lot (status `won`) → full history, same masks; no `winner` substring (extend `:290`).
  - lot with no bids → `bids: []`, `bid_count: 0`.

## Cross-cutting checklist
- [ ] PII: no customer_id, email, phone or full name in either response (D-039, D-042, D-045)
- [ ] Rupiah integers, never floats; `bid_count` computed from rows, never stored (CLAUDE.md §8)
- [ ] Read-only: no workflow; no `validateSellerOpenStep` (no `/vendor/*` mutation)
- [ ] `bun run codegen` after the route types change
- [ ] no `req.seller_context` read → no seller-context type import
- [ ] D-055: no new user-facing message (the existing 404 is never shown verbatim)

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                        → clean
cd packages/api && bun run codegen                                → store lots response has bid_count/bids
cd packages/api && bun run test:unit                              → mask unit spec passes
cd packages/api && bun run test:integration:http -- store-lots    → old + new pass (run alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + the final GET /store/lots(/:id) contract. Don't commit.

## Open questions
none blocking. mvp-Q40 (non-blocking, owner; asked in the step-1 report): a customer renaming themselves re-masks
their past bids at the next read. Options: (a) accept — a derived mask, all rows move together (this brief);
(b) snapshot the mask on the `bid` row at placement (new column + migration, stable forever).
```

```text
Story: US-044 (task T-044.2)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=30 min
Starts after: T-044.1 delivered the contract above (`codegen` run).

## Acceptance criteria (verbatim)
- AC1: Public pages and `/store/*` routes show every bidder as the first 3 letters of their first name + `***` + the
  last 2 characters of their customer id, for example `Bud***x7` (D-051). No phone digits; the full name and the
  customer id never appear in any store response; the same bidder shows the same mask on every row of an auction.
- AC2: A lot's bid history shows masked bidder, amount and time, on open **and** closed lots (D-051). A closed lot
  still returns no winner id, name or `winner_*` field (D-046). A cancelled lot shows no bids (D-050).

## Decisions in force
- D-051: render the API's mask exactly; the client never masks, re-masks or prettifies it.
- D-046 (rest): a closed lot shows the history but no "Pemenang" label and no winner styling. BidHistory's existing
  "Tertinggi" badge on the top row stays (highest bid, not a winner label; the masked top row is allowed, D-051).
- D-050: a cancelled lot shows no history at all.
- D-045: no self-view exception on a public page — the bidder's own row is masked like every other row.
- D-055: copy is Indonesian; this screen shows no backend message.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/lots/:id | yes; `bid_count` + `bids` added by T-044.1 | `{ lot: { …, bid_count, bids: [{ bidder, amount, created_at }] } }` |
| GET | /store/lots | yes; `bid_count` added by T-044.1 | `lots[].bid_count`; no `bids` key |
| GET | /store/auctions/:id/join | yes | join state (unchanged) |
| GET | /store/wallet | yes | balance (unchanged) |
| GET | /vendor/sellers (member) | yes | farm (unchanged) |
| GET | /store/won-lots/:id | yes | winner's own row (unchanged) |
| POST | /store/bids | yes | unchanged; not read by this task |
No missing route: T-044.1, ordered first, only adds fields.

## Build
1. `lib/data/lots.ts`: `StoreLot` gains `bid_count: number` and `bids?: { bidder: string; amount: number;
   created_at: string }[]` (present only on the detail fetch). Both fetchers stay as they are.
2. `lib/adapters/lot.ts` `toAuctionProduct`: `bidCount: lot.bid_count`; `bids: lot.bids?.map((b) => ({ bidder:
   b.bidder, amount: b.amount, at: b.created_at }))` — `undefined` when the key is absent, so feed rows stay
   bids-less. Delete the "US-044 owns bid counts" placeholder (`lot.ts:56-58`). Extend `lib/adapters/lot.test.ts`
   (`created_at` → `at`, `bid_count` → `bidCount`, absent `bids` → `undefined`).
   Intended side effect: the feed card tally (`AuctionProductCard.tsx:79-84`) and the lot page tally
   (`LotPage.tsx:199-204`) start rendering once `bid_count` exists.
3. Lot page history, `components/sections/LotDetailsPage/components/LotPage.tsx`: inside the existing `!cancelled`
   branch, after the OB/KB grid (`:250-267`) and before the won band (`:272`), add a section with the Indonesian
   heading `Riwayat bid` (copy already used at `LiveRoom.tsx:215`) and
   `<BidHistory bids={auction.bids} variant="inline" />`. Render the section only when `auction.bids?.length` —
   never pass `[]` (BidHistory's empty line claims the house published nothing, a different fact). A cancelled lot
   never reaches this branch (D-050); a closed lot does, with the same list.
4. Render `bidder` verbatim. No masking, no "Anda", no name joining. Amount and time stay BidHistory's job
   (`formatPrice`, `formatAgo`).

## Start from
- `lib/adapters/lot.ts:56-58` (the placeholder), `lib/adapters/lot.test.ts`
- `components/sections/LotDetailsPage/components/LotPage.tsx:250-280` (the insertion point)
- `components/molecules/BidHistory/BidHistory.tsx` (props `bids`, `variant="inline"`)

## Do not touch
- `packages/api/**`; `components/sections/LivePage/**`; `const/live.ts`; the BidHistory component; the PlaceBid
  prefill (its approved heuristic stays)

## Cross-cutting checklist
- [ ] PII: only the server's mask is rendered; no customer id, name, phone or email on the screen
- [ ] Indonesian copy; rupiah via `formatPrice` (`id-ID`)
- [ ] No new route, component, helper or dependency
- [ ] `bun run tsc` in both Koi apps (T-044.1 changed `packages/api/src`)
- [ ] UI task: run the render check on the changed route

## Definition of done
cd apps/storefront-koi && bun run check            → pass (tsc + node:test + lint)
cd apps/admin-koi && bun run tsc                   → clean
render-check skill on /lelang/<lot with bids> (signed out) → heading "Riwayat bid", masks in the `Bud***x7` shape,
rupiah amounts, no "undefined"/NaN, no hydration error; then one closed lot with bids.
If the dev DB has no lot with bids (`seed-koi.ts:62` seeds no auctions), say "browser NOT verified" with the reason
and paste the `curl` of `/store/lots/:id` showing the JSON.
Report: standard header + screenshot path(s). Don't commit.

## Open questions
none
```

```text
Story: US-044 (task T-044.3)   Release: mvp
Agent: qa   Expected: <=30 min

Verify AC1–AC2. Decisions: D-051, D-046 (rest), D-050, D-039, D-042, D-045 (scope), D-055.
Code under test: `packages/api/src/utils/mask.ts` (`maskBidder`), `src/api/store/lots/route.ts`,
`src/api/store/lots/[id]/route.ts`; `apps/storefront-koi` `lib/data/lots.ts`, `lib/adapters/lot.ts`, `LotPage.tsx`.
Commands (alone, nothing else on Jest): `cd packages/api && bun run test:unit`;
`cd packages/api && bun run test:integration:http -- store-lots`; `cd apps/storefront-koi && bun run check`;
`cd apps/admin-koi && bun run tsc`.

AC1 — read every store response that can carry a bid: `GET /store/lots`, `GET /store/lots/:id`, `POST /store/bids`.
None may hold another customer's `customer_id`, email, phone, first or last name. Every `bidder` matches
`/^.{0,3}\*\*\*[0-9a-z]{2}$/` and equals `maskBidder(first_name, customer_id)`; one customer, one string, per lot.
AC2 — open lot: masked bidder + amount + time, newest first. Closed lot: the same list and masks, and no
`winner_customer_id`, `winner_*` field or "Pemenang" text. Cancelled lot: no bids, `bid_count` 0.
Allowed, not a bug: the masked top row of a closed lot (D-051) and BidHistory's "Tertinggi" badge (highest bid,
not a winner label).

Watch for: a mask built from the phone or a full name; one customer masked two ways inside one lot; a raw id or name
on the page; a closed lot's history differing in format from an open lot's; bids on a cancelled lot; `bid_count`
disagreeing with the rendered rows; the storefront re-masking or prettifying the string; `bids` leaking on the feed;
`bid_count` stored or overwritten anywhere.

Browser: render-check `/lelang` and `/lelang/<lot with bids>` signed out, plus one closed lot with bids, and one lot
with no bids (no heading; BidHistory's "belum diterbitkan" empty line not shown).
Report PASS/FAIL per AC with file:line and command output. Don't change app code.
```

### US-045 Prices update live - `done (evidence: apps/storefront-koi/src/hooks/use-lot-poll.ts:26-99 (recursive setTimeout 36-38, pause on hidden tab / [data-bid-form] 43-50, 404 stop 56-60, closed/cancelled stop 67-70, silent backoff 73-77, visibility refetch 82-86, cleanup 91-95); src/lib/helpers/poll.ts:6,26-29 (LOT_POLL_MS=2000, 30 s cap) + poll.test.ts; LotPage.tsx:81,106; PlaceBid.tsx:77,124; BidHistory.tsx:63-68; grep WebSocket/EventSource clean; storefront bun run check tsc + 187/187 + lint clean; admin-koi tsc clean; live outbid 2516 ms POST→render no reload; 20 signed-out reloads 0 hydration errors; qa PASS fix round 1)`
As a **bidder**, I want the price and countdown to update without reloading so
that I see outbids quickly. *(Plan: Key flows: live updates)*
- AC1: The lot page polls every few seconds. No websockets or SSE in the MVP.
- [x] T-045.1 [storefront] Polling on the lot page and live room *(live room part moves to T-046.2 - see Readiness)*
- [x] T-045.2 [qa] An outbid appears within one polling interval

**Accepted 2026-11-17 (qa PASS, fix round 1).** AC1 checked against code: `use-lot-poll.ts:26-99` polls with a
recursive `setTimeout` at `LOT_POLL_MS` (`poll.ts:6`, 2000 ms). No WebSocket/EventSource/`setInterval` in the hook,
helper or `LotDetailsPage/**` (grep clean, the only `setInterval` is BidHistory's 60 s "lalu" clock, `BidHistory.tsx:66`,
not a poller). Live: siti's outbid rendered on budi's page in 2516 ms with no reload.
Fix round 1: bug 1 (stale own-bid price) fixed at `PlaceBid.tsx:77` (`Math.max(confirmed?.currentPrice ?? currentPrice,
currentPrice)`), live 3.150.000 to outbid 3.250.000 to hint Rp 3.350.000 to 201. Typed value survived an outbid while
focused. Bug 2 (hydration diff on relative time) fixed at `BidHistory.tsx:63-68` (clock set after mount). 20 reloads,
0 hydration errors, no undefined/NaN.
Regression (qa): 0 polls while `[data-bid-form]` focused. Cancelled lot 0 polls in 8 s. Backoff 2031/4009/8008/16006 ms
with last price kept, no toast. BidHistory callers `LotDetailsSheet.tsx:147`, `LiveRoom.tsx:231`, `LotPage.tsx:289`
client-side. No new dependency.
**Not verified in the accepting round:**
- Hidden tab: simulated only (headless can't truly hide a tab): 0 requests in 7 s, refetch 6 ms after visible.
- Closed-lot stop: live in round 0 only (close job closed the lot mid-view, board to "Harga akhir / Terjual", 0 polls
  after). Code `use-lot-poll.ts:67-70` unchanged since. Not re-run in fix round 1.
- 30 s backoff cap: unit test only (`poll.test.ts`), not observed live.
- Countdown following a server extend: code-read only (`LotPage.tsx:106` `shownEnd = bidEndTime ?? live?.endsAt ??
  auction.endsAt`). No extend triggered in qa.
- Live-room polling: out of this story. Moved to US-046 T-046.2 (room is still demo data).
Interval: 2 s is a proposed default, not a decision. `mvp-Q41` stays open, non-blocking (change is one line, `poll.ts:6`).

**Readiness (2026-11-17): ready (`todo`), nothing blocks it. No backend task.**
- No WebSocket/SSE in MVP. The lot page polls (plan `plan.md:249`, owner decision in force). One read, one screen.
- Poll interval: **no decision or plan line records one.** This section uses **2 s** as the proposed default
  (flagged for the owner, see below). If the owner records a different value, change `LOT_POLL_MS` only.
- Every field polling needs exists today in `GET /store/lots/:id`:
  `current_price`, `bid_count`, `bids[]`, `end_time`, `sold`, `cancelled`, `auction.status`, `final_price`
  (`packages/api/src/api/store/lots/route.ts:17-64`, `[id]/route.ts:18-51`. US-040 + US-044 committed).
  `GET /store/lots` already exists too (not needed by this task). **No missing route or field to no backend task.**
- Live room is still demo data: `LiveRoomPage` reads `DEFAULT_AUCTION_LOTS` from `src/const/live.ts`
  (`components/sections/LivePage/components/LiveRoomPage.tsx:4,17-18`), so polling it now would poll nothing real.
  **T-045.1 is scoped to the lot page only. Live-room polling belongs to US-046 T-046.2** (which replaces the const).
- US-044 T-044.2 (real `BidHistory` on the lot page) already sits in the working tree (`LotPage.tsx:275-286`
  renders `auction.bids`. `lib/adapters/lot.ts:57-62` maps them). T-045.1 starts once that task is accepted and
  Must not touch `BidHistory/**` itself.
- Cross-cutting items in force for both briefs: D-055 (Indonesian copy, rupiah `id-ID`), no new dependency,
  `bun run tsc` in both Koi apps, render check with the playwright MCP.

```text
Story: US-045 (task T-045.1)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=30 min
Starts after: US-044 T-044.2 accepted (BidHistory on real data); no backend contract needed.

## Acceptance criteria (verbatim)
- AC1: The lot page polls every few seconds. No websockets or SSE in the MVP.

## Decisions in force
- No WebSocket, no SSE (plan `plan.md:249`; owner decision in force). Polling only.
- D-046 / D-050: a closed or cancelled lot stops polling; the closed view still shows final price / sold label, never a winner.
- D-051: bid history is the API's masked rows, unchanged by this task.
- D-055: no new user-visible message from polling (failures are silent, last good data stays); any copy added is Indonesian.
- CLAUDE.md: data only through `src/lib/data` server actions (never raw `fetch`, never `sdk` in a component); no new dependency.

Poll interval: 2 s. Define it once as `export const LOT_POLL_MS = 2000` in `src/lib/helpers/poll.ts` (so the test
imports it); do not scatter the number.

## Endpoint inventory (every row exists; nothing to build on the backend)
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/lots/:id | yes, `packages/api/src/api/store/lots/[id]/route.ts:18-51` | `{ lot: { current_price, bid_count, bids: [{bidder, amount, created_at}], end_time, sold, cancelled, final_price, auction: { status, … } } }` |
| GET | /store/lots | yes, `route.ts:241-256` | not read by this task |
| POST | /store/bids | yes, `src/api/store/bids/route.ts` | our own bid, unchanged; it already calls `router.refresh()` |
No "Exists? no" row. No `codegen` needed (no route change).

## Build (one surface: the lot page)
1. New `src/hooks/use-lot-poll.ts` (client hook), pattern from `src/hooks/use-countdown.ts:26-56`:
   - `useLotPoll(lotId, enabled)`; state starts `null`; on each tick call the existing server action `getLot(lotId)`
     (`src/lib/data/lots.ts:281-289`). Keep the last successful `StoreLot` in state.
   - `getLot` rethrows every non-404 failure (`lots.ts:285-288`) and returns `null` on 404, so the hook wraps the
     call in `try/catch`: any throw is the failure path below; a `null` means the lot left the public feed, so stop
     polling (`enabled`-style local flag) and keep the last good data.
   - Timer is a recursive `setTimeout`, never `setInterval`, so a failure can back off. First tick after
     `LOT_POLL_MS`, not immediately (the server already rendered fresh data).
   - One tick MUST skip the request when: `document.visibilityState !== "visible"`; `document.activeElement` is inside
     `[data-bid-form]` (the bid input is being used, so do not clobber it); or `enabled` is false.
   - On failure: keep the last good `StoreLot` (no error UI, no toast, no console noise) and back off
       2 → 4 → 8 → 16 → 30 s (cap), reset to `LOT_POLL_MS` on success. This is the "no polling storm" rule.
   - Listen to `visibilitychange` and refetch immediately when the tab becomes visible.
   - Clean up the timeout and the listener on unmount. No websockets, no SSE, no new dependency.
   - Extract the delay math as a pure `pollDelayMs(attempt)` in `src/lib/helpers/poll.ts` with a colocated
     `poll.test.ts` (`node:test`; helper imports use the `.ts` extension). Keep the hook thin.
2. `src/components/sections/LotDetailsPage/components/LotPage.tsx` (no `'use client'` of its own; it is inside the
   client boundary via `LotDossier.tsx:1` and already uses `useCountdown`, so hooks are allowed there):
   - `const polled = useLotPoll(lot.id, !cancelled && !closed)`; map it with the existing `toAuctionProduct`
     (`src/lib/adapters/lot.ts`, no change) and prefer its `currentBid`, `bidCount`, `bids`, `endsAt`, `status`,
     `sold` over the server props. `AuctionProduct` has no `cancelled`/`finalPrice` field: derive
     `cancelled` from `status === "cancelled"` and `closed` from `sold !== undefined`, as `LotPage.tsx:95-98` does.
     Everything static (listing, info, media) keeps the server props.
   - `shownEnd` stays `bidEndTime ?? endsAt`: the PlaceBid `onEndTime` value still wins; a polled `end_time` after
     an extend now also moves the countdown within one interval (reuse `useCountdown`, no new timer).
   - Render `<PlaceBid>` only when `bid && !closed && !cancelled`; when a poll flips the lot to sold, the control
     disappears and polling stops (`enabled` false).
   - Do NOT poll with `router.refresh()`: it re-renders server components and remounts the bid field mid-typing.
     Keep PlaceBid on its server-provided `bid` prop; only its `currentPrice` may advance from the polled value while
     the form is not focused (the hook already pauses while it is). The pause is required, not cosmetic: PlaceBid
     keys its `FormField` on `minimum` (`PlaceBid.tsx:136`), so a new price remounts the input and would wipe what
     the customer typed.
3. `PlaceBid.tsx`: add only `data-bid-form` to the existing `<form>` (`:115`) as the pause marker. Do not change its
   submit, toast or `router.refresh()` logic.
4. Live room: **do not touch** `LivePage/**` or `const/live.ts`; US-046 T-046.2 owns real data and its polling.

## Start from
- `src/hooks/use-countdown.ts:26-56` (effect + cleanup pattern)
- `src/lib/data/lots.ts:281-289` (`getLot`)
- `src/components/sections/LotDetailsPage/components/LotPage.tsx:91-98,239-248,322-326` (clock state, closed flag, bid slot)
- `src/lib/adapters/lot.ts` (`toAuctionProduct`, unchanged)
- `src/lib/helpers/*.test.ts` (node:test layout)

## Do not touch
- `packages/api/**`, `apps/admin-koi/**`, `LivePage/**`, `const/live.ts` (US-046), `BidHistory/**` (US-044),
  `PlaceBid` submit/toast logic, any helper or adapter outside `poll.ts`.

## Definition of done
cd apps/storefront-koi && bun run check                    -> pass (tsc + node:test incl. poll.test.ts + lint)
cd apps/admin-koi && bun run tsc                           -> clean
render-check skill with the playwright MCP on `/lelang/<lot with bids>` signed out:
  price, bid count and "Riwayat bid" render; no console error, no hydration warning, no "undefined"/NaN;
  screenshot path recorded.
Update proof: with the page open and a second seeded customer placing a bid (UI or `POST /store/bids`), the price and
  history change within one interval (~2 s, allow 4 s) with no page reload and without moving focus.
Paused proof: focus the amount field and type digits; an outbid from the other account must leave the typed value
  and focus intact (poll skipped while the form has focus).
Report: standard header + render check result + screenshot path. Don't commit.

## Open questions
none blocking. The 2 s interval is a proposed default, not a recorded decision; use it and report it.
```

```text
Story: US-045 (task T-045.2)   Release: mvp
Agent: qa   Expected: <=30 min
Verify AC1. Decisions: D-046, D-050, D-051, D-055; no WebSocket/SSE.
Code under test: `apps/storefront-koi/src/hooks/use-lot-poll.ts`, `src/lib/helpers/poll.ts` (+ `.test.ts`),
`components/sections/LotDetailsPage/components/{LotPage,PlaceBid}.tsx`, `src/lib/data/lots.ts`.
Commands (alone, nothing else on Jest): `cd apps/storefront-koi && bun run check`;
`cd apps/admin-koi && bun run tsc`. No backend spec: no file under `packages/api` changed.

Prove, with evidence:
1. Interval and update: open `/lelang/<open live lot the signed-in customer joined>` as a second seeded customer
   (`*@koi.dev` / `supersecret`; join via the page first if needed). Bid from the second account (UI or
   `POST /store/bids` with that account's cookie). The first page's price, bid count and history change within one
   interval: measure POST -> render, PASS at <= 2 s + one tick (allow 4 s); no reload.
2. Hidden tab: open a second tab and bring it to front so the lot tab is hidden. Observe via the playwright MCP
   network log that no `/store/lots/:id` request starts while hidden; returning to the tab fetches at once.
3. Closed lot: a lot whose `end_time` passes while the page is open (the close job runs every minute) must stop
   polling; the board switches to the final price / "Terjual" / "Tidak terjual" and the bid control disappears.
   If no lot can be made to close within the window, report this bullet "code-read only" with file:line and say why.
4. Mid-typing: focus the amount input, type digits, then outbid from the other account. Assert the typed value,
   selection and focus are unchanged, and no layout jump (same element positions).
5. No console errors, no hydration mismatch and no "undefined"/"NaN"/"[object Object]" in the page on the lot route.
6. Failures: stop the backend or block the request briefly; the page keeps its last price, shows no error toast,
   logs no unhandled rejection, and request spacing backs off (2 → 4 → 8 s observed) instead of one request per 2 s.

Watch for: `router.refresh()` used as the poller (remounts the field); `setInterval` with no cleanup, or a timer still
running after navigating away or after close/cancel; requests continuing while the tab is hidden; a new dependency
for polling; the history re-sorted or re-masked client-side; a polled price overriding the bidder's own just-placed
bid toast/confirmation; the countdown not following a server extend.

Report PASS/FAIL per AC with file:line and command output; bugs with repro and expected/actual.
Screenshots and page snapshots land in `.playwright-mcp/`. Don't change app code.
```

**Owner question raised by this section (in the questions table, open, non-blocking):** `mvp-Q41` - is 2 s the
polling interval for the MVP lot page, or another value (e.g. 3 s/5 s)? It blocks nothing. T-045.1 uses 2 s as a
named constant, so a change is one line. Recommend 2 s.

### US-046 Live bidding room - `done (evidence: apps/storefront-koi/src/const/live.ts:72-75 (pickFeatured: `!cancelled && sold === null && status live|scheduled`, 7 unit cases in const/live.test.ts); packages/api/src/workflows/set-auction-live-link.ts:23-56; packages/api/src/api/{vendor,admin}/auctions/[id]/live-link/route.ts; validators.ts:59-70 (https, YouTube/Instagram allow-list, `youtube.com.evil.dev` refused). LiveRoom.tsx:126-136 outbound anchor, 142 CTA, 0 iframe/video/embed. BidTerminal.tsx:203 read-only board. /live staged one real lot (4 photos, 4 masked rows), poll 3.050.000 to 3.150.000 and 20 to 21 in 2263 ms, no reload. Closed-auction and cancelled lots not staged (3 runs each). QA PASS fix round 1)
**Superseded by D-064 (2026-11-24):** the separate live room is removed. The lot
page is the only bidding surface (US-099) and US-106 removes the room and
redirects `/lelang/<lot>/live`. D-061's live link moves to the lot page. This
story's `done` status is historical and stays unless the owner says otherwise.
As a **bidder**, I want a live screen with one lot at a time so that the auction
feels like a live event. *(Plan: Live room)*
- AC1: Shows one lot at a time: photo, current price, countdown, bid feed.
- AC2: The farmer can add a YouTube or Instagram live link, which is shown on the page. No video system is built. The link is a plain nullable `auction.live_stream_url` column, written by the farmer through `POST /vendor/auctions/:id/live-link` in any status except `closed`/`cancelled`, writable from admin-koi too, and rendered as an outbound link only (no iframe, no embedded player, D-061).
- [x] T-046.1 [backend] `auction.live_stream_url` plain nullable column + migration, `POST /vendor/auctions/:id/live-link`, `POST /admin/auctions/:id/live-link`, URL validation, public and vendor exposure, `codegen`
- [x] T-046.2 [storefront] `live` page on real data, replacing `const/live.ts`, the link rendered as an outbound link (ordered after T-046.1)
- [x] T-046.3 [storefront] Farmer area: set and clear the live link (ordered after T-046.1)
- [x] T-046.5 [admin] admin-koi live-link write on the `/lelang` queue row (ordered after T-046.1)
- [x] T-046.4 [qa] Both ACs in a browser, including a real polling update and the link rendering, plus the admin write

**Accepted 2026-11-18 (qa PASS, fix round 1).** Two rules as built, both
checked in code:
- **The room stages only an auction that is `scheduled` or `live`.** A lot whose
  auction is `closed`, or a lot that is `cancelled` or already `sold`, is never
  staged (`pickFeatured`, `const/live.ts:72-75`). This was the fix: before it,
  a closed-auction lot could be shown as the featured lot.
- **The live link is an outbound link, never an embed.** When
  `auction.live_stream_url` is set the room draws one `<a target="_blank"
  rel="noopener noreferrer">` (`LiveRoom.tsx:126-136`). There is no iframe,
  player or preview fetch anywhere on the route (D-061). Clearing the value in
  the farmer form sends `null` and removes the link and all "siaran" text.
- **Open bug (not an AC, follow-up):** an English `Invalid request: ` prefix
  leaked into the farmer's live-link toast. Fixed in a separate small task.
  Does not affect this acceptance.

**Readiness (2026-11-17, updated after D-061): ready (`todo`).** `mvp-Q43` is
answered by D-061: a plain nullable `auction.live_stream_url` column (not a
custom field), farmer write through `POST /vendor/auctions/:id/live-link` in any
status except `closed`/`cancelled`, the same write in admin-koi (T-046.5),
rendered as an outbound link with no embed and no host check beyond the
YouTube/Instagram allow-list. `mvp-Q42` (explicit lot selection, option a) is a
built choice and stays non-blocking.
- Plan rule being built: `plan.md:250`. "No video system is built" + MVP out of scope "live video" (`plan.md:14`)
  mean the link is an **outbound link**, never an `<iframe>` embed (D-061).
- **Storage.** A nullable `live_stream_url` column on our own `auction` model (auction module), not a Mercur custom field:
  `customFields` in `medusa-config.ts:76-82` is configured for Mercur entities (`Seller`), and `auction` is a Medusa
  module model owned by us with its own migrations (`src/modules/auction/migrations/`). A column is one generated
  migration and is read by `query.graph` with no extra wiring. A custom field on our module is unverified in the docs.
- **Who writes it.** The farmer, through `POST /vendor/auctions/:id/live-link` (member token + `x-seller-id`, D-003).
  The admin writes the same field through `POST /admin/auctions/:id/live-link` (admin token, D-002/D-061). Both reuse
  one workflow. Identity from `req.seller_context` / `req.auth_context`, never the body. admin-koi's only auction list
  today is the `/lelang` approval queue (US-032, `pending_approval` rows), so T-046.5 puts the control there. A wider
  admin auction list is a new screen no rule asks for.
- **When it may be written.** Any status except `closed` and `cancelled` (409 with an Indonesian message, D-061). The
  current draft-only `POST /vendor/auctions/:id` (`workflows/update-draft-auction.ts:32-87`) can't serve this: a live
  link is only useful once the auction is `scheduled` or `live`.
- **One lot at a time (AC1).** Today's `pickFeatured` (`const/live.ts:88-90`) already means explicit selection: `?lot=`
  wins, else the first lot of a `live` auction, else the first open one. T-046.2 keeps that and adds no auto-rotation
  or next-lot control. Rotation would be an addition the AC doesn't ask for. mvp-Q42 option (a) is what ships.
- **Bidding is not in this story.** AC1 lists photo, price, countdown, bid feed. Placing bids is US-042's job on the lot
  page. The room therefore renders the board read-only and links to the lot page. The room's current fake bid state
  (`LiveRoom.tsx:96-141`, `onBid` writing local price/count) is demo-only and must go: it would show bids that never
  happened.
- **Polling is US-045's, not a second poller.** The room consumes `useLotPoll(lotId, enabled)` (`src/hooks/use-lot-poll.ts:26`),
  which already returns the detail `StoreLot` (with `bids[]`, from `getLot`, `src/lib/data/lots.ts:281-289`). No new hook,
  no second interval: `LOT_POLL_MS` (`src/lib/helpers/poll.ts:6`) stays the single cadence. US-045's `[data-bid-form]`
  pause is inert in the room because the room has no bid form.
- **Every response field AC1 needs already exists** except the link: `current_price`, `bid_count`, `bids[]`, `end_time`,
  `sold`, `cancelled`, `auction.status`, `photos` (`src/api/store/lots/route.ts:17-47,66-72,98-152`. `[id]/route.ts:18-51`).
  T-046.1 adds `auction.live_stream_url`. It is the only missing route/field, so it is ordered first.
- **Demo data to delete.** `DEFAULT_AUCTION_LOTS` (`const/live.ts:111`), `bidsFor` (`:353`), `pickFeatured`'s demo docs
  (`:88`), `DEFAULT_BROADCAST_TICKER` (`:49`), `DEFAULT_LIVE_STATS` (`:54`, the "Rp 1,42 M / 18ms" claims are fabricated),
  `DEFAULT_BUY_NOW` (`:60`, buy-now is out of MVP scope). Keep `DEFAULT_LIVE_MEDIA` (`:32`) and `LIVE_TINT` (`:66`):
  `ProductPage.tsx:10,73` and `LiveBand.tsx:4,44` still import them, and neither is demo *auction* data.
- **Cross-cutting items in force:** D-051 (masked bidder rows, rendered verbatim), D-046 / D-050 (public statuses, a
  cancelled or closed lot draws no price/bids and stops polling), D-055 (Indonesian copy, rupiah `id-ID`), D-003 (member
  token + `x-seller-id`), `validateSellerOpenStep` on the custom `/vendor/*` mutation, `codegen` after the route change,
  `bun run tsc` in both Koi apps, render check with the playwright MCP.

#### Briefs

```text
Story: US-046 (task T-046.1)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria (verbatim)
- AC2: The farmer can add a YouTube or Instagram live link, which is shown on the page. No video system is built.
  (This task: the storage, the farmer's write path, the admin write, the validation, and the field on the public, vendor and admin responses.)
  D-061 also adds the admin-koi write, `POST /admin/auctions/:id/live-link` (T-046.5 consumes it).

## Decisions in force
D-061: a plain nullable `auction.live_stream_url` column (not a Mercur custom field); writable in any status except
`closed`/`cancelled`; farmer writes through `/vendor/*`, admin through `/admin/*`; rendered as an outbound link only,
no embed, no host check beyond the YouTube/Instagram allow-list.
D-003: the farmer's route is `/vendor/*`, member token + `x-seller-id`; identity from `req.seller_context`, never the body.
D-002: the admin route is `/admin/*` for admin-koi; nothing changes in `apps/admin`.
D-055: every refusal shown to a user is Indonesian, from the backend, rupiah `id-ID`; apps key on `code`/status.
CLAUDE.md §8/§9: one mutation per step with compensation; a module is thin CRUD; routes only GET/POST/DELETE; no `any`.
Plan out of scope "live video": store a URL only. No download, proxy, embed code or host check beyond the link itself.

## Build
1. Column. `src/modules/auction/models/auction.ts`: add `live_stream_url: model.text().nullable()` to the `auction` model
   (after `rejection_reason`, :48). Generate the migration:
   `bun x medusa db:generate auction` with DATABASE_URL inline (CLAUDE.md, packages/api guide: `bunx` does not exist in
   the container, and the bare env URL lacks `sslmode`, so the CLI hangs). Then `bun x medusa db:migrate` the same way.
   No hand-written migration. No backfill: existing rows stay null.
2. Validation helper. `src/utils/live-stream.ts` exporting
   `isLiveStreamUrl(value: string): boolean` and a co-located `src/utils/__tests__/live-stream.unit.spec.ts`.
   Rule: parse with `new URL`; protocol `https:`; hostname lowercased and stripped of a leading `www.`/`m.` must be
   `youtube.com`, `youtu.be` or `instagram.com`; pathname must be more than `/`. Everything else false (no `http:`,
   no other hosts, no `youtube.com.evil.dev`, no `javascript:`).
3. Body validator. `src/api/vendor/auctions/validators.ts` (shared by both routes; the admin route imports it): add
   `SetAuctionLiveLink = z.object({ live_stream_url: z.string().trim().max(2048).nullable() }).strict()`
   and `.refine(v => v.live_stream_url === null || isLiveStreamUrl(v.live_stream_url), { message: "Tautan siaran harus dari YouTube atau Instagram (https)." })`.
   `null` clears the link. Register it in `src/api/middlewares.ts` next to the other `/vendor/auctions/:id` entries
   (:445-449), method POST, matcher `/vendor/auctions/:id/live-link`, and again for `/admin/auctions/:id/live-link`.
4. Workflow. `src/workflows/set-auction-live-link.ts`, one workflow both routes call:
   `acquireLockStep({ key: "auction:<id>", timeout: 10, ttl: 30 })`
   (same key as submit/update, via `transform` at `update-draft-auction.ts:37-39`) → new read-only guard step
   `getAuctionForLiveLinkStep` in `src/workflows/steps/auction.ts` (fields id, seller_id, status via query.graph;
   404 for missing or another seller's auction, like `getDraftAuctionStep` :246-292; 409 code `auction_not_editable`,
   Indonesian message, when status is `closed` or `cancelled`) → `setAuctionFieldsStep({ id, update: { live_stream_url } })`
   (reuse :378-405; its compensation restores the previous value) → `releaseLockStep`.
   Add `"live_stream_url"` to the `AuctionFields` pick union (:361-373). No `if`/loop in the composition function.
   `validateSellerOpenStep` goes in the **vendor route's** composition before the lock (a suspended farm gets 403 there,
   D-054/task-brief checklist); the admin route does not run it, so an admin can still fix a suspended farm's link.
5. Routes, both thin, same workflow:
   - `src/api/vendor/auctions/[id]/live-link/route.ts`: `POST` → 200 `{ auction: VendorAuction }`
     (`toVendorAuction(result)`), body type `SetAuctionLiveLinkType`. Import `../../../../../types/seller-context`.
     Composition: `validateSellerOpenStep({ seller_id: req.seller_context.seller_id })` → the shared workflow.
   - `src/api/admin/auctions/[id]/live-link/route.ts` (D-061, for admin-koi T-046.5): `POST` → 200 `{ auction: AdminAuction }`
     (reuse `toAdminAuctions`), same body type. Medusa's `/admin/*` auth is the guard; the `seller_id` for the workflow
     comes from the auction row read, never the body.
   - No GET on either (the field rides on the existing detail and list responses).
6. Exposure. Vendor: add `"live_stream_url"` to `AUCTION_FIELDS` (`src/api/vendor/auctions/route.ts:56-72`) and
   `live_stream_url: string | null` to `VendorAuction` (:29-46) and `toVendorAuction` (:127-147).
   Public: add `"auction.live_stream_url"` to `STORE_LOT_FIELDS` (`src/api/store/lots/route.ts:66-72`), add
   `live_stream_url: string | null` to `StoreLot.auction` (:35-47) and to the mapper (:139-151). It appears on both the
   feed and `GET /store/lots/:id`; a draft/pending/cancelled auction's lot still 404s, so its link can't leak.
   Admin: `AdminAuction` already spreads `AUCTION_FIELDS`, so the admin list and detail carry the field with no new list.
7. Run `bun run codegen` (new routes: `vendor.auctions.$id.liveLink`, `admin.auctions.$id.liveLink`).

## Start from
- src/workflows/update-draft-auction.ts:32-87 (validateSellerOpenStep + lock + guard + mutation + release)
- src/workflows/steps/auction.ts:246-292 (guard shape), :361-405 (AuctionFields + setAuctionFieldsStep)
- src/api/vendor/auctions/[id]/submit/route.ts:18-40 (POST with no body handling + envelope)
- src/api/vendor/auctions/[id]/route.ts:60-74 (detail envelope), ../route.ts:56-72,127-147 (fields + mapper)
- src/api/admin/auctions/route.ts:18-35 (AdminAuction type + ADMIN_AUCTION_FIELDS; the admin detail reuse)
- src/api/store/lots/route.ts:66-72,98-152 (public fields + mapper)
- src/utils/mask.ts:1-15 + src/utils/__tests__/mask.unit.spec.ts (unit helper layout)
- integration-tests/http/farmer-auctions.spec.ts:57-110 (seller + member + `x-seller-id` seeding)
- integration-tests/http/admin-auction-approval.spec.ts (admin token seeding)
- integration-tests/http/store-lots.spec.ts:1-60 (publishable key in a spec)

## Do not touch
- apps/** (no frontend in this task)
- the existing auction columns, the existing migrations, `src/workflows/{create-auction,submit-auction,update-draft-auction,place-bid}.ts`
  (import only), `src/api/store/lots/[id]/route.ts` (it inherits the field through the shared mapper)
- docs/

## Spec
packages/api/integration-tests/http/auction-live-link.spec.ts:
- scheduled auction → 200, one row saved, `auction.live_stream_url` in the response; live auction → allowed
- `{ live_stream_url: null }` clears a previously set link (200, null stored)
- refused 400 with nothing saved: `http://youtube.com/x`, `https://youtube.com.evil.dev/x`, `https://tiktok.com/x`,
  `https://instagram.com/` , `"  "`
- another seller's auction → 404; closed → 409 `auction_not_editable`; cancelled → 409; value unchanged in the DB
- seller pending_approval / suspended → 403 (validateSellerOpenStep)
- `GET /vendor/auctions/:id` and `GET /vendor/auctions` carry the field
- `GET /store/lots` and `GET /store/lots/:id` carry `auction.live_stream_url` for a public auction; a draft auction's
  lot with a link is still 404; the response contains no other new key
- identity only from the token: a body carrying `seller_id` is refused by `.strict()`
- admin (D-061): `POST /admin/auctions/:id/live-link` on a `scheduled` auction, even one whose farm is suspended → 200,
  value saved, carried by `GET /admin/auctions`; closed → 409; bad host → 400; `null` clears; a customer/member token
  → 401/403

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                        → clean
cd packages/api && bun run codegen                                → routes.d.ts has vendor.auctions.$id.liveLink and admin.auctions.$id.liveLink
cd packages/api && bun run test:integration:http -- auction-live-link → pass (alone)
cd packages/api && bun run test:unit -- live-stream.unit             → pass
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (both routes: method, path, body, response, errors) + the migration file name.

## Open questions
none blocking. D-061 fixes the storage (column), the window (any status but `closed`/`cancelled`) and the render
(outbound link); say so if the admin route cannot share the workflow.
```

```text
Story: US-046 (task T-046.2)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=45 min
Starts after: T-046.1 has delivered its contract and codegen.
Uses: US-045's `useLotPoll` (`src/hooks/use-lot-poll.ts:26`). Do not write a second poller.

## Acceptance criteria (verbatim)
- AC1: Shows one lot at a time: photo, current price, countdown, bid feed.
- AC2: The farmer can add a YouTube or Instagram live link, which is shown on the page. No video system is built.
  (UI: the link is shown as an outbound link when set; nothing when unset. No embed, no player.)

## Decisions in force
D-046 / D-050: the room only stages lots of `scheduled`/`live` auctions; a cancelled lot is never staged; a closed
  lot keeps its last price but stops polling.
D-051: bid rows are the API's masked `bidder` strings, rendered verbatim; never re-mask, never sort client-side.
D-055: Indonesian copy, rupiah `id-ID` via `formatPrice`.
D-005: `@koi/ui` only; data only through `src/lib/data`; typed client only, never raw `fetch`.
US-045: `LOT_POLL_MS` is the only interval. No websocket, no SSE, no new dependency.

## Pinned response shape (from T-046.1; consumed exactly as written)
StoreLot = { id, title, description, photos: string[], ob, kb, current_price: number|null, end_time: ISO,
             final_price: number|null, sold: boolean|null, cancelled: boolean, bid_count: number,
             auction: { id, status: "scheduled"|"live"|"closed", start_at, end_at, join_fee, delivery_method,
                        category: {id,name}|null, seller: {id,name,handle}|null,
                        live_stream_url: string | null } }
GET /store/lots?limit&offset&status  → { lots: StoreLot[], count, limit, offset }   (no `bids` on feed rows)
GET /store/lots/:id                  → { lot: StoreLot & { bids: { bidder, amount, created_at }[] } }

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/lots?limit=100 | yes, `packages/api/src/api/store/lots/route.ts:239-254` | no status → scheduled + live, `end_time` ASC; carries `bid_count`, `photos`, `auction.live_stream_url` |
| GET | /store/lots/:id | yes, `src/api/store/lots/[id]/route.ts:18-57` | detail adds masked `bids[]`; 404 when the lot or its auction isn't public |
| GET | /store/lots?limit=100 (the link field) | **partly** — `auction.live_stream_url` does not exist until T-046.1 | added by T-046.1, ordered first |
No other route is read. No client auth: the room is public.

## Build
1. `app/(main)/live/page.tsx`: this is a server page (Next 15) — accept `searchParams: Promise<{ lot?: string }>`,
   await it, pass `featuredId` to `<LivePage featuredId={...} />`. Keep the existing `<Suspense>`; `metadata` unchanged.
2. `components/sections/LivePage/LivePage.tsx` (server): load `listLots({ limit: 100 })` (`src/lib/data/lots.ts:69-79`).
   Load `getLot(featuredId)` instead when `featuredId` is given and is not in the list (one extra read; `null` on 404).
   Pass `lots` (StoreLot[]) and `featuredId` into `LiveRoomPage`. No demo constants.
3. `components/sections/LivePage/components/LiveRoomPage.tsx` (client): now owns the staged lot.
   - `stagedId` = `featuredId` when it maps to a non-cancelled lot, else the first lot whose `auction.status === "live"`,
     else the first non-cancelled lot whose auction is `scheduled`, else none (keep `pickFeatured`'s reading; update its
     signature to the real lot type and delete the demo docs).
   - `const polled = useLotPoll(stagedId, enabled)` with `enabled = !!stagedId && !staged.cancelled && staged.sold === null`.
     Never call it with `""`.
   - Prefer the polled lot's `current_price`, `bid_count`, `bids`, `end_time`, `sold`, `cancelled`, `auction.status`
     over the server props, then map through `toAuctionProduct` (`src/lib/adapters/lot.ts:14-58`). Static fields
     (photos, title, listing, seller) keep the server props.
   - Delete the local `staged`/`place()` fake-bid state (`LiveRoom.tsx:96-141`) and the `bidsFor` fallback.
4. `components/sections/LivePage/components/LiveRoom.tsx`: replace defaults with required real props.
   - Drop `lots = DEFAULT_AUCTION_LOTS`, `media = DEFAULT_LIVE_MEDIA` (for the room; derive media from `lot.photos`),
     `buyNow`, `ticker`, `stats` defaults. Keep `TRAIL_ROWS`.
   - `BroadcastBar`: pass `liveCount` = number of `live` auctions in the list; pass no `stats` and no fabricated ticker
     (the old "Escrow terkunci Rp 1,42 M / Latency 18ms" claims are gone). An optional short factual message is fine.
   - Pass no `buyNow` (buy-now is out of MVP scope).
   - Live link (D-061): when the staged lot's `auction.live_stream_url` is set, render one outbound link near the board —
     `<a href={url} target="_blank" rel="noopener noreferrer">Tonton siaran langsung petani →</a>` (Indonesian; no iframe,
     no player, no preview fetch). Nothing when unset.
   - Board: `BidTerminal` with the polled lot, no `onBid`, no `myBid`, and a new `readOnly` prop (see below) so the raise
     chips / bid button / buy-now / "Saldo cukup" line are not drawn. Under the board render a CTA
     `Button`/`Link` to `lotHref(lot.id)`: "Pasang bid di halaman lot". The room does not place bids (US-042 owns that).
   - `BidHistory variant="inline"` gets `lot.auction.bids?.slice(0, TRAIL_ROWS)`; keep the "Lihat detail & semua" sheet.
   - Empty state (`staged` undefined): keep the block, replace the copy at `LiveRoom.tsx:258-279` (it promises
     "setiap Selasa dan Jumat pukul 20.00 WIB", a schedule the plan doesn't have) with an honest one, e.g.
     "Belum ada lelang yang sedang berlangsung." + "Lot yang sedang dibuka akan tampil di sini saat lelang dimulai."
     + the button to `/lelang`.
   - Keep `LotLayout`, `LotLiveStage`, `SpecSheet`, `LotTrustList`, `PageShell`; keep `RoomHref`/breadcrumb behaviour.
5. `components/organisms/BidTerminal/BidTerminal.tsx`: add `readOnly?: boolean` (default `false`). When true, render the
   identity, the band with the price and clock, and the `myBid` line; hide the raise row, the bid button, the
   "Saldo cukup" line and the buy-now row. No other behaviour changes; `SpotlightStage` and any other caller keep the
   default.
6. `const/live.ts`: delete `DEFAULT_AUCTION_LOTS`, `bidsFor`, `DEFAULT_BROADCAST_TICKER`, `DEFAULT_LIVE_STATS`,
   `DEFAULT_BUY_NOW`. Keep `DEFAULT_LIVE_MEDIA` (ProductPage imports it), `LIVE_TINT` (LiveBand imports it), `mediaFor`
   (used for the room's media) and `TRAIL_ROWS`. Update the file header comment (demo-room note is obsolete).

## Start from
- components/sections/LivePage/components/{LiveRoomPage,LiveRoom}.tsx (the room, its props, the empty state)
- components/sections/LotDetailsPage/components/LotPage.tsx:78-90,337-345 (prefer-polled-fields pattern from US-045)
- src/hooks/use-lot-poll.ts:26-96 (call it, don't change it)
- src/lib/adapters/lot.ts:14-58 (StoreLot → AuctionProduct)
- src/lib/data/lots.ts:69-79 (listLots), :281-289 (getLot)
- components/organisms/BidTerminal/BidTerminal.tsx:21-140,190-284 (props + control block)
- components/cells/BroadcastBar/BroadcastBar.tsx:16-60 (message/liveCount/stats props)

## Do not touch
- packages/api/**, apps/admin-koi/**, `src/hooks/**`, `src/lib/helpers/poll.ts` (US-045)
- `src/components/sections/LotDetailsPage/**`, `src/lib/adapters/lot.ts` (read only), `src/components/organisms/SpotlightStage/**`
- `const/live.ts`'s `DEFAULT_LIVE_MEDIA` / `LIVE_TINT` (other screens import them)
- the cart, the catalog, `akun/kebun/**` (T-046.3 owns the farmer form)

## Definition of done
cd apps/storefront-koi && bun run check                        → pass (tsc + node:test + lint)
cd apps/admin-koi && bun run tsc                               → clean (T-046.1 changed `packages/api/src`)
grep -rn "DEFAULT_AUCTION_LOTS\|bidsFor\|DEFAULT_LIVE_STATS\|DEFAULT_BUY_NOW\|DEFAULT_BROADCAST_TICKER" apps/storefront-koi/src
  → no hits
render-check skill (playwright MCP) on http://127.0.0.1:3001/live with a seeded live auction: photo, live price,
  countdown and masked bid rows; no console/hydration error, no "undefined"/"NaN"/"[object Object]";
  screenshot path recorded
Poll proof: with /live open, a second seeded customer places a bid on the staged lot (`POST /store/bids` or the lot page);
  price and the bid row change within one interval (~2 s, allow 4 s), no reload.
Link proof: set a link on the staged auction (T-046.1 route or the T-046.3 form), reload /live → the link renders with
  `href` equal to the stored URL, `target="_blank"`, and no iframe in the DOM.
Empty proof: with no scheduled/live auction, /live shows the honest empty state.
Report: standard header + render check result + screenshot paths. Don't commit.

## Open questions
none blocking. mvp-Q42 (auto-rotation) is not built: the room stages one lot, `?lot=` selects it, and that meets AC1.
If the owner asks for rotation, it is a follow-up inside `LiveRoomPage`.
```

```text
Story: US-046 (task T-046.3)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=30 min
Starts after: T-046.1 has delivered its contract and codegen.

## Acceptance criteria (verbatim)
- AC2: The farmer can add a YouTube or Instagram live link, which is shown on the page. No video system is built.
  (UI: the farmer sets or clears it; a rejected link shows the backend's Indonesian message; the saved value is shown.)

## Decisions in force
D-003: every `/vendor/*` call needs the member token + `x-seller-id`, through `vendorHeaders()` (`src/lib/data/vendor.ts`).
D-055: show the server's message verbatim; key on status/code, never on message text.
D-005: `@koi/ui` only; data only through `src/lib/data`; typed client only.
D-061: the route accepts every status except `closed` and `cancelled` (409), so the form is offered for `draft`,
`pending_approval`, `scheduled` and `live`, and is read-only for the two terminal statuses. The link renders as an
outbound link only, no embed.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /vendor/auctions/:id | yes, `packages/api/src/api/vendor/auctions/[id]/route.ts:60-74` | `{ auction: VendorAuction }`, carries `live_stream_url` after T-046.1 |
| POST | /vendor/auctions/:id/live-link | **no** → T-046.1 (ordered first) | body `{ live_stream_url: string \| null }`; 200 `{ auction }`; 400 invalid URL; 403 farm not open; 404 not yours; 409 `auction_not_editable` |

## Build
1. `src/lib/data/auctions.ts`: add `live_stream_url: string | null` to `Auction` (:42-59), and
   `setAuctionLiveLink(id, url: string | null): Promise<Result<Auction>>` calling
   `sdk.vendor.auctions.$id.liveLink.mutate({ $id: id, live_stream_url: url, fetchOptions: { headers } })`
   (same shape as `updateDraftAuction`, :216-239: `revalidatePath(ROUTES.farmHome)`, `ClientError.message` on failure).
   `toAuctionDetail` (:104-111) spreads the route's auction, so the field flows through once `Auction` has it.
2. `src/lib/helpers/live-stream-url.ts` + `.test.ts` (node:test, `.ts` imports): `isLiveStreamUrl(value)` with the same
   rule as the backend (https; `youtube.com`, `youtu.be`, `instagram.com` after stripping a leading `www.`/`m.`;
   non-empty path). Pure, no fetch. Cases: valid YouTube watch/short link, valid Instagram live link, `http://`, another
   host, `youtube.com.evil.dev`, empty.
3. `src/components/sections/AccountPage/components/LiveLinkForm.tsx`: one card, `react-hook-form` + zod like the existing
   forms; field `live_stream_url` (URL input, `inputMode="url"`, placeholder `https://www.youtube.com/live/…`).
   - Client pre-check with `isLiveStreamUrl` on non-empty input → inline error in Indonesian, e.g.
     "Tautan harus dari YouTube atau Instagram (https)." Never block a clear.
   - Buttons: "Simpan tautan" and, when a link exists, "Hapus tautan" (submits `null`). Busy state, success toast
     "Tautan siaran tersimpan." / "Tautan siaran dihapus." (Indonesian).
   - A failed call shows `result.error` (the backend message) as a toast; nothing is optimistically saved.
   - Show the currently stored link as an outbound `<a target="_blank" rel="noopener noreferrer">` when set; show
     "Belum ada tautan siaran." when not.
   - Card copy explains the rule: "Tautan YouTube atau Instagram untuk siaran lelang. Tidak ada video yang diunggah ke
     Koi Store." Do not promise an embed or a viewer.
4. `src/components/sections/AccountPage/components/EditAuction.tsx`: render `<LiveLinkForm>` above the auction cards
   when `auction.status` is `draft`, `scheduled` or `live`; for `closed`/`cancelled` render nothing (the auction is done).
   Do not wire it into the draft-only `persist()` submit path. Keep the rest of the screen as it is.
   Add `setAuction` update from the response so the shown link changes without a reload (the page already holds the
   auction in `useState`).
5. `src/const/routes.ts`: no new page route (the form lives on the existing auction detail page). Don't add one.

## Start from
- src/components/sections/AccountPage/components/EditAuction.tsx:71-84,212 (component + editable state + return)
- src/components/sections/AccountPage/components/ReviewForm.tsx (form/card layout in the Farmer area)
- src/lib/data/auctions.ts:42-59 (Auction type), :216-239 (updateDraftAuction: Result + revalidate + ClientError)
- src/lib/helpers/auction-submit.ts + .test.ts (helper/test layout)
- src/components/cells/SpecSheet, `@koi/ui` Card/FormField/Input/Button (the kit's own pieces)

## Do not touch
- packages/api/**, apps/admin-koi/**, `components/sections/LivePage/**` (T-046.2), `const/live.ts`
- `updateDraftAuction` / `persist()` semantics, the submit button, the lots editor
- `src/lib/helpers/poll.ts`, the lot page

## Definition of done
cd apps/storefront-koi && bun run check                        → pass
cd apps/admin-koi && bun run tsc                               → clean
render-check skill on http://127.0.0.1:3001/akun/kebun/lelang/<a scheduled or live auction id> signed in as
  sakura.koi.farm@koi.dev:
  - save a valid YouTube link → toast, link shown after submit; reload → still shown
  - submit an invalid host → inline error, no toast of success, stored value unchanged
  - clear it → "Belum ada tautan siaran."
  screenshot paths recorded
Report: standard header + render check result + screenshot paths. Don't commit.

## Open questions
none
```

```text
Story: US-046 (task T-046.5)   Release: mvp
Agent: frontend (apps/admin-koi)   Expected: <=30 min
Starts after: T-046.1 delivered `admin.auctions.$id.liveLink` and codegen.

## Acceptance criteria
- AC2: The farmer can add a YouTube or Instagram live link, which is shown on the page. No video system is built.
  (This task: the admin-koi write required by D-061 — the admin can set or clear an auction's live link.)

## Decisions in force
D-061: the admin writes the same `auction.live_stream_url` through `POST /admin/auctions/:id/live-link`, any status but
`closed`/`cancelled`; the value renders as an outbound link, no embed, no host check beyond the allow-list.
D-002: admin surfaces live only in `apps/admin-koi`, through `/admin/*` routes.
D-055: show the server's Indonesian message verbatim; key on status/code, never on message text.
D-005: `@koi/ui` only; data only through `src/lib/data`; the typed `@mercurjs/client`, never raw `fetch`.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /admin/auctions | yes (US-032) | queue rows already carry the auction; `live_stream_url` appears once T-046.1 lands |
| POST | /admin/auctions/:id/live-link | after T-046.1 | body `{ live_stream_url: string \| null }` → 200 `{ auction: AdminAuction }`; 400 bad host (Indonesian), 409 `auction_not_editable` |

## Build
1. `src/lib/data/auctions.ts`: add `live_stream_url: string | null` to `AdminAuction`; add
   `setAuctionLiveLink(id, url: string | null)` calling
   `sdk.admin.auctions.$id.liveLink.mutate({ $id: id, live_stream_url: url, fetchOptions: { headers: getAuthHeaders() } })`,
   mirroring the existing admin mutations (revalidate `/lelang`, `ClientError.message` on failure).
2. One control on the `/lelang` queue row (`AuctionQueue.tsx`): the stored link as an outbound
   `<a target="_blank" rel="noopener noreferrer">` when set, "Belum ada tautan siaran." when not, an input + "Simpan
   tautan" and "Hapus tautan" (submits `null`). Client pre-check reuses the same host rule as the backend; a failed call
   shows the server's Indonesian message. Offered in any status except `closed`/`cancelled`; otherwise read-only.
   Keep the row's existing approve/reject behaviour untouched.
3. No new nav entry and no new page: this is a control inside the existing queue row.

## Start from
- apps/admin-koi/src/components/AuctionQueue.tsx (the row + its server actions)
- apps/admin-koi/src/lib/data/auctions.ts (AdminAuction, getAuctionQueue, the action shape)
- apps/admin-koi/src/components/FarmQueue.tsx:257-313 (the reveal/link button pattern)

## Do not touch
- packages/api/**, apps/storefront-koi/**, the approve/reject flow, the `/lelang` page shell

## Definition of done
cd apps/admin-koi && bun run check                       → pass
cd apps/storefront-koi && bun run tsc                    → clean
render check (http://127.0.0.1:3002/lelang as admin@koi.dev) on a `pending_approval` and a `scheduled` auction:
save a valid link, clear it, one invalid host → clean; screenshot paths recorded.
Report: standard header + render check result + screenshot paths. Don't commit.

## Open questions
none
```

**`mvp-Q42` (answered as a built choice, not a blocker):** explicit selection. The room stages the tightest live lot,
`?lot=` picks another, no rotation. AC1 asks for one lot at a time and not for rotation. Rotation would be a follow-up
inside `LiveRoomPage` with no backend work. Option (a) is what T-046.2 ships.
**`mvp-Q43` answered by D-061:** the live link is a plain nullable `auction.live_stream_url` column, set by the farmer
through `POST /vendor/auctions/:id/live-link` (member token + `x-seller-id`) and by an admin through
`POST /admin/auctions/:id/live-link`, writable until the auction is `closed`/`cancelled`, rendered as an outbound link
(no embed, no player, no host check beyond the YouTube/Instagram allow-list). admin-koi exposes the write on its
`/lelang` queue row (T-046.5).

---

## Epic 5: Closing and after-sale (Milestone 5)

### US-050 Lots close automatically - `done (evidence: packages/api/integration-tests/http/close-lots-job.spec.ts:93-280 (12/12); packages/api/src/jobs/close-lots.ts:42-43,49-60,84 (every minute, open AND end_time <= now, per-id try/catch, one summary log); packages/api/src/workflows/steps/lot.ts:59-95 (guard open + auction live; winner amount DESC, created_at ASC); packages/api/src/workflows/close-lot.ts:18 (lock lot:<id>, same as place-bid); packages/api/src/workflows/close-auction.ts:27-36; Migration20261116164737 (closed_at); live tick "lots found 1, won 0, unsold 1, skipped 0, failed 0; auctions closed 1"; browser closed lot shows final price / "Tidak terjual", no winner (D-046); commit dd5f48a; qa PASS. Not verified: two concurrent ticks, one bad row in a real batch (code-read only))`
As the **platform**, I want lots closed when their time ends so that winners are
fixed. *(Plan: Closing and winners, Key flows)*
- AC1: A job every minute closes lots past their end time.
- AC2: Highest bid that isn't removed wins (`won`). No such bid gives `unsold`. A `cancelled` lot is never closed (D-035).
- AC3: Winner, final price and close time are saved on the lot, never recomputed from bids.
- [x] T-050.1 [backend] Close-lot workflow + `closed_at` column (lock, guard, winner and price saved) - `close-lot.ts:18`, `steps/lot.ts:59-95`. Migration20261116164737 applied. `close-lots-job.spec.ts:93-196` (won, tie to earliest, unsold, cancelled/scheduled untouched, forced failure restores lot). Close-lots-job 12/12
- [x] T-050.2 [backend] Close-auction workflow + the `close-lots` job running both (idempotent, batched): the auction becomes `closed` when all its lots are closed (`unsold`, `won` or later, or `cancelled`) - `close-auction.ts:27-36`, `jobs/close-lots.ts:11-30` (paged ids), `:84`. `close-lots-job.spec.ts:197-237,268-280`. Live tick logged one summary line
- [x] T-050.3 [qa] Running the job twice changes nothing. An extended lot isn't closed early - `close-lots-job.spec.ts:137-146,210-228,238-267` (second run leaves updated_at and closed_at identical). QA PASS

**Readiness (2026-11-16): ready (`todo`).** No open question blocks it. Starts after US-042 is accepted and committed
(the `bid` table and `lot.bids` relation are uncommitted today, and T-050.1 adds a lot migration on top of them) and
after US-043 T-043.1 (bids refused after `end_time`, so close and bid agree on the instant).
- **When the auction closes:** stated by D-048 ("the auction is still `live` until every lot has closed (US-050)") and
  the plan's auction enum `live → closed` (plan "Design rules"). A `cancelled` lot counts as closed (D-035: no winner,
  never reopened). So: a `live` auction with no `open` lot left to `closed`. No `end_at` check is needed.
- **Close time:** the plan says "Winner, final price and close time are saved on the lot" (Closing and winners), but
  `lot` has no close-time column (`models/lot.ts:23-37`). T-050.1 adds `closed_at` (nullable). US-051's 1x24 h
  deadline is computed from it.
- **Winner:** the highest bid. Of two equal amounts the first recorded (plan "Bidding"). Removal is US-072, so every
  bid counts today (same note as `steps/bid.ts` `minimum`). Saved once, never recomputed (CLAUDE.md section 8, D-036).
- **Cancelled lots are skipped** (D-035, D-050): the guard closes only `open` lots. Lots of a `cancelled` auction are
  skipped because the guard also requires the auction to be `live`.
- **Extended lots:** the job reads `lot.end_time`, which US-043 moves. T-030.8 keeps it in step with draft edits.
- No frontend task: US-040 already renders a closed lot's final price and sold/unsold (`store/lots/route.ts:80,113-118`),
  and US-033's tracker already shows `closed`.

#### Briefs

```text
Story: US-050 (task T-050.1)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: US-042 accepted and committed; US-043 T-043.1 accepted.

## Acceptance criteria
- AC2: Highest bid that isn't removed wins (`won`). No such bid gives `unsold`. A `cancelled` lot is never closed (D-035).
- AC3: Winner, final price and close time are saved on the lot, never recomputed from bids.

## Decisions in force
plan "Closing and winners": highest bid wins; no bids → unsold; winner, final price and close time saved on the lot.
plan "Bidding": of two equal bids, the first recorded wins.
D-035: a cancelled lot has no winner and is never closed. D-036: results saved at close, never recomputed.
CLAUDE.md §8: lock the row; save results when the action happens; explicit enum transitions (`open → won | unsold`).
CLAUDE.md §9: one mutation per step with compensation; no if/async in the composition (use when/transform).

## Build
- Lot model: add `closed_at: model.dateTime().nullable()`; generate the migration (`bunx medusa db:generate auction`).
- New file src/workflows/steps/lot.ts:
  - `setLotFieldsStep` — single mutation `{ id, update }`, compensation restores exactly the changed fields
    (copy setAuctionFieldsStep, steps/auction.ts:378-406). US-052/053 reuse it.
  - `getClosableLotStep` (read only) — lot + auction.status + its bids; returns `{ close: boolean, update }`:
    close only when lot.status === "open" AND auction.status === "live" AND end_time <= now (server clock).
    Winner = bid with max amount, tie → earliest created_at. update = { status: "won", winner_customer_id,
    final_price: winning amount, closed_at: now } or { status: "unsold", closed_at: now } (winner/final stay null).
- New workflow src/workflows/close-lot.ts `closeLotWorkflow({ lot_id })`: acquireLockStep `lot:<id>` (the SAME key as
  place-bid.ts:25-28, so a bid and the close can't interleave) → getClosableLotStep → when(close) setLotFieldsStep →
  releaseLockStep. Returns { closed, status }. Not due / already closed → skipped, never an error.
- Comment at the bids read naming US-072 T-072.1 (exclude removed bids once removal exists).

## Start from
- packages/api/src/workflows/start-auction.ts (lock + read guard + when, the same shape)
- packages/api/src/workflows/steps/auction.ts:378-406 (setAuctionFieldsStep)
- packages/api/src/modules/auction/models/lot.ts

## Do not touch
- apps/**; src/workflows/place-bid.ts, steps/bid.ts; src/api/store/lots/** (US-040 already renders closed lots)

## Spec (packages/api/integration-tests/http/close-lots-job.spec.ts; seed via the module service like auction-start-job.spec.ts:16-46)
- live auction, lot end_time past, bids 1.0M (A) and 1.1M (B) → won, winner B, final_price 1_100_000, closed_at set
- no bids → unsold, winner_customer_id and final_price null, closed_at set
- end_time in the future (an extended lot) → still open
- cancelled lot with past end_time → untouched; lot of a `scheduled` / `cancelled` auction → untouched
- second run on a closed lot → closed: false, updated_at identical
- forced failure after setLotFieldsStep (test workflow, farmer-auctions.spec.ts:18-34) → lot back to open, fields null

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                              → clean
cd packages/api && bun run test:integration:http -- close-lots-job      → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + migration name + the workflow's input/output.

## Open questions
none
```

```text
Story: US-050 (task T-050.2)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: T-050.1.

## Acceptance criteria
- AC1: A job every minute closes lots past their end time.
- T-050.2: The auction becomes `closed` when all its lots are closed (`unsold`, `won` or later, or `cancelled`).

## Decisions in force
D-048: the auction stays `live` until every lot has closed. Plan enum: auction `live → closed`.
D-035: cancelled lots count as closed. CLAUDE.md §9: job fetches ids, runs a workflow, idempotent, batched.

## Build
- New workflow src/workflows/close-auction.ts `closeAuctionWorkflow({ auction_id })`: lock `auction:<id>` (same key as
  start-auction.ts:31 and approve/reject) → read guard: status === "live" AND no lot with status "open" →
  when(due) setAuctionFieldsStep({ status: "closed" }) → release. Returns { closed }.
- New job src/jobs/close-lots.ts, schedule "* * * * *", copy start-auctions.ts:
  1. ids of lots with status "open" AND end_time <= now (pages of 50, ids first, then process) → closeLotWorkflow each.
  2. ids of `live` auctions → closeAuctionWorkflow each (the workflow's guard decides; skipped is not an error).
  Per-id try/catch; one summary log line: lots found/won/unsold/skipped/failed, auctions closed.

## Start from
- packages/api/src/jobs/start-auctions.ts (paging, per-id try/catch, summary)
- packages/api/src/workflows/start-auction.ts (lock + guard + setAuctionFieldsStep)

## Do not touch
- apps/**; src/jobs/start-auctions.ts; src/workflows/place-bid.ts

## Spec (close-lots-job.spec.ts, new describe "job")
- live auction, 2 lots past end_time → both closed, auction `closed`
- 2 lots, one past end, one extended into the future → first closed, auction stays `live`; later run after the second
  ends → auction `closed`
- live auction whose only open lot is cancelled → `closed` (all lots closed)
- second job run → nothing changes (updated_at identical on lots and auction)
- `scheduled`, `closed`, `cancelled` auctions → untouched

## Definition of done
cd packages/api && bun x tsc --noEmit -p .                              → clean
cd packages/api && bun run test:integration:http -- close-lots-job      → pass (alone)
Real tick in the dev DB (optional, as in T-033.1): log line "close-lots: ..." seen. Say if not run.
Report: standard header + job name/schedule + the summary log format.

## Open questions
none
```

```text
Story: US-050 (task T-050.3)   Release: mvp
Agent: qa   Expected: <=30 min

Verify AC1–AC3 and T-050.2. Decisions: D-035, D-036, D-048, plan "Closing and winners", CLAUDE.md §8.
Code under test: src/jobs/close-lots.ts, src/workflows/{close-lot,close-auction}.ts, src/workflows/steps/lot.ts,
the lot migration.
Commands (alone): cd packages/api && bun run test:integration:http -- close-lots-job; then -- place-bid (regression).
Watch for: winner taken from current_price or the last bid instead of the highest bid; equal-amount tie not won by the
first recorded; a cancelled lot touched; the auction closed while a lot is still open (extended); final_price/winner
rewritten on a second run; close without the `lot:<id>` lock; a store response now exposing winner_customer_id (D-046).
Report PASS/FAIL per AC with file:line and command output. Don't change app code.
```

### US-051 Farmer sees the winner's name and address. Winner sees their won lots - `done (evidence: packages/api/integration-tests/http/won-lots.spec.ts (12/12), vendor-sold-lots.spec.ts (22/22), claims-read/won-lot-delivered (15/15); packages/api/src/api/store/won-lots/route.ts:86-111,135-138 (`pay_by` = `closed_at` + 24 h), :162-203 (masked `seller.payment_details`, batched read), :34-41,53-67 (no phone field at all); packages/api/src/workflows/reveal-lot-contact.ts:42-48 (winner + sold status guard → 404, no existence leak), :71-76 (no bank row → 404, no audit), :101-123 (one `createPiiRevealAuditStep`, field `bank_account`, value returned only after the row); packages/api/src/api/store/won-lots/[id]/reveal/route.ts:16-28; packages/api/src/api/middlewares.ts:381-391 (customer auth + body Zod, enum = `bank_account` only); apps/storefront-koi/src/components/sections/AccountPage/WonLotsPage.tsx:152-158 ("Bayar sebelum … WIB"), :192-194 (RevealBank); components/RevealBank.tsx:26-80 (fetch on click only, masked → full pair, D-057); storefront `bun run check` 202/202, admin-koi 36/36, lint clean; browser /akun/menang masked "S***** K** · ******7890" → full after click, one click = one audit row, 3 → 4 rows; qa PASS after D-058/D-059 reopen)`
**Accepted 2026-11-17 (qa PASS, fix round 1), still in force for AC2, AC4, AC5 and the address part of AC6:** packages/api/integration-tests/http/won-lots.spec.ts (6/6), vendor-sold-lots.spec.ts (16/16). packages/api/src/api/vendor/sold-lots/route.ts:17-19,42-54,61-103,105-148 (name + city/province only, no street/postal/phone selected). packages/api/src/workflows/reveal-winner-address.ts:34-47 (read then one audit row, record_type lot, field shipping_address). packages/api/src/workflows/steps/sold-lot.ts:61-119 (404 no-address before audit). packages/api/src/api/vendor/sold-lots/validators.ts:24 (enum = shipping_address only). packages/api/src/api/store/won-lots/route.ts:22-40,50-63,112-127 (seller id+name, has_shipping_address). apps/storefront-koi/src/components/sections/AccountPage/components/RevealAddress.tsx:39-41,81-95. SoldLotsPage.tsx:82,244-247. WonLotsPage.tsx:83-92. LotDetailsPage/components/WonLotPanel.tsx:77-89 (add-address prompt). packages/api bun x tsc --noEmit exit 0. Storefront bun run check exit 0 (182 tests). Browser 8 render checks 200, /tmp/koi-render/recheck1/.
**Depends on:** US-092 (masking and the logged reveal).
As a **farmer**, I want the winner's name and delivery address so that I can ship the fish. As a **winner**, I want
my won lots listed so that I can see what I won, pay the farmer and mark it delivered. *(Plan: Closing and winners,
Delivery. D-044 restored by D-059, D-052, D-056, D-057)*
- AC1: Only the winner of that lot sees the farmer's bank account (full, via the logged reveal, D-044/D-059) and nothing else, plus the 1x24 h payment deadline from `closed_at` (D-058). No phone either way: no farmer phone or WhatsApp number, masked or full, and no `wa.me` link (D-052).
- AC2: The farmer sees, for their own sold lots, the winner's name and the winner's default shipping address masked: `city` and `province` only. Street lines and postal code are not sent (D-056). No winner phone, masked or full (D-052). *(Changed 2026-11-16, `mvp-Q37`: was "name only, no reveal".)*
- AC3: The farmer's bank account is shown masked on the winner's own won lot. The winner reveals the full account number **and** full account-holder name for their own winning lot only, in one logged reveal (`field: "bank_account"`, one audit row) (D-044, D-057, D-059). Until the reveal, the winner sees a mask and the account number is never in the list response.
- AC4: Every reveal is recorded: who, when, which lot, which field (D-042, D-056).
- AC5: The farmer reveals the winner's full default shipping address for their own sold lot only, through the logged reveal: one `pii_reveal_audit` row per reveal, `record_type: "lot"`, `record_id: <lot id>`, `field: "shipping_address"`. If the winner has no default shipping address, the row shows "Alamat belum diisi" with no reveal button, and a reveal call gets 404 with no audit row (D-056).
- AC6: The winner sees their own won lots, and for each the farm name, bank name and the masked account number and holder name, but no farmer phone, masked or full (D-052, D-059). A winner with no default shipping address sees a prompt on the won lot to add one, linking to `/akun/alamat` (D-056).
**PII (D-039, D-052, D-056, D-059):** the winner's full address is a narrow exception for the farmer of that lot, through the same logged reveal as the admin. The farmer's full bank account is a narrow exception for the winner of that lot, through the same logged reveal (D-059). The merchant's account is never in a list response and never partially shown. No phone crosses between winner and farmer (D-052).
- [x] T-051.1a [backend] `GET /store/won-lots`: the winner's own won lots, farm name, bank name, masked account number and holder name, 1x24 h deadline. No phone (D-052) *(unparked 2026-11-17, D-059, builds on the shipped T-051.6 row: add `pay_by` = `closed_at` + 24 h and the masked `seller.payment_details`)*
- [x] T-051.3a [backend] `POST /store/won-lots/:id/reveal`: winner reveals the farmer's bank account number and holder name for their own lot, one audit row (D-057) *(unparked 2026-11-17, D-059)*
- [x] T-051.1b [backend] `GET /vendor/sold-lots`: the farmer's own sold lots with the winner's name and masked default shipping address (city + province, D-056). No phone (D-052)
- T-051.3b *(dropped 2026-11-16, D-052: the farmer no longer reveals the winner's phone. Not built. D-059 does not bring it back.)*
- [x] T-051.5 [backend] `POST /vendor/sold-lots/:id/reveal`: the farmer reveals the winner's full default shipping address for their own sold lot. One audit row per reveal (D-056) *(new 2026-11-16)*
- [x] T-051.6 [backend] `GET /store/won-lots` without farmer contact: the winner's own won lots plus `has_shipping_address` (D-056) *(new 2026-11-16, superseded in part by T-051.1a's new fields, the route and auth stay)*
- [x] T-051.2a [storefront] Won lots page `/akun/menang` with the bank-account reveal *(unparked 2026-11-17, D-059, builds on the shipped T-051.7 page)*
- [x] T-051.7 [storefront] Won lots page `/akun/menang` with no farmer contact and the "add an address" prompt (D-056) *(new 2026-11-16, US-053 T-053.2 sits on it)*
- [x] T-051.2b [storefront] Sold lots page in the Farmer area (winner's name, masked address, address reveal)
- [x] T-051.4 [qa] Other users get 404 or no data. The full address and the full bank account are reachable only for the caller's own lot and every reveal is audited. No phone in any won-lot or sold-lot response or page *(re-opened 2026-11-17 for AC1/AC3 and T-051.1a/.3a/.2a, the AC2/AC5 half passed 2026-11-17, the bank-reveal half passed 2026-11-18)*

**Accepted 2026-11-17 (qa PASS, fix round 1) for AC2, AC4, AC5 and the no-contact part of AC6.**
Each checked against the code and the spec output above. AC1 and AC3 were parked then and are
back in scope now (D-059). Two non-bug notes from qa, recorded,
not fixed here:
1. A terminated farm sees "Area petani belum terbuka / Akun ini belum punya
   kebun..." (`SoldLotsPage.tsx:287-300`) instead of terminated copy, because
   Mercur's `GET /vendor/sellers` filters out `terminated` sellers, so
   `getMyFarm()` returns null (`apps/storefront-koi/src/lib/data/farm.ts:52-69`).
   The rule holds (no rows, no actions). Copy follow-up, not a FAIL.
2. Seeded Budi's default address has `province: null`, so his masked row shows
   only "Jakarta Selatan". Seed data, not a bug.
**Accepted 2026-11-18 (qa PASS after the D-058/D-059 reopen) for AC1 to AC6.**
Re-opened 2026-11-17 (D-059) because the bank reveal (T-051.1a, daily `pay_by`
and masked row. T-051.3a, the one logged reveal. T-051.2a, the win page) and the
escrowed-payment note were superseded. Both are gone now.
AC1 checked at `won-lots/route.ts:101-102,135-138` (pay_by = closed_at + 24 h),
`WonLotsPage.tsx:152-158` ("Bayar sebelum ... WIB" while `won`),
`reveal-lot-contact.ts:42-48` (winner-only guard), `WON_LOT_FIELDS` (`route.ts:86-99`,
no phone selected) and the spec's stringified-JSON assertions
(`won-lots.spec.ts:320-340`, no phone key, no `wa.me`).
AC2 re-checked: farmer rows select city+province only (`vendor/sold-lots/route.ts:60-100`).
22/22 spec.
AC3 at `route.ts:162-203` (maskName + maskAccountNumber, masked in the mapper)
and `RevealBank.tsx:26-80` (fetch on click only, browser "S***** K** - ******7890"
 to "Sakura Koi - 1234567890"). Exactly one audit row per reveal
(`reveal-lot-contact.ts:101-123`. Spec `:370-410`). No row on any 404.
`field:"phone"` to 400. Anonymous to 401.
AC4 row fields all asserted (actor_type, actor_id, `record_type: "lot"`, record_id, field).
AC5/AC6 stand on their 2026-11-17 evidence.
**Wording note (2026-11-18):** D-059's "never in a list response, never
masked-and-partially-shown" contradicted AC3's required mask. The decision now
says a list or detail response carries at most a mask, corrected with a note.
Seed note (not code): the seeded lot had `won` with `closed_at: null`.
Still open, non-blocking: `mvp-Q47` (US-056's refusal state) - unchanged, does
not touch this story.
**Depends on:** US-050 (winner_customer_id, final_price, `closed_at`).
**Reuse, no second audit mechanism:** `createPiiRevealAuditStep` (`src/workflows/steps/pii-reveal.ts:66`, already
generic: its comment names US-051) writes to `pii_reveal_audit` (`src/modules/pii-audit/models/pii-reveal-audit.ts`,
open-text `actor_type`/`record_type`). Lot reveals use `record_type: "lot"`, `record_id: <lot id>` (AC4 "which lot").
Pattern: `revealFarmPiiWorkflow` (`src/workflows/reveal-farm-pii.ts:16-33`): read, then audit row, value returned
only after the row is written.
**Address (D-056), verified in Medusa 2.21.2 `@medusajs/customer` `models/address.js`:** `customer_address` has
`first_name, last_name, company, address_1, address_2, city, province, postal_code, country_code, phone,
is_default_shipping, is_default_billing`, and `customer.addresses` is a hasMany. At most one default shipping address
per customer (unique partial index `IDX_customer_address_unique_customer_shipping`). The default = the address with
`is_default_shipping = true`. None to "no address" (don't fall back to the first address). Never select the address's
`phone` (D-052) or `company`. Read at reveal time. Nothing copied onto the lot. The storefront already writes
`is_default_shipping` (`lib/data/customer.ts:195`) and has the address page (`ROUTES.addresses` = `/akun/alamat`).
**Masking:** routes mask themselves. For the address that means not selecting the hidden fields at all (D-056: the
`mask.ts` helpers keep leading/trailing characters, which on a street line leaks the house number, so none is used).
The response middlewares are a second net only: `storePiiMask` masks only `seller`/`sellers` keys and `vendorPiiMask`
masks `phone`/`payment_details`/`ktp_nik` keys (`src/api/utils/mask-response.ts:69-130,155-157`). A reveal response is
`{ field, value }`. No route here selects `phone` at all (D-052): not masking a phone is not enough, it must not be read.
**Names:** the farmer sees the winner's name (plan "Closing and winners"). Names stay unmasked, as in the admin farm
queue (`admin/farms/route.ts:160,218`). Only account-holder names are masked (`maskName`).

#### Briefs

```text
Story: US-051 (task T-051.1b)   Release: mvp
Agent: backend   Expected: <=40 min
Starts after: US-050 T-050.1 (closed_at, winner saved).

## Acceptance criteria
- AC2: The farmer sees, for their own sold lots, the winner's name and the winner's default shipping address masked: `city` and `province` only; street lines and postal code are not sent (D-056). No winner phone, masked or full (D-052).

## Decisions in force
D-052: no phone between winner and farmer: the row never selects or returns the winner's phone (customer.phone or the
address's phone), masked or not. D-056: address = the winner's address with is_default_shipping = true; the row carries
only city + province; address_1, address_2, postal_code, company, phone are never selected.
D-039 / D-042: no other winner PII (email, customer id). D-003: member token + x-seller-id; seller from
req.seller_context, never the body. D-055: any message a Koi app may show verbatim is Indonesian.
CLAUDE.md §9: reads via query.graph; route thin; both generics typed.

## Build
- GET /vendor/sold-lots (src/api/vendor/sold-lots/route.ts): lots whose auction.seller_id = req.seller_context.seller_id
  and status in won | paid | shipped | delivered | claimed (the SOLD_STATUSES list, store/lots/route.ts:80).
  Newest closed first; limit/offset (Zod, max 100).
- Row: { id, status, final_price, closed_at, auction: { id, delivery_method }, product: { title, thumbnail },
  winner: { name: first_name + " " + last_name, address: { city, province } | null } }. Winner read by one query.graph
  on `customer` (fields id, first_name, last_name, addresses.is_default_shipping, addresses.city, addresses.province
  only) filtered by the lots' winner_customer_id (one query for the page, not one per row); pick the address with
  is_default_shipping = true in the mapper (filtering a nested relation in query.graph is not verified); none → null.
- Never return winner_customer_id, email, any phone, or any other address field.
- Import "../../../types/seller-context" (submit/route.ts:11 pattern). bun run codegen.

## Start from
- packages/api/src/api/vendor/auctions/[id]/route.ts:30-56 (seller-scoped read)
- packages/api/src/api/vendor/auctions/route.ts + validators.ts (list params pattern)

## Do not touch
- apps/**; src/api/utils/mask-response.ts; src/api/store/**; src/modules/pii-audit/**

## Spec (packages/api/integration-tests/http/sold-lots.spec.ts; real seller + member token like farmer-auctions.spec.ts)
- farmer A sees their won lot with the winner's full name and address { city, province } of the default shipping address
- winner with a non-default address only → address null; winner with none → address null
- farmer B (other seller) → lot not in the list; open/unsold/cancelled lots not listed
- JSON has no winner_customer_id, no email, no `phone` key and not the winner's phone digits (stringify + includes);
  not the address_1 or postal_code strings (stringify + includes)

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- sold-lots → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract.

## Open questions
none
```

T-051.3b has no brief: dropped by D-052 (the farmer no longer reveals the winner's phone).

```text
Story: US-051 (task T-051.5)   Release: mvp
Agent: backend   Expected: <=40 min
Starts after: T-051.1b (route folder, ownership read).

## Acceptance criteria
- AC4: Every reveal is recorded: who, when, which lot, which field (D-042, D-056).
- AC5: The farmer reveals the winner's full default shipping address for their own sold lot only, through the logged reveal: one `pii_reveal_audit` row per reveal, `record_type: "lot"`, `record_id: <lot id>`, `field: "shipping_address"`. If the winner has no default shipping address, ... a reveal call gets 404 with no audit row (D-056).

## Decisions in force
D-056: the full address only through this reveal; one reveal returns the whole address and writes one row.
D-042: explicit, append-only audit row, value returned only after the row is written. D-052: never select the
customer's or the address's phone; `company` not selected either. D-003: seller from req.seller_context; actor_type and
actor_id from req.auth_context, never the body. D-055: messages a Koi app may show verbatim are Indonesian.

## Build
- POST /vendor/sold-lots/:id/reveal, body { field: "shipping_address" } (Zod enum, one value; middlewares.ts
  validateAndTransformBody like /admin/farms/:id/reveal at :460-465).
- Workflow src/workflows/reveal-lot-address.ts `revealWinnerAddressWorkflow({ seller_id, lot_id, field, actor_type,
  actor_id })`: read step (lot with auction.seller_id = seller_id and status in the SOLD_STATUSES list, else 404 with no
  existence leak; then the winner's address with is_default_shipping = true via query.graph on `customer`, fields
  addresses.{is_default_shipping, first_name, last_name, address_1, address_2, postal_code, city, province,
  country_code}; none → 404 NOT_FOUND, Indonesian message "Alamat pemenang belum diisi") → createPiiRevealAuditStep({
  actor_type, actor_id, record_type: "lot", record_id: lot_id, field: "shipping_address" }) → return { field, value:
  { first_name, last_name, address_1, address_2, postal_code, city, province, country_code } }.
- No new audit model. Import "../../../../../types/seller-context". bun run codegen.

## Start from
- packages/api/src/workflows/reveal-farm-pii.ts:16-33; src/workflows/steps/pii-reveal.ts:54-74
- packages/api/src/api/admin/farms/[id]/reveal/route.ts (route shape, actor from auth_context :20)
- packages/api/src/api/vendor/sold-lots/route.ts (T-051.1b: ownership + SOLD_STATUSES)

## Do not touch
- apps/**; src/modules/pii-audit/**; src/api/utils/mask-response.ts; src/api/store/**

## Spec (sold-lots.spec.ts, describe "address reveal")
- own sold lot, winner has a default shipping address → 200 { field: "shipping_address", value: full address };
  exactly one new pii_reveal_audit row (actor_id, record_type "lot", record_id, field "shipping_address")
- winner with no default shipping address → 404, no audit row
- another seller's lot → 404, no audit row; open/unsold/cancelled lot → 404, no audit row
- field "phone" → 400; response has no `phone` key and not the address's phone digits

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- sold-lots → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract.

## Open questions
none
```

```text
Story: US-051 (task T-051.2b)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=40 min
Starts after: T-051.1b and T-051.5 contracts.

## Acceptance criteria
- AC2: The farmer sees, for their own sold lots, the winner's name and the winner's default shipping address masked: `city` and `province` only; street lines and postal code are not sent (D-056). No winner phone, masked or full (D-052).
- AC5: The farmer reveals the winner's full default shipping address for their own sold lot only, through the logged reveal. If the winner has no default shipping address, the row shows "Alamat belum diisi" with no reveal button (D-056).

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET  | /vendor/sold-lots | after T-051.1b | { lots: [{ id, status, final_price, closed_at, auction, product, winner: { name, address: { city, province } \| null } }], count } |
| POST | /vendor/sold-lots/:id/reveal | after T-051.5 | { field: "shipping_address" } → 200 { field, value: { first_name, last_name, address_1, address_2, postal_code, city, province, country_code } }; 404 |

## Build
- Route /akun/kebun/terjual (ROUTES.farmSold in const/routes.ts); farmer guard as FarmHomePage.tsx:61-85.
- Data: lib/data/auctions.ts beside getMyAuctions, using vendorHeaders() (:85-90); typed sdk only, no raw fetch.
- Table: product, final price (id-ID Rupiah), closed date, status label, winner name, address: "city, province" +
  "Tampilkan alamat" button; address null → "Alamat belum diisi", no button. The reveal fetches on click only (never on
  render: each reveal writes an audit row), then shows the full address. Copy the behaviour of admin-koi
  FarmQueue.tsx:257-313; don't import from admin-koi. No phone column, no WhatsApp/wa.me link (D-052).
- Link to it from the Farmer area home (FarmHomePage).

## Do not touch
- packages/api/**, apps/admin-koi/**, the won-lots page (T-051.2a), LivePage/**

## Definition of done
cd apps/storefront-koi && bun run check → pass
render-check skill on /akun/kebun/terjual as sakura.koi.farm@koi.dev. Data: needs a lot won from that farm's auction;
create it through the API flow if none exists, else say "browser NOT verified" and why.
Report: standard header + render check result + screenshot path.

## Open questions
none
```

```text
UNPARKED 2026-11-17 (D-059). Active. Adds the bank fields and `pay_by` to T-051.6's shipped route; its auth and paging stay.
Story: US-051 (task T-051.1a)   Release: mvp
Agent: backend   Expected: <=40 min
Starts after: US-050 T-050.1 (winner_customer_id, final_price, closed_at).

## Acceptance criteria
- AC1: Only the winner of that lot sees the farmer's bank account (full, via the logged reveal, D-044/D-059) and nothing else, plus the 1×24 h deadline (D-058). No phone either way: no farmer phone or WhatsApp number, masked or full, and no `wa.me` link (D-052).
- AC3: The farmer's bank account is shown masked; the winner reveals the full account number for their own winning lot only, through the logged reveal (D-044/D-059). Until the reveal, the winner sees a mask and the account number is never in this list response.

## Decisions in force
D-052: never select or return the farm's phone (seller.phone), masked or not. D-044 (back in force by D-059): account
masked here; full only via T-051.3a. D-057: one reveal returns number + holder name, one row. D-058: `pay_by` =
`closed_at` + 24 h; the winner pays the farmer directly. D-046: this is the caller's own data, not a public route;
store/lots/** stays winner-free.
D-055: messages a Koi app may show verbatim are Indonesian. Identity from req.auth_context.actor_id only.

## Build
- GET /store/won-lots (src/api/store/won-lots/route.ts): lots with winner_customer_id = auth_context.actor_id and status
  in the SOLD_STATUSES list (store/lots/route.ts:80). Newest closed first; limit/offset (Zod, max 100).
- middlewares.ts entry authenticate("customer", ["bearer","session"]) as /store/bids (:281-288).
- Row: { id, status, final_price, closed_at, pay_by: closed_at + 24 h (ISO), product: { title, thumbnail },
  auction: { id, delivery_method }, seller: { id, name, payment_details: { bank_name, holder_name: maskName(...),
  account_number: maskAccountNumber(...) } } }. Seller read by one query.graph on `seller` for the page's
  auction.seller_id values, fields id, name, payment_details.{bank_name,holder_name,account_number}
  (admin/farms/route.ts:80-82); never `phone`. Key `seller` so storePiiMask re-masks as a second net (idempotent).
- bun run codegen.

## Start from
- packages/api/src/api/store/bids/route.ts (customer route, auth_context)
- packages/api/src/api/admin/farms/route.ts:66-82,208-213 (seller payment_details fields + masking)
- packages/api/src/utils/mask.ts:21-31

## Do not touch
- apps/**; src/api/store/lots/**; src/api/vendor/**; src/modules/pii-audit/**; src/api/utils/mask-response.ts

## Spec (packages/api/integration-tests/http/won-lots.spec.ts)
- winner sees own won lot: masked account (last 4 only), masked holder name, bank name, pay_by = closed_at + 24 h
- another customer → the lot not listed; open/unsold/cancelled lots not listed; anonymous → 401
- JSON has no `phone` key and not the farm's phone digits; no full account number

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- won-lots → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract.

## Open questions
none (mvp-Q39 answered by D-057: holder name masked here, full only through T-051.3a)
```

```text
UNPARKED 2026-11-17 (D-059). Active; D-057 is in force.
Story: US-051 (task T-051.3a)   Release: mvp
Agent: backend   Expected: <=40 min
Starts after: T-051.1a.

## Acceptance criteria
- AC3: … the winner reveals the full account number **and** full account-holder name for their own winning lot only, in one logged reveal (`field: "bank_account"`, one audit row) (D-044, D-057).
- AC4: Every reveal is recorded: who, when, which lot, which field (D-042, D-056).

## Decisions in force
D-044 (back in force by D-059): full bank account, winner's own lot only, logged reveal. D-057: one reveal returns number + holder name, one
audit row with field "bank_account". D-042: explicit, append-only audit row. D-052: no phone field in the enum. D-055: messages a Koi app may show verbatim are Indonesian.

## Build
- POST /store/won-lots/:id/reveal, body { field: "bank_account" } (Zod enum, one value (D-057); middlewares.ts
  authenticate("customer", …) + validateAndTransformBody, like /admin/farms/:id/reveal at :460-465).
- Workflow src/workflows/reveal-lot-contact.ts `revealFarmBankAccountWorkflow({ customer_id, lot_id, field, actor_id })`:
  read step (lot with winner_customer_id = customer_id and status in the sold list, else 404 with no existence leak;
  then seller.payment_details.{account_number, holder_name} via auction.seller_id) → createPiiRevealAuditStep({
  actor_type: "customer", actor_id, record_type: "lot", record_id: lot_id, field: "bank_account" }) → return
  { field, value: { account_number, holder_name } }.
- actor_id from req.auth_context, never the body. bun run codegen.

## Start from
- packages/api/src/workflows/reveal-farm-pii.ts:16-33; src/workflows/steps/pii-reveal.ts:54-74
- packages/api/src/api/admin/farms/[id]/reveal/route.ts (route shape)

## Do not touch
- apps/**; src/modules/pii-audit/** (no new model, no second audit table); src/api/utils/mask-response.ts; src/api/vendor/**

## Spec (won-lots.spec.ts, describe "reveal")
- own won lot → 200 { field: "bank_account", value: { account_number, holder_name } (both full) }; exactly one new
  pii_reveal_audit row with
  actor_type "customer", actor_id, record_type "lot", record_id, field
- another customer's lot → 404 and no audit row; an open/unsold/cancelled lot → 404 and no audit row; anonymous → 401
- field "phone" → 400 (not in the enum)

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- won-lots → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract.

## Open questions
none
```

```text
UNPARKED 2026-11-17 (D-059). Active; builds on T-051.7's shipped page.
Story: US-051 (task T-051.2a)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=45 min
Starts after: T-051.1a and T-051.3a contracts.

## Acceptance criteria
- AC1: Only the winner of that lot sees the farmer's bank account (full, via the logged reveal, D-044/D-059) and nothing else, plus the 1×24 h deadline (D-058). No phone either way: no farmer phone or WhatsApp number, masked or full, and no `wa.me` link (D-052).
- AC3: The farmer's bank account is shown masked; the winner reveals the full account number **and** holder name for their own winning lot only, through the logged reveal (D-044/D-057/D-059). Until the reveal, the winner sees a mask.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET  | /store/won-lots | after T-051.1a | { lots: [{ id, status, final_price, closed_at, pay_by, product, auction, seller: { id, name, payment_details(masked) } }], count } |
| POST | /store/won-lots/:id/reveal | after T-051.3a | { field: "bank_account" } → 200 { field, value: { account_number, holder_name } } |

## Build
- Route /akun/menang (ROUTES.wonLots in const/routes.ts), requireCustomer guard; link from AccountNav.
- Data: lib/data/lots.ts with getAuthHeaders(); typed sdk only, no raw fetch.
- Extends the shipped T-051.7 page: add the pay-by deadline (formatDeadline), bank name, masked holder name and masked
  account number, plus a "Tampilkan" button. The reveal fetches on click only (never on render:
  each reveal writes an audit row), then shows the full number and holder name (D-057). Copy the behaviour of admin-koi FarmQueue.tsx:257-313;
  don't import from admin-koi. No phone, no WhatsApp button, no wa.me link (D-052).

## Do not touch
- packages/api/**, apps/admin-koi/**, the sold-lots page (T-051.2b), LivePage/**

## Definition of done
cd apps/storefront-koi && bun run check → pass
render-check on /akun/menang as the winner of a closed lot, incl. one reveal click (or "browser NOT verified" and why).
Report: standard header + render check result + screenshot path.

## Open questions
none
```

```text
Story: US-051 (task T-051.6)   Release: mvp
Agent: backend   Expected: <=35 min
(SHIPPED 2026-11-17. Superseded in part by T-051.1a, D-059: the same route gains `pay_by` and the masked bank details; its auth, paging and `has_shipping_address` stay.)
Starts after: US-050 T-050.1 (winner_customer_id, final_price, closed_at).

## Acceptance criteria
- AC6: The winner sees their own won lots with no farmer contact (no bank account, no holder name, no phone). A winner with no default shipping address sees a prompt on the won lot to add one, linking to `/akun/alamat` (D-056).
  (Current AC6 after D-059 adds the masked bank details on the row; T-051.1a delivers that.)

## Decisions in force
D-044 (in force again, D-059): this no-contact row is T-051.6's, T-051.1a adds the masked bank details. Never select seller.phone. D-052: no
phone either way. D-046: caller's own data, not a public route; store/lots/** stays winner-free. D-056: the prompt
needs only whether the winner has a default shipping address. D-055: messages a Koi app may show verbatim are
Indonesian. Identity from req.auth_context.actor_id only.

## Build
- GET /store/won-lots (src/api/store/won-lots/route.ts): lots with winner_customer_id = auth_context.actor_id and status
  in the SOLD_STATUSES list (store/lots/route.ts:80). Newest closed first; limit/offset (Zod, max 100).
- middlewares.ts entry authenticate("customer", ["bearer","session"]) as /store/bids.
- Response { lots: [{ id, status, final_price, closed_at, product: { title, thumbnail }, auction: { id, delivery_method },
  seller: { id, name } }], count, has_shipping_address: boolean }. has_shipping_address = the caller has an address with
  is_default_shipping = true (one query.graph on `customer`, fields addresses.is_default_shipping only).
- No pay_by field here: T-051.1a adds it (and the masked bank details) to this same route (D-058/D-059). bun run codegen.

## Start from
- packages/api/src/api/store/bids/route.ts (customer route, auth_context)
- packages/api/src/api/store/lots/route.ts:80 (SOLD_STATUSES)

## Do not touch
- apps/**; src/api/store/lots/**; src/api/vendor/**; src/modules/pii-audit/**; src/api/utils/mask-response.ts

## Spec (packages/api/integration-tests/http/won-lots.spec.ts)
- winner sees own won lot with farm name; has_shipping_address true with a default shipping address, false with none
  or with only a non-default address
- another customer → the lot not listed; open/unsold/cancelled lots not listed; anonymous → 401
- JSON has no `phone` key, no `payment_details` key, not the farm's phone digits or account number

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- won-lots → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract.

## Open questions
none
```

```text
Story: US-051 (task T-051.7)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=35 min
Starts after: T-051.6 contract.

## Acceptance criteria
- AC6: The winner sees their own won lots with no farmer contact (no bank account, no holder name, no phone). A winner with no default shipping address sees a prompt on the won lot to add one, linking to `/akun/alamat` (D-056).
  (Current AC6 after D-059 adds the masked bank details; T-051.2a adds them to this page.)

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET  | /store/won-lots | after T-051.6 | { lots: [{ id, status, final_price, closed_at, product, auction, seller: { id, name } }], count, has_shipping_address } |

## Build
- Route /akun/menang (ROUTES.wonLots in const/routes.ts), requireCustomer guard; link from AccountNav.
- Data: lib/data/lots.ts with getAuthHeaders(); typed sdk only, no raw fetch.
- Rows: product, final price (formatPrice), closed date, status label, farm name. No bank details, no phone, no
  WhatsApp button, no wa.me link (D-044, D-052). No payment deadline here: T-051.2a adds it with the bank reveal (D-058/D-059).
- has_shipping_address false → a notice above the list ("Tambahkan alamat pengiriman utama agar peternak bisa mengirim
  ikanmu") with a link to ROUTES.addresses (/akun/alamat).

## Do not touch
- packages/api/**, apps/admin-koi/**, the sold-lots page (T-051.2b), LivePage/**

## Definition of done
cd apps/storefront-koi && bun run check → pass
render-check on /akun/menang as the winner of a closed lot, with and without a default shipping address (or "browser
NOT verified" and why).
Report: standard header + render check result + screenshot path.

## Open questions
none
```

```text
Story: US-051 (task T-051.4)   Release: mvp
Agent: qa   Expected: <=30 min
Runs after the live build tasks (T-051.1b, .5, .2b, .6, .7, .1a, .3a, .2a).

Verify AC1–AC6, focused on the re-opened AC1/AC3 and T-051.1a/.3a/.2a. Decisions: D-039, D-042, D-044 (in force, D-059), D-045, D-052, D-056, D-057, D-058.
Code under test: src/api/store/won-lots/**, src/api/vendor/sold-lots/**, src/workflows/reveal-lot-address.ts,
src/workflows/reveal-lot-contact.ts, storefront /akun/menang and /akun/kebun/terjual.
Commands (alone): bun run test:integration:http -- won-lots; then -- sold-lots; then -- pii-reveal (regression);
bun run check in apps/storefront-koi.
Watch for: any phone (farm's, winner's or the address's, masked or full) or wa.me link in a response or page source;
a full account number in a won-lot list response; pay_by not `closed_at` + 24 h; a bank reveal that returns a value
without an audit row (or writes two, or one per field); another customer reaching a lot or a reveal (must be 404, no
audit row); a reveal for a lot that is not the caller's own won lot; reveal fired on render; address_1, address_2 or
postal_code in a sold-lots list response
or page source before a reveal; a reveal for a winner with no default address (404, no row); winner_customer_id or
email in a vendor response; a second audit table.
Browser: render-check /akun/menang as the winner (with and without a default address) and /akun/kebun/terjual as the
farmer (incl. one address reveal).
Report PASS/FAIL per AC with file:line and command output. Don't change app code.
```

### US-052 Farmer marks paid and shipped - `done (evidence: packages/api/integration-tests/http/vendor-sold-lots.spec.ts (22/22); packages/api/src/workflows/mark-lot-sold-status.ts:87-116 (`getPayableLotStep`: terminated → 403, another seller → 404, non-`won` → 409), :120-141 (`markLotPaidWorkflow`, lock `lot:<id>`, no wallet read), :143-166 (shipped half unchanged); packages/api/src/api/vendor/sold-lots/[id]/paid/route.ts:16-48 (identity from `req.seller_context`, strict empty body); packages/api/src/api/middlewares.ts:546-550; storefront helpers/sold-lot-actions.ts:6-13 (`won` → pay, `paid` → ship), sold-lots.ts:72-101 (paid action + revalidate), components/MarkPaid.tsx:27-65, SoldLotsPage.tsx:317-325; storefront `bun run check` 202/202, admin-koi 36/36, lint clean; browser won → "Tandai sudah dibayar" → "Sudah dibayar"/"Tandai dikirim" → resi QA-RESI-051 → "Dikirim"; D-058: spec :572-596 asserts wallet count and both balances unchanged; qa PASS after the D-058 reopen)`
**Depends on:** US-050 T-050.1. US-051 farmer side (T-051.1b, T-051.2b: the sold-lots page), US-092 (masking).
As a **farmer**, I want to mark a lot paid and then shipped so that progress is
tracked. *(Plan: Closing, Delivery, D-052, D-054, D-058)*
- AC1: `won → paid → shipped`, in order only. The winner pays the farmer directly, off-platform, within 1x24 h. The farmer marks the lot paid (`POST /vendor/sold-lots/:id/paid`), then ships it. No wallet debit, no ledger row, no payout in the MVP (D-058).
- AC2: Courier delivery requires a tracking number. Self-delivery doesn't.
- AC3: While shipping, the farmer sees the winner's name and masked address (D-056, US-051). No winner phone, masked or full, and no reveal from this story (D-052). *(Changed 2026-11-16: was "phone masked, full through US-051's reveal".)*
- AC4: A farm suspended after approval can still mark its own already-sold lots paid and shipped. A terminated farm can't (403). It still can't create auctions or lots (D-054).
**Re-opened 2026-11-17 (D-058).** The 2026-11-16 escrow note is void: D-058 chose
off-platform payment, so the farmer marking paid is the real `won → paid` step
again and T-052.4 is active. The shipped half, the sold-lots row and the
tracking number were accepted 2026-11-17 and stand.
- [x] T-052.1 [backend] `lot.tracking_number` + mark-shipped workflow + `POST /vendor/sold-lots/:id/shipped` (the farmer must own the lot). `won → paid` is T-052.4 *(split 2026-11-16)*
- [x] T-052.4 [backend] mark-paid workflow + `POST /vendor/sold-lots/:id/paid` *(unparked 2026-11-17, D-058: `won → paid` only, ownership + not `terminated`, no `validateSellerOpenStep`. No money moves)*
- [x] T-052.2 [storefront] Farmer area actions on the sold-lots page ("Tandai dikirim" accepted 2026-11-17, "Tandai sudah dibayar" re-opened with T-052.4) *(re-opened 2026-11-17, D-058, both actions passed 2026-11-18)*
- [x] T-052.3 [qa] States can't be skipped. No winner phone anywhere on the farmer's side (D-052). A suspended farm can finish its sold lots, a terminated one can't (D-054). `won → paid` works and no money moves (D-058) *(re-opened 2026-11-17 for the paid cases, the shipped cases passed 2026-11-17, the paid cases passed 2026-11-18)*

**Accepted 2026-11-18 (qa PASS after the D-058 reopen) for AC1 to AC4.**
AC1's `won → paid` half (`mark-lot-sold-status.ts:87-116`) refuses anything but
`won` (`paid`, `shipped`, `delivered`, `cancelled` to 409, spec `:520-541`), and
the shipped half still refuses anything but `paid` (`:45-51`, spec `:656-678`).
No money moves: the spec asserts no `wallet_transaction` row and both balances
unchanged (`:572-596`, D-058), and the workflow reads no wallet.
AC2/AC3/AC4: tracking required for courier only (`:54-60`, spec `:680-698`).
The farmer sees the winner's name and masked city only (no phone, D-052).
Suspended to 200, terminated to 403, neither route runs `validateSellerOpenStep`
(D-054). Browser walk: won to "Tandai sudah dibayar" to "Sudah dibayar" /
"Tandai dikirim" to resi QA-RESI-051 to "Dikirim".
**Transitions checked:** the paid guard refuses anything but `won`
(`mark-lot-sold-status.ts:103-108`). The shipped guard refuses anything but
`paid` (`:45-51`).
**Not verified by design:** concurrency on the paid/shipped lock (T-090.4's
in-memory limit). Suspended/terminated flows in the browser (backend spec only).
Seed note (not code): the seeded lot had `won` with `closed_at: null`.

**Readiness (2026-11-16, shipped half accepted 2026-11-17, paid half accepted 2026-11-18): `done`.** D-058 and D-054 decided the policy (`mvp-Q34` to D-052, `mvp-Q36` to D-054).
Sequence: US-050 T-050.1 to US-051 T-051.1b, T-051.2b to this story. AC3 is met by US-051's farmer side (no phone in the
row). This story adds no PII read.
- **Transitions (plan "Lot lifecycle", "Design rules"):** `won → paid`, `paid → shipped`. Nothing else: no `won → shipped`,
  no going back. Each transition is its own workflow under the `lot:<id>` lock, guarded by the current status (409).
- **Tracking number:** plan "Delivery" ("with tracking number for courier"). Courier to required, non-blank. Self-delivery
 to optional. Needs a `tracking_number` column (plan's model table doesn't list it, the Delivery rule requires it).
- **Ownership:** the lot's `auction.seller_id` = `req.seller_context.seller_id`, else 404 (no existence leak), as
  `getVendorAuctionDetail` (`vendor/auctions/[id]/route.ts:30-56`).
- **Suspended farm (D-054, `mvp-Q36`):** the paid and shipped routes are the one exception to the checklist's
  `validateSellerOpenStep`: they must **not** run it. They check instead that the lot belongs to the caller's seller
  (404) and that the seller's status is not `terminated` (403). `SellerStatus` in Mercur 2.3.7 (`@mercurjs/types`
  `seller/common.d.ts`) is `open | pending_approval | suspended | terminated`, so `TERMINATED` exists. A rejected farm
  (D-015, `suspended`) owns no sold lot, so ownership refuses it.
- No deadline and no strike here: non-payment is US-058, not shipping a paid lot is US-059.

#### Briefs

```text
Story: US-052 (task T-052.1)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: US-050 T-050.1 (setLotFieldsStep, steps/lot.ts) and US-051 T-051.1b (GET /vendor/sold-lots, row shape).
Split 2026-11-16: this brief builds `paid → shipped` only; `won → paid` is T-052.4 (active again, D-058).

## Acceptance criteria
- AC1 (shipped half): `paid → shipped` only, from `paid`; no skipped or backward state.
- AC2: Courier delivery requires a tracking number. Self-delivery doesn't.
- AC4: A farm suspended after approval can still mark its own already-sold lots paid and shipped; a terminated farm can't (403). It still can't create auctions or lots (D-054).

## Decisions in force
plan "Lot lifecycle" / "Design rules": `won → paid → shipped`; CLAUDE.md §8: explicit transitions, no skipped state.
plan "Closing and winners": the farmer marks the lot paid, then shipped. plan "Delivery": tracking number for courier.
D-003: seller from req.seller_context, never the body. D-026: winner and final_price never change here.
D-054: a suspended farm may finish its sold lots: do NOT use validateSellerOpenStep here (the checklist's one
exception); check ownership (404) and seller.status !== SellerStatus.TERMINATED (403) instead.
D-052: the response row has no winner phone. D-055: messages a Koi app may show verbatim are Indonesian.

## Build
- Lot model: `tracking_number: model.text().nullable()`; migration (`bunx medusa db:generate auction`).
- src/workflows/mark-lot-sold-status.ts, one workflow:
  markLotShippedWorkflow({ seller_id, lot_id, tracking_number? }):
  acquireLockStep `lot:<id>` → guard step (read only: seller status by query.graph on `seller` as
  validate-seller-open.ts:20-26, `SellerStatus.TERMINATED` → 403 FORBIDDEN code `seller_terminated`, Indonesian
  message; lot with auction.seller_id and auction.delivery_method; not this seller's → 404; status !== expected
  from-status `paid` → 409 `invalid_lot_status`; courier + blank tracking → 400 `tracking_number_required`) →
  setLotFieldsStep({ status: "shipped", tracking_number: trimmed or null }) → releaseLockStep.
- Route (POST, both generics typed): /vendor/sold-lots/:id/shipped, body Zod { tracking_number?: string trimmed,
  max 100 } in middlewares.ts (T-052.4 adds /:id/paid later). Response { lot: <the GET /vendor/sold-lots row> } — reuse T-051.1b's mapper; add tracking_number
  to that row. Import "../../../../../types/seller-context". bun run codegen.

## Start from
- packages/api/src/workflows/start-auction.ts (lock + guard + when); src/workflows/steps/lot.ts (setLotFieldsStep, T-050.1)
- packages/api/src/workflows/steps/validate-seller-open.ts:16-35 (seller status read; copy the read, not the step)
- packages/api/src/api/vendor/auctions/[id]/submit/route.ts (vendor POST route shape)
- packages/api/src/api/vendor/sold-lots/route.ts (T-051.1b)

## Do not touch
- apps/**; src/workflows/close-lot.ts, place-bid.ts; src/modules/pii-audit/**; src/api/utils/mask-response.ts

## Spec (packages/api/integration-tests/http/sold-lots.spec.ts, describe "shipped")
- lot seeded `paid`, ship courier with tracking "JNE123" → 200, status shipped, tracking saved
- won → shipped → 409, status still won; shipped twice → 409; shipped on an `unsold`/`open` lot → 409
- courier with no / blank tracking → 400, status still paid; self_delivery with no tracking → 200
- another seller's lot → 404, unchanged; winner_customer_id and final_price unchanged after both transitions
- forced failure after setLotFieldsStep (farmer-auctions.spec.ts:18-34 pattern) → status restored
- seller suspended after the lot was won → shipped still 200 (D-054); seller suspended then terminated (Mercur
  refuses terminating an `open` seller) → 403, status unchanged

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- sold-lots → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (both routes, errors).

## Open questions
none
```

```text
Story: US-052 (task T-052.4)   Release: mvp
Agent: backend   Expected: <=35 min
Starts after: T-052.1 (the mark-lot-sold-status.ts workflow file and routes).
UNPARKED 2026-11-17 (D-058). Active. Off-platform payment: the farmer marks the lot paid, then ships.

## Acceptance criteria
- AC1 (paid half): `won → paid`, in order only.
- AC4: a suspended farm may still mark its own sold lots paid; a terminated farm can't (403) (D-054).

## Decisions in force
plan "Lot lifecycle"; CLAUDE.md §8 explicit transitions. D-058: the winner pays the farmer directly, off-platform;
this route moves the lot `won → paid` and moves no money (no wallet read, no ledger row, no payout). D-003: seller
from req.seller_context. D-054: no validateSellerOpenStep; ownership (404) + status !== TERMINATED (403).
D-055: Indonesian messages.

## Build
- Same file as T-052.1: markLotPaidWorkflow({ seller_id, lot_id }): lock `lot:<id>` → same guard step, from-status
  `won` → setLotFieldsStep({ status: "paid" }) → release. Reuse T-052.1's guard step and row mapper.
- Route POST /vendor/sold-lots/:id/paid, no body (strict empty body as store/auctions/[id]/join/route.ts:45-51).
  bun run codegen.

## Spec (sold-lots.spec.ts, describe "paid")
- won → paid → 200, status paid; won → shipped → 409; paid twice → 409; another seller's lot → 404
- suspended seller → 200; terminated → 403 (D-054)
- no money moves: no `wallet_transaction` row written and both wallets' summed balances unchanged (D-058)

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen; bun run test:integration:http -- sold-lots → pass (alone)
Report: standard header + API contract.

## Open questions
none
```

```text
Story: US-052 (task T-052.2)   Release: mvp
Agent: frontend (apps/storefront-koi)   Expected: <=40 min
Starts after: T-052.4 contract (paid); the shipped half (T-052.1) is already built on US-051 T-051.2b's page.

## Acceptance criteria
- AC1: `won → paid → shipped`, in order only.
- AC2: Courier delivery requires a tracking number. Self-delivery doesn't.
- AC3: While shipping, the farmer sees the winner's name and masked address (D-056, US-051); no winner phone, masked or full, and no reveal from this story (D-052). *(Changed 2026-11-16: was "phone masked, full through US-051's reveal".)*

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET  | /vendor/sold-lots | after T-051.1b | rows incl. status, auction.delivery_method, tracking_number (T-052.1), winner.name (no phone, D-052) |
| POST | /vendor/sold-lots/:id/paid | after T-052.4 | no body → { lot } ; 409 wrong status |
| POST | /vendor/sold-lots/:id/shipped | after T-052.1 | { tracking_number? } → { lot } ; 400 tracking_number_required, 403 seller_terminated, 409 |

## Build
- On /akun/kebun/terjual rows: `won` → "Tandai sudah dibayar"; `paid` → "Tandai dikirim" with a tracking input
  (required, shown only for courier); `shipped`/later → status label + tracking number. Server action → typed sdk
  with vendorHeaders(); router.refresh() after success; 409 → "Status lot sudah berubah" + refresh.
- No phone, no reveal, no WhatsApp/wa.me link on the row (D-052). A suspended farm still sees the actions (D-054);
  403 → show the server's (Indonesian, D-055) message.

## Do not touch
- packages/api/**, apps/admin-koi/**, the won-lots page (US-051 T-051.2a)

## Definition of done
cd apps/storefront-koi && bun run check → pass
render-check on /akun/kebun/terjual as sakura.koi.farm@koi.dev, incl. one paid and one shipped submit (or "browser NOT
verified" and why). Report: standard header + render check result + screenshot path.

## Open questions
none
```

```text
Story: US-052 (task T-052.3)   Release: mvp
Agent: qa   Expected: <=30 min
Verify AC1–AC4 (AC1's `won → paid` half included, re-opened by D-058). Decisions: plan "Lot lifecycle", "Delivery", D-039, D-042, D-052, D-054, D-058.
Commands (alone): bun run test:integration:http -- sold-lots; bun run check in apps/storefront-koi.
Watch for: any skipped or backward transition; courier shipped without tracking; another seller's lot changing; any
winner phone (masked or full) in the list or page source; winner_customer_id/final_price changed; the paid/shipped
workflows using validateSellerOpenStep (would lock out a suspended farm, D-054); a terminated farm let through; the
paid route moving money — any wallet read, ledger row or balance change (D-058).
Browser: render-check /akun/kebun/terjual as the farmer, walk won → paid → shipped.
```

### US-053 Winner marks delivered - `done (evidence: packages/api/integration-tests/http/won-lot-delivered.spec.ts (6/6); packages/api/src/workflows/mark-lot-delivered.ts:23-53 (winner only 34-36 → 404, shipped only 37-43 → 409, delivered_at saved 47-51), :58-78 (lock lot:<id>); packages/api/src/api/store/won-lots/[id]/delivered/route.ts:16-52 (identity from auth_context, strict empty body); apps/storefront-koi/src/lib/data/lots.ts:201-210; components/sections/LotDetailsPage/components/WonLotPanel.tsx:88 (deliver button, shipped only), wired from LotPage.tsx:274 via LotDossier.tsx:40; packages/api tsc exit 0; storefront bun run check exit 0 (182 tests); browser delivered-after.png, /tmp/koi-render/recheck1/; qa PASS fix round 1)`
As a **winner**, I want to mark the fish delivered so that the sale completes and
the claim window starts. *(Plan: Delivery)*
- AC1: Only the winner can mark `shipped → delivered`.
- [x] T-053.1 [backend] `lot.delivered_at` + delivered workflow + `POST /store/won-lots/:id/delivered`
- [x] T-053.2 [storefront] Button on the won lot *(unblocked 2026-11-16, D-052, starts after US-051 T-051.7, its page now that T-051.2a is parked)*
- [x] T-053.3 [qa] Only the winner, only from `shipped`. `delivered_at` saved *(new task 2026-11-16: the story had no qa task)*

**Readiness (2026-11-16, accepted 2026-11-17): `todo`. T-053.1 ready, T-053.2 ready after US-051 T-051.7 (mvp-Q34 to D-052, T-051.2a is
parked, so the page is T-051.7's no-contact `/akun/menang`).** The rule is plain: plan "Delivery" (the
winner marks it delivered) and the lifecycle `shipped → delivered`. `delivered_at` is saved because the claim window
runs "within 4 hours of marking it delivered" (plan "Dead-on-arrival claims" 1, US-054 AC1). The lot has no such
column. A winner who never marks delivered: **nothing** in the MVP, the lot stays `shipped` (D-053, `mvp-Q35`). No job,
no auto-confirm, no setting. Don't add one. "Auto-confirm delivery after N days" waits in `docs/releases/README.md`,
Ideas not yet planned. `delivered → claimed` is US-054.

#### Briefs

```text
Story: US-053 (task T-053.1)   Release: mvp
Agent: backend   Expected: <=35 min
Starts after: US-052 T-052.1 (a lot can reach `shipped`); US-050 T-050.1 (setLotFieldsStep).

## Acceptance criteria
- AC1: Only the winner can mark `shipped → delivered`.

## Decisions in force
plan "Delivery" + lifecycle `shipped → delivered`; CLAUDE.md §8 explicit transitions, save the time when it happens.
Identity from req.auth_context.actor_id (customer token), never the body. D-046: no winner field on public routes.

## Build
- Lot model: `delivered_at: model.dateTime().nullable()`; migration.
- src/workflows/mark-lot-delivered.ts markLotDeliveredWorkflow({ customer_id, lot_id }): lock `lot:<id>` → guard
  (read only: lot.winner_customer_id !== customer_id → 404 (no existence leak); status !== "shipped" → 409
  `invalid_lot_status`) → setLotFieldsStep({ status: "delivered", delivered_at: now }) → release.
- Route src/api/store/won-lots/[id]/delivered/route.ts (POST, no body, strict empty body like join/route.ts:45-51);
  middlewares.ts entry authenticate("customer", ["bearer","session"]) as /store/bids (:281-288).
  Response { lot: { id, status, delivered_at } } (the full won-lot row is T-051.1a's; no phone in it, D-052). bun run codegen.
- D-053: no job, no deadline, no setting for a lot that is never marked delivered. D-055: messages a Koi app may show
  verbatim are Indonesian.

## Start from
- packages/api/src/workflows/start-auction.ts; src/workflows/steps/lot.ts (T-050.1)
- packages/api/src/api/store/auctions/[id]/join/route.ts (customer POST route)

## Do not touch
- apps/**; src/api/store/lots/**; src/api/vendor/**; src/modules/pii-audit/**

## Spec (packages/api/integration-tests/http/won-lot-delivered.spec.ts)
- winner on a shipped lot → 200, status delivered, delivered_at ≈ now
- another customer → 404, unchanged; anonymous → 401
- winner on won / paid / delivered lot → 409, unchanged
- forced failure after setLotFieldsStep → status shipped, delivered_at null

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- won-lot-delivered → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract.

## Open questions
none
```

T-053.2 (unblocked by D-052, starts after US-051 T-051.7): a "Sudah diterima" button on `/akun/menang` rows with
status `shipped`, calling `POST /store/won-lots/:id/delivered`. 409 to refresh. Full brief written when T-051.7's page
exists. Under Xendit escrow this click becomes the payout trigger (planned direction, not a decision).

```text
Story: US-053 (task T-053.3)   Release: mvp
Agent: qa   Expected: <=20 min
Verify AC1. Commands (alone): bun run test:integration:http -- won-lot-delivered. Browser: after T-053.2.
Watch for: a non-winner or the farmer able to mark delivered; delivered from any status but shipped; delivered_at
missing or overwritten on a repeat.
```

### US-054 Winner opens a dead-on-arrival claim - `done (evidence: packages/api/src/modules/moderation/models/claim.ts:4-11,26-44 (enum, remedy, unique lot_id); packages/api/src/workflows/open-claim.ts:35-72 + steps/claim.ts:52-113 (window from settings, delivered-only, 409s, guards before upload), :127-149 (insert, 23505 → 409, compensating delete); packages/api/src/api/store/won-lots/[id]/claims/route.ts:33-40 (zero-byte 400), :42-64 (responds without the key); packages/api/src/api/middlewares.ts:127-145 (video-only multer, 100 MB), :345-358 (auth before parse); packages/api/src/api/store/won-lots/route.ts:130-181 (claim_window_ends_at + own claim, one query); packages/api/src/api/vendor/claims/route.ts:19-36, packages/api/src/api/admin/claims/route.ts:31-74 (status default open, seller name, masked); packages/api/src/api/utils/private-image.ts:12-17,76-82 (video types, private/no-store); packages/api/integration-tests/http/won-lot-claims.spec.ts:200,211,266-288,290,318 (9/9); claims-read.spec.ts:347,489,525-526 (15/15 re-check, 9/9); storefront WonLotPanel.tsx:94-95,219 + lib/helpers/claim.ts:31-46; WonLotsPage.tsx:155-170; SoldLotsPage.tsx:191-210 + ClaimVideo.tsx:17-40; admin-koi ClaimQueue.tsx + lib/helpers/claim-format.ts:12-14; next.config.ts:14-25 (110mb); packages/api tsc + test:unit 17/17 + test:integration:modules 10/10; storefront check 198/198; admin-koi check 33/33; render checks clean; qa PASS fix round 1)`
As a **winner**, I want to claim within 4 hours if the fish arrives dead or sick
so that I get a refund or a replacement. *(Plan: Dead-on-arrival claims 1-3, Design rules, D-025, D-027)*
- AC1: A claim is allowed only within the claim window (4 h, a setting) after delivered.
- AC2: It needs an unboxing video (up to 100 MB) and a remedy choice: full refund or replacement.
- AC3: The farmer and admin are notified on the site only: the claim appears in the Farmer area and in the admin-koi claim queue. No WhatsApp message is sent (D-025).
- AC4: A new claim has status `open`. The claim enum is `open → approved | disputed`, `disputed → approved | rejected`, `approved → resolved → confirmed` (D-038).
- [x] T-054.1 [backend] `claim` model in a new Moderation module (D-038 enum, remedy, video key) + migration
- [x] T-054.1a [backend] Open-claim workflow (window from `claim_window_hours`, delivered only, video then row) + `POST /store/won-lots/:id/claims` with the 100 MB multer entry
- [x] T-054.1b [backend] Read routes: winner's `claim` + `claim_window_ends_at` on the won-lot rows, `GET /vendor/claims`, `GET /admin/claims`, and the two private video routes (`/vendor/claims/:id/video`, `/admin/claims/:id/video`)
- [x] T-054.2a [storefront] Claim form on the won lot page: remedy + video (100 MB), window shown from `GET /store/won-lots/:id`
- [x] T-054.2b [storefront] Winner's claim state on `/akun/menang` rows ("Klaim diajukan" badge, row label)
- [x] T-054.2c [storefront] Farmer sees claims on `/akun/kebun/terjual` (own lots only, video via a member-token read route)
- [x] T-054.4 [admin] `/klaim` queue lists open claims
- [x] T-054.3 [qa] Late claims and oversized videos are rejected on the server. A new claim is `open` and shows in the Farmer area and the admin queue

**Accepted 2026-11-17** (qa PASS on AC1 to AC4, fix round 1). Two bugs fixed in round 1: a zero-byte video now 400 with no row and no file (`claims/[id]/claims/route.ts:35-40`, spec `won-lot-claims.spec.ts:266-288`), and the admin claim labels now match D-027/D-038 (`resolved` to "Menunggu konfirmasi", `confirmed` to "Selesai", `claim-format.ts:12-14`). Open, non-blocking: **mvp-Q44** - one claim per lot whatever its status is shipped and kept (option a, unique index on `claim.lot_id`), US-055 changes it only if the owner picks (b). **mvp-Q45** - a suspended farm's decision path, which blocks nothing here and only shapes US-055 T-055.1a.

**Readiness (2026-11-17): ready (`todo`). Nothing decided is missing. No owner question blocks it.**
Checked: plan "Dead-on-arrival claims" 1-3 and "Design rules". D-025 (on-site only), D-027
(closed = `confirmed`/`rejected`. Enum superseded), D-038 (enum `open → approved | disputed`,
`disputed → approved | rejected`, `approved → resolved → confirmed`), D-002 (admin screens
only in `admin-koi`), D-018/D-040 (private uploads outside `static/`, store routes never
return a key or URL), D-039/D-042/D-045/D-052 (no phone either way, admins masked),
D-054 (farmer action on own sold lots checks ownership + not `terminated`), D-055
(Indonesian messages), plan Settings (D-010: `claim_window_hours` in the settings table.
Already read/writable at `packages/api/src/api/admin/settings/route.ts:32-33`,
`apps/admin-koi/src/components/SettingsForm.tsx:122`).
- **The claim window is enforced on the open-claim route only. There is no job.** A window
  that has closed is a 409 on POST, nothing scans for missed windows, and no status is
  moved by a timer in this story (US-055/US-056 own the later states, US-061 the cleanup).
- **Payment model parked (2026-11-16).** No in-app route reaches `paid` (T-052.4) or
  `delivered` except US-053, so specs and qa must seed a `paid`/`delivered` lot directly:
  create `auction` + `lot` through `AuctionModuleService` the way
  `packages/api/integration-tests/http/won-lot-delivered.spec.ts:81-113` does, and for the
  browser set `status='delivered', delivered_at=now()` with `psql` (or the module service)
  on seeded rows. **Do not add a mark-paid or mark-delivered test route.** Today's dev DB
  already has the seed shape: `lot_01M7HJP86Y1H1MC28B4HJK3J2F` is `won` by budi
  (`cus_01M6V7FMYJDQ3DC4J4ZYQ5S09X`) on Sakura's closed auction - one `psql` update makes
  it the render-check lot. Check the ids before using them, they are not stable.
- **No money in this story.** Refund and replacement are US-056 (parked). The remedy is a
  saved choice string only. No ledger row, no wallet read, no balance.
- **Video storage:** File Module, `access: "private"` (local provider to `private-uploads/`,
  `packages/api/medusa-config.ts:111-126`), so claim videos are private like KTP (D-017).
  Production private storage is `T-090.3`, launch-only.
- **Farmer video access needs a route pair.** D-018's "never a key or URL" means the
  farmer's list returns `has_video: true`, and the bytes come from an authenticated
  member-token route. It is a read route on a sold lot, so it checks ownership +
  `assertSellerNotTerminated` (D-054), not `validateSellerOpenStep`.
- **No queue count / notification table.** "Notified" (AC3) = the claim exists in both
  queues. No message table, no email, no WhatsApp (D-025).
- **`mvp-Q44` raised (owner, non-blocking for this story).** The plan says nothing about a
  second claim on the same lot. US-054 ships with "one claim per lot, whatever its
  status": a unique index on `claim.lot_id` plus a 409 in the workflow. Nothing in US-054
  can move a claim to `rejected` - US-055 does. If the owner later wants "the winner may
  open a new claim after a rejection", US-055 changes its guard and drops that unique
  index (a one-line migration). No AC of this story reopens.

#### Endpoint inventory

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | `/store/won-lots/:id/claims` | no | T-054.1a. multipart: `video` (File, <= 100 MB, MP4/WebM/QuickTime), `remedy` (`refund`\|`replacement`). 201 `{ claim: { id, lot_id, status, remedy, opened_at } }`. 400 invalid remedy/video/type/size (Indonesian message preserved). 404 not the winner. 409 for window closed, lot not `delivered`, or a claim already exists (Medusa rewrites the 409 body - the app renders its own copy and refreshes, D-055) |
| GET | `/store/won-lots/:id` | yes | `packages/api/src/api/store/won-lots/[id]/route.ts`. **Extend** each `WonLot` row with `claim_window_ends_at: string \| null` and `claim: { id, status, remedy, opened_at, has_video } \| null` (the caller's own claim on that lot). Keep every existing field. Apply the same two fields to `GET /store/won-lots` rows through the shared `toWonLot`. No separate winner claims route: the row carries it |
| GET | `/vendor/claims` | no | T-054.1b. Farmer's own claims, newest first: `{ claims: [{ id, lot_id, status, remedy, opened_at, has_video, winner: { name }, product: { title, thumbnail } }], count, limit, offset }`. No phone, no street address, no customer id (D-052/D-045) |
| GET | `/vendor/claims/:id/video` | no | T-054.1b. Raw bytes of the private file, member token + `x-seller-id`. Ownership + not `terminated` (D-054). 404 otherwise. Mirrors `src/api/admin/topup-requests/[id]/screenshot/route.ts` |
| GET | `/admin/claims` | no | T-054.1b. Open claims queue: `{ claims: [{ id, lot_id, status, remedy, opened_at, has_video, winner: { name }, seller: { name }, product: { title, thumbnail } }], count, limit, offset }`, `status` filter defaulting to `open`. Masked PII only (D-042) |
| GET | `/admin/claims/:id/video` | no | T-054.1b. Raw bytes, admin token. `/admin/*` is admin-authenticated by default (D-002) |

Every "no" row is a backend task in this story, ordered before the screen that reads it.
No frontend task starts before its route exists and `bun run codegen` has run.

#### Briefs (run order)

T-054.1 to T-054.1a to T-054.1b to T-054.2a/T-054.2b (storefront, one agent) or
T-054.4 (admin-koi, parallel) to T-054.2c (storefront, after T-054.1b) to T-054.3.
One backend agent at a time. QA starts only when no backend or qa Jest run is active.

```text
Story: US-054 (task T-054.1)   Release: mvp
Agent: backend   Expected: <=35 min

## Acceptance criteria
- AC4: A new claim has status `open`. The claim enum is `open → approved | disputed`, `disputed → approved | rejected`, `approved → resolved → confirmed` (D-038).
- AC2: It needs an unboxing video (up to 100 MB) and a remedy choice: full refund or replacement.
  (this task: the video key and remedy columns only)

## Decisions in force
D-038: the status enum exactly as written; no `accepted`. Plan "Custom modules" Moderation
row: `claim` (lot, video, remedy, status, farmer and admin decisions). No money column of
any kind (US-056 parked). D-018/D-017: video is a private file, stored as a provider key.

## Build
New module src/modules/moderation/ (index.ts exporting MODERATION_MODULE = "moderation",
service.ts MedusaService({ Claim }), models/claim.ts, migrations/). Register in
medusa-config.ts after the pii-audit entry. One model, no service methods yet:
- id (prefix "claim"), lot_id (text, soft reference — no FK into the auction module),
  customer_id (text, the winner who opened it), seller_id (text, the farmer owning the lot,
  saved at open so a list filters by it without walking links),
  remedy enum ["refund","replacement"], status enum
  ["open","approved","disputed","rejected","resolved","confirmed"] default "open",
  video_file_key text (not null). No `opened_at` column: the row's own `created_at` is the
  open time, and every response maps it to `opened_at` (same value, one column fewer).
  Later states (US-055/US-056) add their own timestamps to this table, not to `lot`.
- Indexes: `lot_id` **unique** (one claim per lot — the DB is the guard against two
  simultaneous POSTs, with the workflow's check as the friendly 409), [seller_id, status],
  [customer_id]. Named checks only if you add one (DML emits duplicate names otherwise,
  see src/modules/auction/models/lot.ts).
- Migration via `medusa db:generate moderation` (DATABASE_URL=…koi-store?sslmode=disable).
  Do not add columns to `lot`; the later states add no column here.

## Start from
- packages/api/src/modules/pii-audit/{index.ts,service.ts,models/*}
- packages/api/src/modules/auction/models/lot.ts (named enum, soft refs)
- packages/api/medusa-config.ts:60-68 (module registration)

## Do not touch
- src/api/**; src/workflows/**; src/links/**; apps/**; any existing module

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun x medusa db:generate moderation → migration created (list it)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + the model's fields/enums.

## Open questions
none
```

```text
Story: US-054 (task T-054.1a)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: T-054.1 (moderation module exists).

## Acceptance criteria
- AC1: A claim is allowed only within the claim window (4 h, a setting) after delivered.
- AC2: It needs an unboxing video (up to 100 MB) and a remedy choice: full refund or replacement.
- AC4: A new claim has status `open`. The claim enum is `open → approved | disputed`, `disputed → approved | rejected`, `approved → resolved → confirmed` (D-038).

## Decisions in force
Plan "Dead-on-arrival claims" 1–2; D-010 (setting from the table, not env);
D-018/D-040 (private upload, no key or URL in any response);
D-055 (Indonesian messages); CLAUDE.md §8 (workflow with compensation, save the result
when the action happens). The window counts from `lot.delivered_at` (US-053).

## Build
- validators.ts in src/api/store/won-lots/[id]/claims/:
  CLAIM_VIDEO_MIME_TYPES = ["video/mp4","video/webm","video/quicktime"] (AC2 says video;
  an image is not accepted) and CLAIM_VIDEO_MAX_BYTES = 100 * 1024 * 1024. Body zod:
  remedy z.enum(["refund","replacement"]); multipart sends text, so no coercion needed.
  Type StoreCreateClaimInput = { remedy } & { video: Blob }, like
  src/api/store/topup-requests/validators.ts:29-31.
- middlewares.ts: claimVideoUpload = multer({ storage: memoryStorage(),
  limits: { fileSize: CLAIM_VIDEO_MAX_BYTES, files: 1 }, fileFilter: type in list });
  reuse clientErrorsAsBadRequest (:88-104) so a big file is 400, not 500. Entry:
  POST /store/won-lots/:id/claims → [authenticate("customer",["bearer","session"]),
  parseClaimVideo, validateAndTransformBody(StoreCreateClaimBody)] — auth before parsing.
- Workflow src/workflows/open-claim.ts openClaimWorkflow({ customer_id, lot_id,
  remedy, video: { filename, mimeType, content(base64) } }):
  lock `lot:<id>` → readClaimedLotStep (read only): lot missing or
  winner_customer_id !== customer_id → 404 "Lot tidak ditemukan."; status !== "delivered"
  or delivered_at is null → CONFLICT "Klaim hanya untuk lot yang sudah diterima." (409;
  the app keys on status, D-055); now > delivered_at + claim_window_hours → CONFLICT
  "Batas waktu klaim sudah lewat." Read claim_window_hours with the settings read pattern in
  src/workflows/steps/auction.ts:20-50 (getAuctionSettingsStep), falling back to
  PLATFORM_SETTING_DEFAULTS.claim_window_hours (4). Also refuse a second claim: any
  existing claim for that lot, whatever its status, → CONFLICT "Lot ini sudah punya
  klaim." (one claim per lot; see readiness `mvp-Q44`) → uploadFilesStep({ files: [{ filename:
  `unboxing.${ext}`, mimeType, content, access: "private" }] }) (copy
  src/workflows/create-topup-request.ts:46-52) → createClaimStep (one
  moderation.claim row per lot; compensation deletes it) → release. The upload's own
  compensation deletes the file when the insert fails: wrap the row step in a
  fail-if-exists guard the same shape as createTopupRequestStep.
- Route POST: req.file required (else 400 "Video unboxing wajib diunggah."), content:
  file.buffer.toString("base64"), res 201 with { claim: { id, lot_id, status, remedy,
  opened_at } }. Never return video_file_key (D-018).
- No job, no scheduler change (US-056/US-061 own later states).

## Start from
- packages/api/src/workflows/create-topup-request.ts (upload + compensating insert)
- packages/api/src/api/store/topup-requests/route.ts:36-110 (multer + route)
- packages/api/src/api/store/won-lots/[id]/delivered/route.ts (winner-only, thin)
- packages/api/src/workflows/mark-lot-delivered.ts:23-78 (lock + guard + compensation)

## Do not touch
- apps/**; src/modules/auction/**; src/api/vendor/**; src/api/admin/**; T-054.1's model
  beyond what this task needs (no new column without a migration)

## Spec (packages/api/integration-tests/http/won-lot-claims.spec.ts)
Seed a `delivered` lot per T-054.1 readiness (module service, not a route).
- winner, delivered 1 h ago, valid video + remedy refund → 201, status open,
  opened_at ≈ now, exactly one claim row, one private file
- delivered 5 h ago → 409, no row, no file; a settings row with claim_window_hours: 8
  → same lot 201 (proves the setting is read)
- another customer → 404; anonymous → 401; lot still `shipped`/`won` → 409
- remedy "cash" → 400; no file → 400; 101 MB file → 400; a .jpg upload → 400
- second claim on the same lot → 409, still one row
- forced failure after the upload → no claim row and the file is gone

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- won-lot-claims → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (method, path, multipart fields, response, errors).

## Open questions
none
```

```text
Story: US-054 (task T-054.1b)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: T-054.1a (claims can exist).

## Acceptance criteria
- AC3: The farmer and admin are notified on the site only: the claim appears in the Farmer area and in the admin-koi claim queue. No WhatsApp message is sent (D-025).
- AC1 (visibility of the window): the winner's lot row carries when the window ends (supports AC1's UI half on the lot page).

## Decisions in force
D-002 (admin screens read /admin/* only), D-018/D-040 (bytes only through an
authenticated route; lists carry has_video, never a key or URL), D-042 (admin sees masked
PII; this story's admin list shows the winner's NAME only and no phone/address at all —
nothing to mask), D-045, D-052 (no phone either way), D-054 (farmer read on own sold
lots: ownership + assertSellerNotTerminated, NOT validateSellerOpenStep), D-055.

## Build (all reads use query.graph; no workflow)
Every `opened_at` in a response is the claim row's `created_at`, ISO-serialised.
- Extend the shared `toWonLot` mapper (GET /store/won-lots and /store/won-lots/:id):
  claim_window_ends_at = delivered_at + claim_window_hours (ISO; null unless status is
  `delivered` and delivered_at set) and `claim` = the caller's own claim on that lot as
  { id, status, remedy, opened_at, has_video } | null (latest row if several; the POST
  allows one). Read both with one extra query over the page's lot ids, not per row; no
  file key ever selected. Keep every existing field. Share the settings read with
  T-054.1a's step, don't copy it.
- GET /vendor/claims: as the inventory shows. seller_id filter, optional status filter,
  order opened_at DESC, limit/offset (Zod default 20 max 100, copy
  src/api/vendor/sold-lots/validators.ts). Each row adds product { title, thumbnail } via
  the lot → product link and winner { name } from the customer (first_name + last_name,
  the winnersById pattern in src/api/vendor/sold-lots/route.ts:61-112 — no phone, no
  address field selected). Add `import "../../../types/seller-context"` (the file reads
  req.seller_context). Call assertSellerNotTerminated (D-054).
- GET /admin/claims: same row + seller { name }; status filter default "open"; order
  opened_at ASC (arrival order, like src/api/admin/auctions/route.ts:103).
- GET /vendor/claims/:id/video and GET /admin/claims/:id/video: look the claim up,
  check ownership (vendor) or admin default, then send the bytes. Copy
  src/api/utils/private-image.ts but extend the CONTENT type map with mp4/webm/mov
  (video/mp4, video/webm, video/quicktime) and keep non-listed types as an attachment.
  Rename nothing existing; add a sibling helper or parameterise sendPrivateImage.
- middlewares.ts: no new entry for the won-lot GETs (they exist). Vendor GET
  /vendor/claims with validateAndTransformQuery (Mercur's /vendor catch-all
  authenticates the member); admin GET /admin/claims with validateAndTransformQuery. No
  body middleware on the two video routes.
- bun run codegen (all the screens read these).

## Start from
- packages/api/src/api/store/won-lots/{route.ts,[id]/route.ts} (toWonLot)
- packages/api/src/api/vendor/sold-lots/route.ts:61-112 (winner name, one query)
- packages/api/src/api/admin/topup-requests/route.ts (admin list shape/pagination)
- packages/api/src/api/admin/topup-requests/[id]/screenshot/route.ts + utils/private-image.ts

## Do not touch
- apps/**; the open-claim workflow; lot model columns; wallet/ledger

## Spec (packages/api/integration-tests/http/claims-read.spec.ts)
- won-lot row carries `claim` (status open, has_video true) and claim_window_ends_at =
  delivered_at + 4 h; another customer's lot → 404; anonymous → 401
- farmer sees only own sold lots' claims; another farm's claim absent; terminated farm →
  403; suspended farm → 200 (D-054)
- admin list defaults to `open`; a disputed claim is absent by default and present with
  ?status=disputed
- no response anywhere contains a video key, a URL, a customer id or a phone (assert on
  serialised JSON, like integration-tests/http/pii-leaks.spec.ts)
- video routes: owner 200 with video/mp4 and private,no-store; other farm 404; customer
  token on /admin/claims/:id/video → 401/403
- claim_window_ends_at is null on a `shipped` lot

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean; bun run codegen
cd packages/api && bun run test:integration:http -- claims-read won-lots → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + every response shape above, verbatim.

## Open questions
none
```

```text
Story: US-054 (task T-054.2a)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=40 min
Starts after: T-054.1b (routes and codegen exist).

## Acceptance criteria
- AC1: A claim is allowed only within the claim window (4 h, a setting) after delivered.
- AC2: It needs an unboxing video (up to 100 MB) and a remedy choice: full refund or replacement.

## Decisions in force
D-052 (the form shows no farmer contact), D-055 (server messages shown verbatim; 409
copy written in the app), D-002/D-004 (storefront only).

## Endpoint inventory
| Method | Path | Exists? | Shape |
|---|---|---|---|
| GET | /store/won-lots/:id | yes | lot.claim_window_ends_at: string\|null, lot.claim: { id, status, remedy, opened_at, has_video }\|null + existing row (T-054.1b) |
| POST | /store/won-lots/:id/claims | yes (T-054.1a) | multipart { video, remedy } → 201 { claim: { id, lot_id, status, remedy, opened_at } } |

## Build (one surface: the claim form)
- src/lib/helpers/claim.ts (pure, + .test.ts): claimWindowInfo(endsAt, now) →
  { open: boolean; label: string } ("Sisa waktu klaim: 3 jam 12 menit" / "Batas waktu
  klaim sudah lewat"), remedyLabel('refund'|'replacement'), claimFailureInfo({status,
  code, message}) → 409 → "Status lot atau klaim sudah berubah. Halaman diperbarui." with
  refresh true (all three 409 reasons share Medusa's rewritten body, so the copy is
  generic; the form's own pre-check already covers the ordinary cases), 404 → "Lot ini
  bukan lot yang Anda menangkan." with refresh true, 400 → the server's message. Mirror
  won-lot.ts:38-53.
  Video cap 100 * 1024 * 1024 and the accepted type list live here too (display only; the
  server decides).
- src/lib/data/lots.ts (extend, don't create a new file): openClaim(lotId, remedy, file)
  using the client path `bun run codegen` produced for POST /store/won-lots/:id/claims —
  read `.mercur/routes.d.ts` / `packages/api/.mercur` and use the exact name (expected
  shape `sdk.store.wonLots.$id.claims.mutate({ $id, remedy, video: file, fetchOptions })`;
  if codegen named it differently, fix the call, never the route).
  @mercurjs/client turns a payload holding a File into multipart itself (topups.ts:88-99).
  Return { success } | { message, code, status }.
- WonLotPanel.tsx: when status === 'delivered', claim is null and the window is open,
  draw an "Ajukan klaim" form: remedy radio (Pengembalian dana / Ikan pengganti), a file
  input accepting video/mp4,video/webm,video/quicktime, a client-side >100 MB warning,
  submit disabled while busy, a result toast + router.refresh(). When `claim` exists,
  draw "Klaim diajukan" (status label) and no form. When the window closed, draw the
  closed line and no form. Past `claim_window_ends_at` the form hides itself (AC1 in the
  UI; the server is the guard).
- Thread the two new fields through LotPage.tsx's getWonLot mapping (:270-310) and
  WonLotPanel's props.
- **Next body limit.** The upload goes through a server action, and
  `apps/storefront-koi/next.config.ts:14-22` caps it at 40 MB (set for farm photos). A
  100 MB video is refused before it reaches the API. Raise `bodySizeLimit` to `'110mb'`
  in the same file and say so in the report. This is the one config change; nothing else
  in next.config.ts.
- **Then the backend body limit.** Express's default `json`/`urlencoded` limit does not
  apply to a multer multipart body, but Medusa's own router sets `express.json({ limit:
  "1mb" })` for JSON only — multipart is streamed to multer, so no backend config change
  is expected. Do not raise any global body limit pre-emptively; if the render check's
  submit fails at ~1 MB, report it as a bug against T-054.1a with the exact response,
  don't patch around it.

## Start from
- apps/storefront-koi/src/components/sections/LotDetailsPage/components/WonLotPanel.tsx
  (:38-109 button + confirm + failure branch)
- apps/storefront-koi/src/lib/data/lots.ts:186-218 (getWonLot, markWonLotDelivered)
- apps/storefront-koi/src/lib/data/topups.ts:88-120 (File through the typed client)
- apps/storefront-koi/src/components/sections/AccountPage/components/ShipLot.tsx (form shape)

## Do not touch
- packages/api; apps/admin-koi; /akun/menang; /akun/kebun/terjual (T-054.2b/.2c)

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check (render-check skill) on /lelang/<seeded delivered lot> as budi@koi.dev
(seeded delivered lot per readiness), incl. one real submit of a small mp4 → clean;
screenshots in /tmp/koi-render/
Report: standard header + render check result + screenshot path.

## Open questions
none
```

```text
Story: US-054 (task T-054.2b)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=35 min
Starts after: T-054.1b. Same agent as T-054.2a is fine if both fit one run; otherwise alone.

## Acceptance criteria
- AC3: The farmer and admin are notified on the site only: the claim appears in the Farmer area and in the admin-koi claim queue. No WhatsApp message is sent (D-025).
  (this task shows the winner that their own claim is filed)
- AC4: A new claim has status `open`. The claim enum is `open → approved | disputed`, `disputed → approved | rejected`, `approved → resolved → confirmed` (D-038).

## Decisions in force
D-055; D-046/D-051 (no winner identity leaks on public routes; this is the winner's own
account page, so their own row is theirs).

## Endpoint inventory
| Method | Path | Exists? | Shape |
|---|---|---|---|
| GET | /store/won-lots | yes | rows keep status `delivered`; the shared mapper gains `claim` (T-054.1b) |

## Build (one surface: the winner's lists)
- src/lib/helpers/won-lot.ts: wonLotStatusLabel gains an optional `claim` argument; for
  `delivered` with a claim it reads "Sudah diterima — klaim diajukan" (open) or the claim
  status label, otherwise as today. Keep the existing signature callable and testable;
  extend won-lot.test.ts.
- WonLotsPage.tsx (apps/storefront-koi/src/components/sections/AccountPage/WonLotsPage.tsx):
  a "Klaim diajukan" badge on rows whose `claim` is set, linking to the lot page. Change
  nothing else on the row.
- No status flip, no optimistic update: the row comes from the server (revalidatePath
  already on the claim submit in T-054.2a).

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/WonLotsPage.tsx:83-110
- apps/storefront-koi/src/lib/helpers/won-lot.ts (labels + failure info)

## Do not touch
- apps/admin-koi; packages/api; the lot page form (T-054.2a)

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check on /akun/menang as a winner with an open claim → clean
Report: standard header + render check result.

## Open questions
none
```

```text
Story: US-054 (task T-054.2c)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=45 min
Starts after: T-054.1b. Run after T-054.2a/.2b (one storefront agent at a time).

## Acceptance criteria
- AC3: The farmer and admin are notified on the site only: the claim appears in the Farmer area and in the admin-koi claim queue. No WhatsApp message is sent (D-025).
  (this task: the Farmer area half)

## Decisions in force
D-052/D-045 (the farmer sees the winner's NAME only — no phone, no street address),
D-054 (a suspended farm still sees its claims), D-055, D-018 (video bytes through the
member-token route, never a URL).

## Endpoint inventory
| Method | Path | Exists? | Shape |
|---|---|---|---|
| GET | /vendor/claims | yes (T-054.1b) | { claims: [{ id, lot_id, status, remedy, opened_at, has_video, winner: { name }, product: { title, thumbnail } }], count, limit, offset } |
| GET | /vendor/claims/:id/video | yes (T-054.1b) | raw bytes |
| GET | /store/won-lots | yes | unchanged |

## Build (one surface: the farmer's sold-lot list)
- src/lib/data/claims.ts (new, small): listVendorClaims(limit, offset) through the
  codegen-produced vendor client path for GET /vendor/claims (expected `sdk.vendor.claims`;
  check `.mercur/routes.d.ts` and use the exact name) with vendorHeaders(); getClaimVideo(id) returning base64 +
  contentType exactly like apps/admin-koi/src/lib/data/topups.ts:132-167 (Accept not
  JSON so @mercurjs/client hands back the Response). Base64 through the server action is
  fine for the MVP; no proxy or streaming layer.
- SoldLotsPage.tsx (/akun/kebun/terjual): for a row whose lot has claims, draw a
  "Klaim DOA" block under the existing row: status badge (open → "Klaim masuk", others
  labelled per claim status), remedy label, opened_at in Asia/Jakarta (existing
  shipping-date.ts style), the winner's name from the claim row, and a "Lihat video
  unboxing" button that loads the bytes on click and renders a blob URL in a <video>
  (revoke on unmount, copy ScreenshotView's lifecycle in TopupQueue.tsx:166-230).
  A lot with no claim renders exactly as today.
- Merge the two lists by lot_id; the sold-lots call stays the page's main read (one extra
  vendor read on the page, no per-row calls).
- Keep the claims inside /akun/kebun/terjual (AC3 says "the Farmer area"; this page is
  it). No new route, no nav change.

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/SoldLotsPage.tsx:180-290
- apps/storefront-koi/src/lib/data/sold-lots.ts (vendorHeaders + { value }|{ error })
- apps/admin-koi/src/components/TopupQueue.tsx:158-230 (blob URL lifecycle)

## Do not touch
- packages/api; apps/admin-koi; the winner's screens

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check on /akun/kebun/terjual as sakura.koi.farm@koi.dev with a seeded claim on one
of its sold lots → clean; a row with no claim unchanged
Report: standard header + render check result + screenshot path.

## Open questions
none
```

```text
Story: US-054 (task T-054.4)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=40 min
Starts after: T-054.1b. May run in parallel with the storefront tasks.

## Acceptance criteria
- AC3: The farmer and admin are notified on the site only: the claim appears in the Farmer area and in the admin-koi claim queue. No WhatsApp message is sent (D-025).
  (this task: the admin queue half)

## Decisions in force
D-002 (this app only), D-042 (masked PII; the queue shows the winner's name and the farm
name, no phone/address), D-018 (video bytes via the admin route), D-055.

## Endpoint inventory
| Method | Path | Exists? | Shape |
|---|---|---|---|
| GET | /admin/claims | yes (T-054.1b) | { claims: [{ id, lot_id, status, remedy, opened_at, has_video, winner: { name }, seller: { name }, product: { title, thumbnail } }], count, limit, offset } |
| GET | /admin/claims/:id/video | yes (T-054.1b) | raw bytes |

## Build (one surface: the open-claims queue)
- src/lib/data/claims.ts (new): every export calls requireAdmin(ROUTES.claims) first;
  listClaims(status = 'open', limit, offset) and getClaimVideo(id) → base64 + contentType
  through the codegen-produced admin client paths (check `packages/api/.mercur/routes.d.ts`
  for the exact names; expected `sdk.admin.claims` and
  `sdk.admin.claims.$id.video.query`), following apps/admin-koi/src/lib/data/topups.ts:132-167
  for the raw-Response read (Accept not JSON). Base64 in a server-action response is fine
  for the MVP; do not add a proxy route handler or a streaming layer for it.
- src/app/(app)/klaim/page.tsx (new route, matching ROUTES.claims '/klaim'): reuse the
  queue shape from FarmQueue.tsx (loading, empty, error, pagination) and TopupQueue.tsx's
  decision card layout, but read-only — no decision buttons (US-055 brings them). Each
  claim shows: product title, farm name, winner name, status badge, remedy label,
  opened_at Asia/Jakarta, "Lihat video unboxing" (blob URL in a <video>, revoke on
  unmount).
- src/const/nav.ts: the "Klaim DOA" item at :44-49 already points at ROUTES.claims with
  the right label — set its `ready: false` to `true`.
- Empty state text: "Belum ada klaim DOA."

## Start from
- apps/admin-koi/src/components/FarmQueue.tsx (queue shape)
- apps/admin-koi/src/components/TopupQueue.tsx:100-230 (card + private image lifecycle)
- apps/admin-koi/src/lib/data/topups.ts:1-60 (requireAdmin + list)

## Do not touch
- apps/storefront-koi; packages/api; US-055's decision actions

## Definition of done
cd apps/admin-koi && bun run check → pass
render check on http://127.0.0.1:3002/klaim as admin@koi.dev → clean; screenshots in
/tmp/koi-render/
Report: standard header + render check result + screenshot path.

## Open questions
none
```

```text
Story: US-054 (task T-054.3)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify AC1–AC4. Decisions: D-025, D-027, D-038, D-054, D-055, D-018/D-040, D-042.
Code under test: packages/api/src/modules/moderation/**,
src/workflows/open-claim.ts, src/api/store/won-lots/**, src/api/vendor/claims/**,
src/api/admin/claims/**, and the four screens.
Commands (alone): bun run test:integration:http -- won-lot-claims; then -- claims-read.
Then bun run check in both Koi apps.
Seeding: a `delivered` lot through the module service (won-lot-delivered.spec.ts:81-113);
for the browser, set status/delivered_at on a seeded lot with psql. Never call a mark-paid
or mark-delivered route — none exists and none may be added.
Browser (render-check): winner files a claim on the lot page; farmer sees it on
/akun/kebun/terjual with the video; admin sees it on /klaim.
Watch for: a claim outside 4 h accepted (try 5 h, and 8 h with claim_window_hours=8);
a >100 MB file reaching the workflow (expect 400, no file left in private-uploads/);
a second claim on the same lot; any response carrying video_file_key or a URL; another
winner's or farm's claim visible; a phone, customer id or street address in the farmer or
admin row; the farmer's video route served to another farm; a suspended farm blocked from
seeing claims (it must not be, D-054); money touched anywhere (it must not be);
dev-server file-watcher restart after an upload (a `curl 000` right after writing a file
is that, not a bug — retry once).
Do not change app code. Report PASS/FAIL per AC with file:line and command output; bugs
with repro and expected/actual.
```


### US-055 Farmer responds and admin decides disputes - `done (evidence: packages/api/src/modules/moderation/models/claim.ts:41-45 + migrations/Migration20261117153728.ts:5-11; packages/api/src/workflows/steps/claim.ts:130-153 (farmer guard, 404/409 claim_already_decided), :165-208 (decideClaimStep, approved_at + farmer_decided_at), :219-242 (admin guard, disputed only), :257-306 (decision_reason, decided_by, decided_at); packages/api/src/workflows/{accept,dispute,approve,reject}-claim.ts:24-47; packages/api/src/api/vendor/claims/[id]/{accept,dispute}/route.ts:54-70/:17-31; packages/api/src/api/admin/claims/[id]/{approve,reject}/route.ts:74-100/:18-44; packages/api/src/api/admin/claims/validators.ts:14-28; packages/api/src/api/middlewares.ts:558-569; packages/api/src/api/admin/claims/route.ts:19-23,82-103; integration-tests/http/won-lot-claim-farmer-decisions.spec.ts + won-lot-claim-admin-decisions.spec.ts 9/9 each; storefront lib/data/claims.ts:95-131 + lib/helpers/farm-claim.ts:46-60 + SoldLotsPage.tsx:209 + components/ClaimDecision.tsx:39-74; admin-koi ClaimQueue.tsx:59-60,135-140 + app/(app)/klaim/page.tsx:24-51; packages/api tsc clean; storefront check 202/202; admin-koi check 36/36; render checks clean; qa PASS)`
As a **farmer**, I want to accept or dispute a claim, and as an **admin**, I want
to decide disputes, so that claims are fair. *(Plan: Dead-on-arrival claims 3, D-038)*
- AC1: The farmer can accept, which moves the claim straight to `approved` with no admin step, or dispute (`open → disputed`) (D-038).
- AC2: Only a disputed claim goes to admin, whose decision (`approved` or `rejected`) is final and saved with a reason.
- [x] T-055.1a [backend] Farmer decision: `open → approved` (accept) and `open → disputed`, with the claim columns that save both decisions and `approved_at`
- [x] T-055.1b [backend] Admin dispute decision: `disputed → approved | rejected`, written reason required, saved with who decided
- [x] T-055.2 [storefront] Farmer area claim review with the video and the two decision buttons
- [x] T-055.3 [admin] `/klaim` dispute screen: disputed queue, approve or reject with a reason, decided tab
- [x] T-055.4 [qa] Farmer accept gives `approved` directly. Admin can't decide a claim that isn't `disputed`
- [ ] T-055.5 [backend] D-060 guard swap on accept and dispute: ownership + not `terminated` instead of `validateSellerOpenStep`, so a farm suspended after approval can decide its own claims. Terminated, `pending_approval` and a rejected registration still 403 *(new 2026-11-17, D-060 answers mvp-Q45 option b, the spec case at :369 changes from 403 to 200 for a suspended farm)*

**D-060 (2026-11-17) changes one expectation.** `mvp-Q45` is answered option (b):
a farm suspended after approval may accept or dispute a claim on its own sold
lot, because the admin only acts on `disputed` and a stranded `open` claim
punishes the winner. The shipped guard is `validateSellerOpenStep`
(`src/workflows/steps/validate-seller-open.ts:16`), so a suspended farm currently
gets 403 - that one case changes (T-055.5). Terminated, `pending_approval` and a
rejected registration still 403. Ownership still returns 404 for another farm's
claim. AC1/AC2 wording is unchanged and still met.

**Accepted 2026-11-17** (qa PASS on AC1 to AC2, the story has only AC1 and AC2).
AC1 proven: accept runs lock to `validateSellerOpenStep` to `getDecidableClaimStep`
(`status !== "open"` to 409 `claim_already_decided`) to `decideClaimStep` setting
`approved` + `approved_at` + `farmer_decided_at` on the server clock. Dispute
sets `disputed` and leaves `approved_at` null (steps/claim.ts:165-208,
accept-claim.ts, dispute-claim.ts). No admin step is involved on the accept
path, and the farmer row carries no money and no video key (accept route
:37-52). AC2 proven: `getAdminDecidableClaimStep` refuses every status but
`disputed` with 409 `claim_not_disputed` and an unknown claim with 404
(steps/claim.ts:219-242), so a second decision is always 409. Approve/reject
save `decision_reason`, `decided_by` (from `req.auth_context.actor_id`),
`decided_at`, and `approved_at` only on approve (:257-306). The reason is
trimmed and non-blank with the Indonesian 400 message
(validators.ts:14-28). qa's live probes agree: repeat accept 409, dispute after
accept 409, approve on approved 409, reject on rejected 409, another farm 404,
blank reason 400, 5 concurrent accepts to one 200 and four 409, `rejected` keeps
`approved_at` null, nothing reaches `resolved`/`confirmed`, no wallet row.
Two open questions stay **non-blocking**: **mvp-Q44** - one claim per lot
whatever its status (option a) is shipped and kept, so a rejected lot cannot be
claimed again. **mvp-Q45** - the strict D-054 reading is built, so a suspended,
pending or terminated farm gets 403 on accept and dispute (spec :369). Option
(b) would be a two-line guard change. **Answered 2026-11-17 by D-060, option (b).
Follow-up T-055.5.** **mvp-Q46** stays open too: no farmer note
on a dispute.

**Readiness (2026-11-17): accepted (`done`). No decided rule was missing. No owner question blocked it.**
Checked: plan "Dead-on-arrival claims" 3 ("the farmer can accept ... or dispute, on a
dispute, admin approves or rejects") and "Design rules" (claim statuses, D-055).
D-038 (enum and who decides what). D-027 (closed = `confirmed`/`rejected`, inline
in D-038). D-002 (admin screen only in `admin-koi`). D-042/D-045/D-052 (names only,
no phone). D-018/D-040 (video bytes only, never a key or URL). D-054 +
task-brief checklist (every custom `/vendor/*` mutation starts with
`validateSellerOpenStep`. The paid/shipped pair is the only exception).
- **Scope of the transitions.** This story moves a claim only `open → approved`,
  `open → disputed` (farmer) and `disputed → approved | rejected` (admin). Every
  other source status is a 409. `approved → resolved` and `resolved → confirmed`
  are US-056 (in scope again, D-058). US-055 has **no route, no column and no timer** that
  reaches `resolved` or `confirmed`, and nothing moves on a clock. The 3-day
  resolution clock and the auto-confirm job are US-056 T-056.1. The strike is
  US-059 (in scope again, D-058). No job or scheduler entry changes in this story.
- **Decision is final (AC2).** A second decision on the same claim - the same one
  again, or the other one - is 409, never 200: the guard is `status` under the
  `claim:<id>` lock. Medusa rewrites a 409 body, so apps key on the status and
  refresh. The app writes its own copy (D-055).
- **New columns (T-055.1a's migration only, T-055.1b adds none).** `approved_at`
  (nullable, set by farmer accept **and** admin approve - US-056's clock starts
  here), `farmer_decided_at` (nullable, accept or dispute), `decided_by`
  (nullable, admin user id), `decided_at` (nullable, admin decision time),
  `decision_reason` (nullable, the admin's written reason). The plan's Moderation
  row already carries "farmer and admin decisions". No money column, no amount.
- **Legal transitions, and what the others return.** Every row below is checked
  under the `claim:<id>` lock and before any write. The step returns 404 for an
  unknown claim or (farmer routes) another farm's claim, and 409 for an illegal
  source status. A repeat of the same call is always 409.

  | Route | From | To | Saves |
  |---|---|---|---|
  | POST /vendor/claims/:id/accept | `open` | `approved` | `approved_at`, `farmer_decided_at` |
  | POST /vendor/claims/:id/dispute | `open` | `disputed` | `farmer_decided_at` (approved_at stays null) |
  | POST /admin/claims/:id/approve | `disputed` | `approved` | `approved_at`, `decided_by`, `decided_at`, `decision_reason` |
  | POST /admin/claims/:id/reject | `disputed` | `rejected` | `decided_by`, `decided_at`, `decision_reason` (approved_at stays null) |

  From `approved`, `rejected`, `resolved`, `confirmed` every one of the four
  routes is 409 `claim_already_decided` / `claim_not_disputed`. From `open` the
  two admin routes are 409 `claim_not_disputed`. From `disputed` the two farmer
  routes are 409 `claim_already_decided`. `resolved` and `confirmed` are never
  reachable in this story (US-056).
- **Closed now vs. later.** D-027/D-038 call a claim closed when it is
  `confirmed` or `rejected`, and "closed" gates the 30-day video deletion
  (US-061). So a claim this story rejects is closed at the moment of the
  rejection: **no timer is involved for it** - the timer US-056/US-061 own is
  the one after `resolved`. US-055 itself deletes no video and adds no cleanup
  job. US-061 reads the closed statuses later.
- **No money (D-058: the farmer settles off-platform).** Refund and replacement are US-056. No
  ledger row, no wallet read, no balance, no amount in any request or response.
- **`mvp-Q44` still open, non-blocking, and unchanged.** This story reaches
  `rejected`. Option (a) stays as shipped - one claim per lot whatever its
  status, so a rejected lot cannot be claimed again (the existing 409 in
  `open-claim.ts`). Option (b) would be a follow-up (drop the unique index,
  widen the open-claim guard). No AC here reopens.
- **Owner questions raised by this section (not in the questions table):**
  `mvp-Q45` - **answered 2026-11-17 by D-060, option (b):** a farm suspended after
  approval may accept or dispute on its own sold lot (ownership + not `terminated`).
  Follow-up T-055.5 swaps the guard. This story as shipped followed D-054's literal
  text (403 for a suspended farm). `mvp-Q46`,
  AC2 requires a written reason from the admin. The plan says nothing about the
  farmer's dispute carrying a note. This story ships without one (the admin
  judges from the video and the claim facts). Options: (a) no farmer note (what
  this story builds). (b) an optional farmer note, a new nullable column shown in
  the admin row. Both are non-blocking.

#### Endpoint inventory

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | `/vendor/claims` | yes (T-054.1b) | unchanged row. `?status=` already filters (open, disputed, approved, rejected) |
| GET | `/vendor/claims/:id/video` | yes (T-054.1b) | unchanged: raw bytes, member token + `x-seller-id`, ownership + not `terminated` |
| POST | `/vendor/claims/:id/accept` | no | T-055.1a. No body. 200 `{ claim: { id, lot_id, status: "approved", remedy, opened_at, approved_at, farmer_decided_at, decision_reason: null } }`. 403 `validateSellerOpenStep` message. 404 `"Klaim tidak ditemukan."` (not the caller's claim). 409 `claim_already_decided` (status not `open`. Medusa rewrites the body) |
| POST | `/vendor/claims/:id/dispute` | no | T-055.1a. No body. Same 200 shape with `status: "disputed"`, `approved_at: null`. Same 403/404/409 |
| GET | `/admin/claims` | yes (T-054.1b) | T-055.1b **extends** each row with `decision_reason: string \| null`, `decided_at: string \| null`. `?status=` already accepts every enum value. `disputed`, `approved`, `rejected` now occur |
| GET | `/admin/claims/:id/video` | yes (T-054.1b) | unchanged |
| POST | `/admin/claims/:id/approve` | no | T-055.1b. Body `{ reason: string }` (trim, min 1). 200 `{ claim: { id, lot_id, status: "approved", remedy, opened_at, approved_at, farmer_decided_at, decision_reason, decided_by, decided_at } }`. 400 blank reason (Indonesian message). 404 `"Klaim tidak ditemukan."`. 409 `claim_not_disputed` (status not `disputed`) |
| POST | `/admin/claims/:id/reject` | no | T-055.1b. Body `{ reason }`. Same shape with `status: "rejected"`, `approved_at: null`. Same 400/404/409 |

No `GET /store/won-lots*` change: the winner's row already carries `claim.status`
and the labels for `disputed`, `approved` and `rejected` exist
(`lib/helpers/claim.ts:61-77`). The admin's reason is saved, not returned to the
winner (AC2 asks for it to be saved, nothing asks for it to be shown).

#### Briefs (run order)

T-055.1a to T-055.1b to T-055.2 (storefront) and T-055.3 (admin-koi) to T-055.4.
One backend agent at a time. Codegen runs in each backend task before its screen
starts. QA starts only when no other Jest run is active.

```text
Story: US-055 (task T-055.1a)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: US-054 T-054.1b (GET /vendor/claims and the claim row exist).

## Acceptance criteria
- AC1: The farmer can accept, which moves the claim straight to `approved` with no admin step, or dispute (`open → disputed`) (D-038).

## Decisions in force
D-038: the farmer's two moves only from `open`; no `accepted` state; the admin
decides only disputes (T-055.1b). D-054 + task-brief checklist: the accept and
dispute routes are custom `/vendor/*` mutations, so the workflow starts with
`validateSellerOpenStep` (the paid/shipped pair is the ONLY exception; see
mvp-Q45, later answered by D-060/T-055.5). D-055: Indonesian messages. CLAUDE.md §8: workflow with compensation;
save the result when the action happens; identity from `req.seller_context`.

## Build
- Model (src/modules/moderation/models/claim.ts): add nullable
  `approved_at` (dateTime), `farmer_decided_at` (dateTime), `decided_by` (text),
  `decided_at` (dateTime), `decision_reason` (text). No enum change, no index
  change. Migration: edit the model, then
  `DATABASE_URL=…koi-store?sslmode=disable bun x medusa db:generate moderation`;
  exactly one new migration, list it. T-055.1b adds no column.
- src/workflows/steps/claim.ts (extend, don't rewrite): one read-only guard step
  `getDecidableClaimStep({ claim_id, seller_id })`, run under the
  `claim:<id>` lock: claim missing or `claim.seller_id !== seller_id` → NOT_FOUND
  "Klaim tidak ditemukan."; `claim.status !== "open"` → CONFLICT
  "Klaim ini sudah diputuskan." with code `claim_already_decided` (409). One
  mutation step `decideClaimStep({ claim_id, status, farmer_decided_at })`:
  `updateClaims` with the new status; on `approved` also `approved_at` (the
  server's `new Date()`, set in the step, not the route); compensation restores
  exactly the fields it changed (copy the previous row's status/approved_at/
  farmer_decided_at into the StepResponse compensation payload — the shape
  `steps/decide-topup-request.ts:34-70` uses).
- Workflows src/workflows/accept-claim.ts `acceptClaimWorkflow({ seller_id,
  claim_id })` and src/workflows/dispute-claim.ts `disputeClaimWorkflow(same)`.
  Composition: lock → `validateSellerOpenStep({ seller_id })` → guard → decide →
  release. No `if`/loop in the composition body (a shared helper for the two is
  fine only if it keeps that shape; two short workflows are simpler).
- Routes src/api/vendor/claims/[id]/accept/route.ts and .../dispute/route.ts,
  thin: identity from `req.seller_context!.seller_id`; `import
  "../../../../../types/seller-context"` in BOTH files (depth matches the I/O
  video route); run the workflow; respond with the row from the step result (or
  one `query.graph` read) in the inventory's 200 shape. Never select
  `video_file_key`.
- middlewares.ts: no entry needed (Mercur's `/vendor/*` catch-all authenticates
  the member and resolves `seller_context`; no body). If codegen shows Mercur's
  own `claims.$id` routes taking precedence, say so in the report rather than
  changing Mercur code.
- `bun run codegen` (T-055.2 and T-055.3 depend on the names).

## Cross-cutting checklist
- [ ] `validateSellerOpenStep` first in both workflows (built as written and accepted; D-060 replaces it in T-055.5)
- [ ] PII: response names only — no customer id, phone, address, video key or URL (D-018/D-042/D-045/D-052)
- [ ] D-055: Indonesian messages; apps key on status/code, never message text; a 409 body is rewritten
- [ ] No money, no amount, no ledger row (US-056 settles off-platform, D-058)
- [ ] One mutation per step, compensation on each; server clock saved in the step
- [ ] Route file imports `.../types/seller-context`; `bun run codegen`; `bun run tsc` clean in BOTH Koi apps

## Start from
- packages/api/src/workflows/decide-topup-request.ts + steps/decide-topup-request.ts:34-70
- packages/api/src/workflows/mark-lot-sold-status.ts:23-42 (lock + read-only guard)
- packages/api/src/workflows/open-claim.ts (claim module access + lock key shape)
- packages/api/src/api/vendor/claims/[id]/video/route.ts (seller context import)

## Do not touch
- apps/**; src/api/admin/**; src/api/store/**; the open-claim workflow; lot columns

## Spec (packages/api/integration-tests/http/won-lot-claim-farmer-decisions.spec.ts)
Seed `delivered` lot + claim through the module service, exactly as
claims-read.spec.ts:134-199 does (never a route).
- accept on `open` → 200 `approved`, `approved_at` ≈ now, `farmer_decided_at` set,
  `decided_by`/`decision_reason` null; module read agrees
- dispute on `open` → 200 `disputed`, `approved_at` null
- accept twice → second 409 and no second change; dispute after accept → 409;
  accept after dispute → 409
- another farm's claim → 404, row unchanged (no existence leak)
- terminated farm → 403; a `pending` farm → 403 (validateSellerOpenStep);
  suspended farm → 403 (D-054 literal, mvp-Q45; built as written — D-060/T-055.5 changes this case to 200)
- unknown claim id → 404; no member token / no `x-seller-id` → 401
- forced failure after the update → previous status restored (compensation)
- serialised JSON of both 200s has no video key, no URL, no phone, no customer id
  (assert on JSON, like integration-tests/http/pii-leaks.spec.ts)

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list the generated claim route names
cd packages/api && bun run test:integration:http -- won-lot-claim-farmer-decisions → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (method, path, body, 200 shape, every error
status + code) + migration name.
```

```text
Story: US-055 (task T-055.1b)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: T-055.1a (columns exist, codegen has run).

## Acceptance criteria
- AC2: Only a disputed claim goes to admin, whose decision (`approved` or `rejected`) is final and saved with a reason.

## Decisions in force
D-038 (`disputed → approved | rejected`, admin only). D-002 (route under
`/admin/*`, admin-authenticated by Medusa's default). D-042/D-045 (admin sees
names only — the row already carries no phone; keep it that way). D-018/D-040
(no key/URL in any response). D-055 (Indonesian messages; the reason is
required and non-blank, like `api/admin/topup-requests/validators.ts:26-28`).
CLAUDE.md §8: workflow with compensation; save the decision when it happens.

## Build
- validators.ts in src/api/admin/claims/: `AdminDecideClaimBody` =
  `z.object({ reason: z.string().trim().min(1, "Alasan wajib diisi.") })`.
- src/workflows/steps/claim.ts: one read-only guard
  `getAdminDecidableClaimStep({ claim_id })` under the `claim:<id>` lock:
  missing → NOT_FOUND "Klaim tidak ditemukan."; `status !== "disputed"` →
  CONFLICT "Klaim ini tidak sedang disengketakan." code `claim_not_disputed`.
  One mutation `decideClaimAsAdminStep({ claim_id, status, decided_by, reason })`:
  set status, `approved_at` only on approve (server clock), `decided_by`,
  `decided_at`, `decision_reason`; compensation restores the previous
  status/approved_at/decided_by/decided_at/decision_reason.
- Workflows src/workflows/approve-claim.ts and src/workflows/reject-claim.ts,
  `{ claim_id, admin_id, reason }`: lock → guard → decide → release.
- Routes src/api/admin/claims/[id]/approve/route.ts and .../reject/route.ts:
  thin; `admin_id` from `req.auth_context.actor_id`; `reason` from
  `req.validatedBody`; respond with the inventory's 200 shape.
- middlewares.ts: `POST /admin/claims/:id/approve` and `/reject` →
  `validateAndTransformBody(AdminDecideClaimBody)`.
- src/api/admin/claims/route.ts: add `decision_reason` and `decided_at` to the
  mapped rows (`decided_at` ISO, else null). Keep it admin-only; `toClaimListRows`
  stays as it is so the farmer row does not change.
- `bun run codegen`.

## Start from
- packages/api/src/api/admin/topup-requests/[id]/reject/route.ts (thin decision route)
- packages/api/src/api/admin/topup-requests/validators.ts:24-30 (reason validator)
- packages/api/src/workflows/steps/decide-topup-request.ts:18-70 (guard + compensation)
- packages/api/src/api/admin/claims/route.ts (row mapping to extend)

## Cross-cutting checklist
- [ ] PII: names only; no customer id, phone, address, video key or URL (D-018/D-042/D-045/D-052)
- [ ] D-055: Indonesian messages (the reason's 400 included); apps key on status/code; 409 body rewritten
- [ ] No money, no amount, no ledger row (US-056 settles off-platform, D-058)
- [ ] Workflow with compensation; `decided_*` from `req.auth_context.actor_id` + the server clock
- [ ] Route changes → `bun run codegen`; `bun run tsc` clean in BOTH Koi apps

## Do not touch
- apps/**; src/api/vendor/**; src/api/store/**; the claim model (T-055.1a added
  every column; no second migration)

## Spec (packages/api/integration-tests/http/won-lot-claim-admin-decisions.spec.ts)
Seed a `disputed` claim through the module service (claims-read.spec.ts:134-199).
- approve with a reason → 200 `approved`, `decision_reason` saved, `decided_by` =
  admin user id, `decided_at` ≈ now, `approved_at` set; module read agrees
- reject with a reason → 200 `rejected`, reason saved, `approved_at` null
- approve an `open` claim → 409 `claim_not_disputed`; approve an `approved`
  claim → 409; reject after approve → 409 (final)
- blank / missing reason → 400; unknown id → 404
- customer token or no token on either route → 401/403
- GET /admin/claims?status=disputed contains it before the decision, absent
  after; ?status=approved after approval contains it with `decision_reason`;
  default (`open`) excludes it
- forced failure after the update → previous fields restored (compensation)
- serialised JSON has no video key, URL, phone or customer id

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list the generated admin claim route names
cd packages/api && bun run test:integration:http -- won-lot-claim-admin-decisions → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (method, path, body, 200 shape, every error
status + code) + the two new row fields.
```

```text
Story: US-055 (task T-055.2)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=40 min
Starts after: T-055.1a and its codegen. May run parallel with T-055.3.

## Acceptance criteria
- AC1: The farmer can accept, which moves the claim straight to `approved` with no admin step, or dispute (`open → disputed`) (D-038).

## Decisions in force
D-054 + checklist (the backend guard is the source of truth; the button hides
for a non-`open` claim). D-055 (409 body is rewritten → the app writes its own
copy; apps key on status). D-002/D-004 (storefront only; no admin surface here).

## Endpoint inventory
| Method | Path | Exists? | Shape |
|---|---|---|---|
| GET | /vendor/claims | yes | unchanged rows (id, lot_id, status, remedy, opened_at, has_video, winner{name}, product{title,thumbnail}) |
| GET | /vendor/claims/:id/video | yes | raw bytes → existing ClaimVideo |
| POST | /vendor/claims/:id/accept | yes (T-055.1a) | → 200 { claim: { id, lot_id, status, approved_at, farmer_decided_at, decision_reason } } |
| POST | /vendor/claims/:id/dispute | yes (T-055.1a) | → 200 same, status "disputed", approved_at null |

## Build (one surface: the claim block on a sold-lot row)
- src/lib/data/claims.ts: add `acceptClaim(id)` and `disputeClaim(id)` using the
  codegen names (expected `sdk.vendor.claims.$id.accept.mutate` /
  `sdk.vendor.claims.$id.dispute.mutate`; check `.mercur/routes.d.ts` and use the
  exact name — fix the call, never the route) with `vendorHeaders()`. Return
  `{ success: true } | { message, code, status }`, like `markSoldLotShipped`.
- src/lib/helpers/farm-claim.ts (+ .test.ts): `claimDecisionFailure({ status,
  code, message })` → 409 "Klaim ini sudah diputuskan. Halaman diperbarui."
  refresh true; 404 "Klaim tidak ditemukan." refresh true; 403 the server's
  message; otherwise the server's message. Mirror `shipFailureInfo`.
- SoldLotsPage.tsx ClaimBlock: when `claim.status === 'open'`, draw two buttons
  — "Setujui klaim" and "Ajukan sengketa". Each asks `confirm` first (copy names
  the remedy, e.g. "Setujui klaim dengan pengembalian dana? Pemenang akan
  dihubungi untuk penyelesaian."), disables both while busy, and on success
  shows a toast ("Klaim disetujui." / "Sengketa diajukan.") then
  `router.refresh()`. On failure show the helper's message and refresh when it
  says so. For every other status the block stays as today, with no buttons.
  Small client component beside `ClaimVideo` (e.g. components/ClaimDecision.tsx)
  if the page's row must stay a server component — the page is already a server
  component, so copy the `ShipLot` shape.
- No new route, no nav change, no money text or amount anywhere.

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/components/ShipLot.tsx
- apps/storefront-koi/src/lib/data/claims.ts (vendorHeaders + result shape)
- apps/storefront-koi/src/components/sections/AccountPage/SoldLotsPage.tsx:191-210
- apps/storefront-koi/src/lib/helpers/sold-lot-actions.ts:49-74

## Cross-cutting checklist
- [ ] PII: names only; the winner's phone/address is never shown (D-042/D-052)
- [ ] D-055: 409/403 copy is the app's own; key on status, never message text
- [ ] No money, amount or "refund" text implying a payment already happened (US-056 settles off-platform, D-058)
- [ ] UI task: render check on the changed route, submit one decision (render-check skill)
- [ ] `bun run check` clean; no new route, no raw `fetch`

## Do not touch
- packages/api; apps/admin-koi; the winner's screens; the claim form

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check (/akun/kebun/terjual as sakura.koi.farm@koi.dev, one seeded `open`
claim on its sold lot): buttons only on the open claim, accept submit →
refresh shows Disetujui, a seeded `disputed` claim shows no buttons → clean;
screenshot path reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-055 (task T-055.3)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=45 min
Starts after: T-055.1b and its codegen. May run parallel with T-055.2.

## Acceptance criteria
- AC2: Only a disputed claim goes to admin, whose decision (`approved` or `rejected`) is final and saved with a reason.

## Decisions in force
D-002 (this app only), D-038 (only `disputed` gets a decision; the decision is
final), D-042/D-045 (rows carry names only), D-018 (video bytes via the admin
route), D-055 (Indonesian copy; a 409 body is rewritten, so key on status).
admin-koi CLAUDE.md: a decision that punishes or moves money needs a written
reason — here the reason is required by AC2 either way.

## Endpoint inventory
| Method | Path | Exists? | Shape |
|---|---|---|---|
| GET | /admin/claims?status=disputed | yes (T-054.1b) | { claims: [{ id, lot_id, status, remedy, opened_at, has_video, winner{name}, seller{name}, product{title,thumbnail}, decision_reason, decided_at }], count, limit, offset } |
| GET | /admin/claims?status=approved | yes (T-054.1b) | same row shape |
| GET | /admin/claims?status=rejected | yes (T-054.1b) | same row shape |
| GET | /admin/claims/:id/video | yes (T-054.1b) | raw bytes → existing VideoView |
| POST | /admin/claims/:id/approve | yes (T-055.1b) | body { reason } → 200 { claim: { …, status: "approved", decision_reason, decided_by, decided_at } } |
| POST | /admin/claims/:id/reject | yes (T-055.1b) | body { reason } → 200 same, status "rejected" |

## Build (one surface: the `/klaim` dispute queue)
- src/lib/data/claims.ts: `approveClaim(id, reason)` and `rejectClaim(id,
  reason)` server actions — `requireAdmin(ROUTES.claims)` first, codegen names
  (expected `sdk.admin.claims.$id.approve.mutate` / `.reject.mutate`), then
  `revalidatePath(ROUTES.claims)`; return `{ success } | { error }` like
  `rejectTopup` (apps/admin-koi/src/lib/data/topups.ts:113-130). Extend the
  `AdminClaim` type with `decision_reason: string | null; decided_at: string | null`.
- src/lib/helpers/claim-format.ts (+ .test.ts): `claimDecisionFailure(status)` →
  409 "Klaim ini sudah diputuskan. Halaman diperbarui." (refresh), 404 "Klaim
  tidak ditemukan." (refresh), else the server message; `decidedLabel`
  if useful.
- ClaimQueue.tsx: keep the read-only card, add a decision form under the video
  for rows whose `status === 'disputed'` — one `FormField` + `Input` for the
  written reason and two buttons "Setujui" and "Tolak" (confirm before submit),
  both disabled while busy, toast + `router.refresh()` on success, helper message
  on failure. Rows in `approved`/`rejected` render read-only with
  `decision_reason` and `decided_at` (Jakarta time).
- src/app/(app)/klaim/page.tsx: read three lists (`disputed` as the working tab,
  `approved` and `rejected` for the decided tab) through `listClaims`, and give
  `ClaimQueue` a `Tabs` split like TopupQueue.tsx:61-86. Empty copy:
  "Tidak ada sengketa menunggu." / "Belum ada klaim yang diputuskan."
  Keep `requireAdmin(ROUTES.claims)`.
- No money text, no amount, no new nav entry.

## Start from
- apps/admin-koi/src/components/ClaimQueue.tsx:57-85 (row to extend)
- apps/admin-koi/src/components/TopupQueue.tsx:51-86, 101-137, 246-364 (tabs + decision forms)
- apps/admin-koi/src/lib/data/topups.ts:113-130 (guarded decision action)
- apps/admin-koi/src/lib/helpers/claim-format.ts

## Do not touch
- packages/api; apps/storefront-koi; US-054's read-only row facts and video loader

## Cross-cutting checklist
- [ ] D-002: this app only; every server action calls `requireAdmin(ROUTES.claims)` itself
- [ ] PII: rows carry names only — no phone, address, customer id; the video only via the admin route (D-018/D-042/D-045)
- [ ] D-055: Indonesian copy; a 409 body is rewritten, so key on status and refresh
- [ ] A written reason is required before either decision submits; confirm before submit
- [ ] No money, amount or refund-completion text (US-056 settles off-platform, D-058)
- [ ] UI task: render check on `/klaim` including one approve and one reject (render-check skill)
- [ ] `bun run check` clean; no raw `fetch`; no new nav entry

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (http://127.0.0.1:3002/klaim as admin@koi.dev) with one seeded
`disputed` claim: the disputed tab shows it, approve with a reason → toast, the
row leaves the tab and appears in the decided tab with the reason; reject on a
second seeded claim likewise → clean; screenshot path reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-055 (task T-055.4)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify AC1–AC2. Decisions: D-038, D-027 (closed states are US-056's), D-002,
D-042/D-045/D-052, D-018/D-040, D-054, D-055.
Code under test: packages/api/src/workflows/{accept-claim,dispute-claim,
approve-claim,reject-claim}.ts, src/workflows/steps/claim.ts,
src/api/vendor/claims/[id]/{accept,dispute}/route.ts,
src/api/admin/claims/[id]/{approve,reject}/route.ts, src/api/admin/claims/route.ts,
src/modules/moderation/**, and the two screens.
Commands (alone): bun run test:integration:http -- won-lot-claim-farmer-decisions;
then -- won-lot-claim-admin-decisions; then -- claims-read. Then bun run check in
both Koi apps.
Seeding: a `delivered` lot + claim through the module service (as
claims-read.spec.ts:134-199); for the browser set status (open/disputed) and
approved_at/decision_reason on a seeded claim with psql. Never add a mark-paid,
mark-delivered or decide-by-SQL test route — psql is only for browser seeding.
Browser (render-check): farmer accepts on /akun/kebun/terjual → row reads
"Disetujui" and the claim never appears on /klaim's disputed tab; farmer disputes
on a second claim → it appears on /klaim; admin approves it with a reason → it
moves to the decided tab with the reason; admin rejects a third with a reason.
Watch for: a repeat or illegal decision returning 200 (accept twice, accept after
dispute, admin approve on `open`, reject after approve, any second decision);
a blank reason accepted; `approved_at` set on a rejection or missing on a farmer
accept; any ledger row, amount field or money text (US-056 settles off-platform, D-058); a video
key/URL, phone or customer id in any response or row; a suspended farm allowed to
decide (403 for pending/rejected/terminated; a farm suspended after approval may decide after D-060/T-055.5); a decision that
reaches `resolved`/`confirmed` (nothing in this story may); another farm's claim
visible or decidable (404).
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

### US-056 Approved claims are resolved - `done (evidence: packages/api/integration-tests/http/won-lot-claim-resolution.spec.ts:261-482 (17/17); claim-auto-confirm.spec.ts:76-184 (6/6; a second run leaves `confirmed_at` byte-identical); packages/api/src/workflows/resolve-claim.ts:25-49; confirm-claim.ts:24-47; steps/claim.ts:324-347,355-386,399-426,432-463; src/jobs/confirm-claims.ts:17-63; src/api/vendor/claims/[id]/resolve/route.ts:29-49; src/api/store/won-lots/[id]/claims/confirm/route.ts:33-77; apps/admin-koi/src/lib/helpers/claim-format.ts:88-118; components/ClaimQueue.tsx:143-167; browser farmer "Tandai klaim selesai" → "Menunggu konfirmasi", winner "Konfirmasi klaim selesai" → "Selesai", overdue badge on the 4-day row only; qa PASS on AC1–AC4, no bugs)` (unparked 2026-11-17 by D-058, briefs written 2026-11-17)
**D-058 restores the direct path.** The MVP pays off-platform, so the 2026-11-16
escrow note is void: the farmer refunds the winner directly or ships a
replacement, exactly as AC1 says. No escrow, no platform refund, no ledger row.
The platform records only the claim's state.
As a **winner**, I want an approved claim settled within 3 days so that I'm made
whole. *(Plan: Dead-on-arrival claims 4-6, D-027, D-038, D-058)*
- AC1: The farmer has 3 days to refund directly or ship a replacement, then marks it done (`approved → resolved`). The winner confirms (`resolved → confirmed`). The 3 days start when the claim becomes `approved`, on both paths (D-038). **Money path superseded by D-075 (2026-11-25):** on a refund remedy an admin refunds the winner from the company account and the farmer is not paid for that lot. On a replacement the farmer's payout becomes due when the replacement arrives healthy (US-110 T-110.7). The farmer no longer hands the refund over directly. The claim states above are unchanged.
- AC2: Missing the 3 days, or refusing an approved claim, makes the farmer eligible for a strike (US-059).
- AC3: The farmer stays responsible even if a courier caused the death.
- AC4: If the winner doesn't confirm within 3 days of `resolved`, the existing scheduled job sets the claim to `confirmed` (D-027).
- [x] T-056.1a [backend] `claim.resolved_at` + `confirmed_at`. `resolve` (`approved → resolved`) and `confirm` (`resolved → confirmed`) workflows and routes. `resolved_at`/`confirmed_at` on the farmer, winner-adjacent and admin claim rows, `approved_at` on the admin row - `models/claim.ts`, `Migration20261118074445.ts`, `resolve-claim.ts`, `confirm-claim.ts`, `steps/claim.ts:324-463`, `vendor/claims/[id]/resolve/route.ts`, `store/won-lots/[id]/claims/confirm/route.ts`. `won-lot-claim-resolution.spec.ts` 17/17. QA PASS
- [x] T-056.1b [backend] The 3-day auto-confirm job (`resolved → confirmed` after `resolved_at` + 3 days), idempotent, batched (new `src/jobs/confirm-claims.ts`, not `close-lots.ts`) - `jobs/confirm-claims.ts:17-63` (PAGE 50, per-id try/catch, hourly). `claim-auto-confirm.spec.ts` 6/6, second run byte-identical `confirmed_at`. QA PASS
- [x] T-056.2a [storefront] Farmer marks an `approved` claim done on `/akun/kebun/terjual` - `lib/data/claims.ts` `resolveClaim`, `helpers/farm-claim.ts` `claimResolutionFailure`, `ClaimResolution.tsx`, `SoldLotsPage.tsx`. Browser to "Menunggu konfirmasi". QA PASS
- [x] T-056.2b [storefront] Winner confirms a `resolved` claim on `/akun/menang` - `lib/data/lots.ts` `confirmClaim`, `helpers/claim.ts` `claimConfirmFailure`, `ConfirmClaim.tsx`, `WonLotsPage.tsx`. Browser to "Selesai". QA PASS
- [x] T-056.3 [admin] Overdue `approved` claims flagged on `/klaim`'s approved tab (the flag only, the strike itself is US-059 T-059.2) - `helpers/claim-format.ts:88-118` `claimOverdue`, `ClaimQueue.tsx:143-167`, server `now` from `klaim/page.tsx`. Browser "Lewat tenggat 3 hari" on the 4-day row, "Sisa 2 hari" on the fresh one. QA PASS
- [x] T-056.4 [qa] `approved → resolved → confirmed` in order. A `resolved` claim older than 3 days becomes `confirmed` once. Running the job twice changes nothing. No money moves - qa PASS, wallet_transaction 7 rows / 6,100,000 unchanged

**Shipped decision (2026-11-18):** `mvp-Q47`'s option (a) is what shipped. No refusal state exists: a refusal the farmer does not act on is the 3-day miss, so T-056.3 flags an `approved` claim past `approved_at + 3 days` and the strike is offered there (US-059 T-059.2). No `refused` column, no new enum value.

**Non-blocking notes from qa (2026-11-18):**
- **Documented deviation from the brief, not a defect:** `POST /vendor/claims/:id/resolve` with a member token and no `x-seller-id` answers **400** from Mercur's `ensureSellerMiddleware`, not 401 as the T-056.1a brief said. This is platform-wide `vendor` behaviour, not introduced by this story. Every authenticated resolve with a seller id behaves as the contract says (404/409/403).
- Known upstream base-ui `useId` attribute diff on some page loads. Not from our code, not blocking.
- Data left behind by qa: none - claim 0, strike 0, lot_report 0, wallet unchanged.

**Readiness 2026-11-17: ready (`todo`). Nothing blocks it.**
- AC1/AC4 are decided: D-038 gives the enum and the clock start (`approved_at` on both paths),
  D-027 the 3-day auto-confirm and the closed definition. No new claim state, no lot status
  change, no ledger, wallet or payout code is touched.
- **The job D-027 calls "existing" does not exist.** `src/jobs/` holds only `close-lots.ts`
  and `start-auctions.ts`. Neither looks at a claim. T-056.1b adds a new hourly job instead
  of folding into `close-lots.ts`: that job runs every minute against `lot.end_time`
  pressure, its `collectIds` is typed `lot | auction`, and its log line and its 12/12 spec
  are about closing lots. A 3-day deadline does not need a per-minute tick.
- **Suspended farm (D-054 literal, built that way):** resolving is neither paid nor shipped
  and D-054 says a suspended farm "can't ... do any other farmer action", so `resolve` starts
  with `validateSellerOpenStep` and a suspended farm gets 403. This is the same shape
  US-055 shipped before D-060 relaxed it. Flagged in the report as a likely follow-up, not
  a blocker (a decision is in force). The same reading makes a suspended farm unable to
  report a non-payer in US-058 T-058.1.
- **One question, non-blocking (`mvp-Q47`, raised in this run's report. The question table
  is edited elsewhere and is not touched here):** AC2's "or refusing an approved claim" has no
  state behind it - D-038's enum has no `refused` and adding one changes a decision. Built
  as option (a): a refusal that is not acted on is the 3-day miss, so T-056.3 flags an
  `approved` claim older than 3 days and nothing records a separate refusal. No column, so
  the answer can change the copy without a migration.
- AC3 needs no code: it is a policy statement (responsibility to the winner does not move
  to the courier).

**Every legal transition and every refusal (T-056.1a):**

| From to | Who | Route | Refused with |
|---|---|---|---|
| `approved → resolved` | farmer, own claim, farm `open` | `POST /vendor/claims/:id/resolve` | 404 unknown/another farm's. 403 any farm not `open` (pending, rejected, suspended, terminated). 409 `claim_not_approved` for any other status |
| `resolved → confirmed` | the lot's winner | `POST /store/won-lots/:id/claims/confirm` | 404 unknown or another customer's (no leak). 409 `claim_not_resolved` for any other status, incl. a second confirm |
| `resolved → confirmed` | the job, `resolved_at` + 3 days passed | - | only rows still `resolved`. The workflow re-checks under the lock |

Resolving after the 3-day deadline stays **allowed** (AC2 makes the farmer strike-eligible,
it does not block the fix). No lot status changes in this story: a lot stays at whatever
`delivered`/`claimed` state it held.

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | /vendor/claims/:id/resolve | **no** (T-056.1a) | no body to 200 `{ claim: ClaimDecisionRow & { resolved_at, confirmed_at } }`. 403/404/409 |
| POST | /store/won-lots/:id/claims/confirm | **no** (T-056.1a) | no body to 200 `{ claim: { id, lot_id, status: "confirmed", confirmed_at } }`. 404/409 |
| GET | /vendor/claims | yes | rows gain `resolved_at`, `confirmed_at` (ISO or null) |
| GET | /admin/claims?status=approved | yes | rows gain `approved_at`, `resolved_at`, `confirmed_at` (ISO or null) |

#### Briefs

```text
Story: US-056 (task T-056.1a)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: US-055 T-055.1a/1b (claim decision columns and routes), D-058 in force.

## Acceptance criteria
- AC1: The farmer has 3 days to refund directly or ship a replacement, then marks it done (`approved → resolved`). The winner confirms (`resolved → confirmed`). The 3 days start when the claim becomes `approved`, on both paths (D-038).
- AC2 (data half): the farmer's deadline is readable as `approved_at + 3 days`.

## Decisions in force
D-038: the enum is `open → approved | disputed`, `disputed → approved | rejected`,
`approved → resolved → confirmed`; `approved_at` starts the clock. D-027: the auto-confirm
(reaches `confirmed`) is T-056.1b's job, not this task. D-058: off-platform — this task
changes claim columns only, no wallet read, no ledger row, no payout. D-054 literal: the
resolve route keeps `validateSellerOpenStep` (a suspended farm gets 403), like US-055
shipped before D-060. D-055: Indonesian messages; apps key on status, never message
text (a 409 body is rewritten). CLAUDE.md §8: one workflow per transition, server clock
saved in the step, compensation restores exactly the changed columns.

## Build
- Claim model (src/modules/moderation/models/claim.ts): `resolved_at: model.dateTime().nullable()`,
  `confirmed_at: model.dateTime().nullable()`. Generate the migration
  (`bunx medusa db:generate moderation`).
- steps/claim.ts: `export const CLAIM_CONFIRM_WINDOW_MS = 3 * 24 * 60 * 60 * 1000` (one
  constant; T-056.1b and admin-koi's flag mirror it).
  - `getResolvableClaimStep({ seller_id, claim_id })`, read only, under the `claim:<id>`
    lock: missing or `claim.seller_id !== seller_id` → NOT_FOUND "Klaim tidak ditemukan.";
    `status !== "approved"` → CONFLICT "Klaim ini belum disetujui." code `claim_not_approved`.
  - `resolveClaimStep({ claim_id })`: set `status: "resolved"`, `resolved_at: new Date()`
    (server clock). Compensation restores the previous `status` and `resolved_at`.
  - `getConfirmableClaimStep({ claim_id, winner_customer_id? })`: missing, or
    `winner_customer_id` given and `!== claim.customer_id` → NOT_FOUND "Klaim tidak
    ditemukan." (no existence leak); `status !== "resolved"` → CONFLICT "Klaim ini belum
    ditandai selesai." code `claim_not_resolved`.
  - `confirmClaimStep({ claim_id })`: `status: "confirmed"`, `confirmed_at: new Date()`.
    Compensation restores `status` and `confirmed_at`. Same step serves T-056.1b's job,
    which passes no `winner_customer_id`.
- Workflows: src/workflows/resolve-claim.ts `{ seller_id, claim_id }` — lock →
  `validateSellerOpenStep` → guard → mutate → release (D-054 literal; same order as
  accept-claim.ts).
  src/workflows/confirm-claim.ts `{ claim_id, winner_customer_id? }` — lock → guard →
  mutate → release.
- Routes: src/api/vendor/claims/[id]/resolve/route.ts — body-less, strict empty body
  (paid/route.ts:24-31 shape), identity from `req.seller_context`, import
  "../../../../../types/seller-context", respond `toClaimDecisionRow(result)`.
  src/api/store/won-lots/[id]/claims/confirm/route.ts — body-less, identity from
  `req.auth_context.actor_id`, respond `{ claim: { id, lot_id, status, confirmed_at } }`.
- Row fields: `resolved_at`, `confirmed_at` on `ClaimDecisionRow` + `toClaimDecisionRow`
  and on `ClaimListRow` + `toClaimListRows` (vendor and admin share it); `approved_at` on
  `AdminClaimListRow` only (the admin mapper adds it from the same claim row). ISO or null.
- middlewares.ts: `POST /store/won-lots/:id/claims/confirm` →
  `authenticate("customer", ["bearer", "session"])`. No vendor entry (body-less, Mercur's
  `/vendor/*` catch-all authenticates and resolves `seller_context`).
- `bun run codegen`.

## Start from
- packages/api/src/workflows/accept-claim.ts (lock → guard → mutate → release)
- packages/api/src/workflows/steps/claim.ts (guard + compensation pair to copy)
- packages/api/src/api/store/won-lots/[id]/delivered/route.ts (store route, strict empty body)
- packages/api/src/api/vendor/claims/[id]/accept/route.ts (vendor response mapper)

## Do not touch
- apps/**; the open/dispute/approve/reject workflows' behaviour (only the shared row
  mappers); the lot model or `LOT_STATUSES`; money, wallet or ledger code; claim videos

## Spec (packages/api/integration-tests/http/claim-resolution.spec.ts)
Seed a `delivered` lot + claim through the module service (claims-read.spec.ts:134-199).
- resolve an `approved` claim → 200 `resolved`, `resolved_at` ≈ now, `confirmed_at` null;
  module read agrees
- resolve twice → 409; resolve on `open` / `disputed` / `rejected` / `confirmed` → 409,
  row unchanged; resolve a claim whose `approved_at` is 4 days old → 200 (the deadline does
  not block the fix)
- winner confirm → 200 `confirmed`, `confirmed_at` ≈ now; confirm again → 409; confirm on
  `approved` / `open` / `disputed` / `rejected` → 409, row unchanged
- confirm by another customer → 404 and unchanged; another farm resolves → 404;
  pending / rejected / terminated farm → 403 (validateSellerOpenStep); suspended farm → 403
  (D-054 literal, unchanged by D-060 which covers accept/dispute only)
- no member token / no `x-seller-id` → 401; no customer token on confirm → 401
- the lot row is untouched after both transitions (`status`, `winner_customer_id`,
  `final_price`); no `wallet_transaction` row written and both wallets' summed balances
  unchanged
- forced failure after the mutation → previous columns restored (compensation)
- serialised JSON of both 200s has no video key, no URL, no phone, no customer id

## Cross-cutting checklist
- [ ] Every mutation is a workflow step with compensation; timestamps from the server clock
- [ ] `validateSellerOpenStep` first in the resolve workflow (D-054 literal, as accept-claim.ts)
- [ ] PII: names only; never a customer id, phone, address, video key or URL (D-042/D-045/D-052)
- [ ] D-055: Indonesian messages; apps key on status/code; a 409 body is rewritten
- [ ] No money, no amount, no ledger row anywhere (D-058)
- [ ] Route file reading `req.seller_context` imports `.../types/seller-context`
- [ ] `bun run codegen`; `bun run tsc` clean in BOTH Koi apps

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list the generated claim resolve/confirm route names
cd packages/api && bun run test:integration:http -- claim-resolution → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (both routes, body, 200 shape, every error status +
code) + migration name + the two new row fields.
```

```text
Story: US-056 (task T-056.1b)   Release: mvp
Agent: backend   Expected: <=30 min
Starts after: T-056.1a (columns, `confirmClaimWorkflow`, `CLAIM_CONFIRM_WINDOW_MS`).

## Acceptance criteria
- AC4: If the winner doesn't confirm within 3 days of `resolved`, the existing scheduled job sets the claim to `confirmed` (D-027).

## Decisions in force
D-027 (3-day auto-confirm; this job is the "existing scheduled job" D-027 means — it does
not exist yet, so it is created here). D-058 (no money). CLAUDE.md §9 (jobs: fetch by
`{ id }`, run a workflow, be idempotent, batch large sets); §8 (no recomputation, server
clock in the step).

## Build
- src/jobs/confirm-claims.ts (copy close-lots.ts:15-39 pagination): `PAGE = 50`, collect
  ids first, filter `{ status: "resolved", resolved_at: { $lte: new Date(Date.now() -
  CLAIM_CONFIRM_WINDOW_MS) } }`, order `{ id: "ASC" }`, then run
  `confirmClaimWorkflow(container).run({ input: { claim_id: id } })` per id (no
  `winner_customer_id`). Per-id try/catch: one failure logged, the rest run. One summary
  log: `confirm-claims: found N, confirmed X, failed Y`.
- `export const config = { name: "confirm-claims", schedule: "0 * * * *" }`. Comment why
  hourly and why not `close-lots.ts` (3-day deadline; a different domain and log line).
- No route, so no codegen.

## Start from
- packages/api/src/jobs/close-lots.ts (collect-then-process, per-id try/catch, summary log)
- packages/api/src/workflows/confirm-claim.ts (T-056.1a)

## Do not touch
- apps/**; close-lots.ts / start-auctions.ts; the claim model (T-056.1a added the columns)

## Spec (packages/api/integration-tests/http/confirm-claims-job.spec.ts)
Seed `resolved` claims through the module service with explicit `resolved_at`.
- one `resolved_at` = now − 3 days − 1 h and one = now − 3 days + 1 h → run the job →
  the old one is `confirmed` with `confirmed_at` set, the young one untouched
- run the same job again → second run finds 0 and changes nothing (idempotent)
- a `resolved` claim with `resolved_at` in the future → untouched
- a forced failure inside the workflow for one row (farmer-auctions.spec.ts:18-34 pattern)
  → logged, the other rows still confirm
- no `wallet_transaction` row and no amount field appears anywhere

## Cross-cutting checklist
- [ ] Job fetches ids then processes each by `{ id }`; no unbounded read
- [ ] Idempotent: the filter plus the workflow's `status === "resolved"` re-check under the
      `claim:<id>` lock; a re-run or overlapping tick changes nothing
- [ ] Batched (PAGE 50); one failure does not stop the batch
- [ ] No money, no ledger row (D-058); no lot status change
- [ ] No route change → no codegen; `bun run tsc` clean in BOTH Koi apps

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run test:integration:http -- confirm-claims-job → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + the job's file, schedule and log line.
```

```text
Story: US-056 (task T-056.2a)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=35 min
Starts after: T-056.1a and its codegen. May run parallel with T-056.2b.

## Acceptance criteria
- AC1 (farmer half): the farmer marks an approved claim done, `approved → resolved`.

## Decisions in force
D-038 (only `approved` offers this action), D-058 (off-platform: no amount, no "refund
processed" copy — the farmer says the direct refund or replacement is done), D-055 (409
body rewritten → the app writes its own copy; key on status), D-052 (no phone/address on
this surface).

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /vendor/claims | yes | rows gain `resolved_at`, `confirmed_at` (T-056.1a) |
| POST | /vendor/claims/:id/resolve | no → T-056.1a, first | no body → 200 `{ claim: { id, lot_id, status: "resolved", approved_at, resolved_at, confirmed_at, decision_reason } }`; 403 `seller_terminated`; 404; 409 |

## Build (one surface: the claim block on a sold-lot row)
- src/lib/data/claims.ts: `resolveClaim(id)` beside `acceptClaim`/`disputeClaim`, same
  result type and `vendorHeaders()`; `revalidatePath(ROUTES.farmSold)` on success.
- src/lib/helpers/farm-claim.ts (+ .test.ts): `claimResolutionFailure({ status, code,
  message })` → 409 "Klaim sudah berubah. Halaman diperbarui." (refresh), 404 "Klaim tidak
  ditemukan." (refresh), 403 the server's Indonesian message, else the server's message.
- SoldLotsPage ClaimBlock (SoldLotsPage.tsx:193-213): when `claim.status === 'approved'`
  draw one button "Tandai klaim selesai" (client component beside `ClaimDecision.tsx`,
  same `confirm` → busy → toast → `router.refresh()` shape). Confirm copy names the remedy,
  e.g. "Sudah mengembalikan dana / mengirim ikan pengganti? Klaim akan ditutup dan pemenang
  mengonfirmasi." Every other status renders exactly as today. No amount, no money wording.
- `VendorClaim` type gains `resolved_at: string | null; confirmed_at: string | null`.

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/components/ClaimDecision.tsx
- apps/storefront-koi/src/lib/data/claims.ts (decideClaim)
- apps/storefront-koi/src/lib/helpers/farm-claim.ts

## Do not touch
- packages/api; apps/admin-koi; WonLotsPage; the claim form or the video block

## Cross-cutting checklist
- [ ] D-055: 409/404 copy is the app's own; never key on message text
- [ ] PII unchanged: names only, no phone/address (D-042/D-052)
- [ ] No money, amount, ledger or "refund completed" text (D-058)
- [ ] UI task: render check on the changed route, one submit (render-check skill)
- [ ] `bun run check` clean; no raw `fetch`, no new route

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check (/akun/kebun/terjual as sakura.koi.farm@koi.dev, one seeded `approved`
claim): button only on that claim, submit → row reads "Menunggu konfirmasi" → clean;
screenshot path reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-056 (task T-056.2b)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=30 min
Starts after: T-056.1a and its codegen. May run parallel with T-056.2a.

## Acceptance criteria
- AC1 (winner half): the winner confirms, `resolved → confirmed`.

## Decisions in force
D-038 (only `resolved` offers confirm), D-058 (nothing moves on the platform), D-055 (409
→ the app's own copy; key on status). One surface: the won-lot row; the lot page's claim
line stays read-only (do not add a second confirm button).

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/won-lots | yes | rows carry `claim: { id, status, remedy, opened_at }` (unchanged) |
| POST | /store/won-lots/:id/claims/confirm | no → T-056.1a, first | no body → 200 `{ claim: { id, lot_id, status: "confirmed", confirmed_at } }`; 404; 409 |

## Build (one surface: the won-lot row on `/akun/menang`)
- src/lib/data/lots.ts: `confirmClaim(lotId)` beside the claim POST (:310), customer
  headers as there; `revalidatePath(ROUTES.wonLots)` on success; return
  `{ success } | { message, code, status }`.
- WonLotsPage.tsx claim block (:155-170): when `lot.claim?.status === 'resolved'` show
  "Konfirmasi klaim selesai" (small client component copied from `MarkPaid.tsx`: confirm →
  busy → toast → `router.refresh()`; 409 → "Klaim sudah dikonfirmasi. Halaman diperbarui."
  + refresh; 404 → "Klaim tidak ditemukan." + refresh; else the server message). Other
  statuses unchanged: the existing status line plus the open-claim link.
- No money, no amount, no phone/address (D-052, D-058).

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/components/MarkPaid.tsx
- apps/storefront-koi/src/components/sections/AccountPage/WonLotsPage.tsx:150-175
- apps/storefront-koi/src/lib/data/lots.ts:295-330 (the claim server action)

## Do not touch
- packages/api; apps/admin-koi; SoldLotsPage; the lot detail page's won panel; the claim form

## Cross-cutting checklist
- [ ] D-055: 409/404 copy is the app's own
- [ ] PII unchanged: no farmer phone, no address change (D-052)
- [ ] No money text or amount (D-058)
- [ ] UI task: render check on `/akun/menang`, one confirm (render-check skill)
- [ ] `bun run check` clean; no raw `fetch`

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check (/akun/menang as a seeded winner whose claim is `resolved`): button present,
submit → status reads "Selesai" → clean; screenshot path reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-056 (task T-056.3)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=35 min
Starts after: T-056.1a (admin row carries `approved_at`).

## Acceptance criteria
- AC2 (visibility half): a farmer who misses the 3 days is visible to the admin as overdue.
  The strike itself is US-059 T-059.2 — do not add a strike action here.

## Decisions in force
D-038/D-027 (3 days from `approved_at`), D-002 (this app only), D-055 (Indonesian copy),
admin-koi rule (a punishing action needs a written reason — that action is US-059's, so
this screen is read-only). `mvp-Q47` (US-056): D-038 has no "refused" state, so only the missed
deadline is flagged.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /admin/claims?status=approved | yes | rows gain `approved_at`, `resolved_at`, `confirmed_at` (T-056.1a) |

## Build (one surface: the approved tab of `/klaim`)
- src/lib/helpers/claim-format.ts (+ .test.ts): `claimOverdue(approvedAt, now)` →
  `{ overdue: boolean; label: string }`, 72 h window (mirror `CLAIM_CONFIRM_WINDOW_MS`),
  label "Lewat tenggat 3 hari" or "Sisa 2 hari 4 jam"; unknown/null date → not overdue,
  empty label.
- src/lib/data/claims.ts: extend `AdminClaim` with `approved_at: string | null`
  (`resolved_at`/`confirmed_at` optional if the decided list shows them).
- ClaimQueue.tsx approved tab row: draw `approved_at` in Jakarta time and, when
  `claimOverdue(...)`, an `attention` Badge with the label. No new route, no new nav item,
  no strike button, no money text.

## Start from
- apps/admin-koi/src/lib/helpers/claim-format.ts
- apps/admin-koi/src/components/ClaimQueue.tsx (decided row)
- apps/admin-koi/src/components/TopupQueue.tsx:246-364 (badge/timestamp row shape)

## Do not touch
- packages/api; apps/storefront-koi; the disputed tab and its decision forms

## Cross-cutting checklist
- [ ] D-002: this app only; the page keeps `requireAdmin(ROUTES.claims)`
- [ ] PII: names only — no phone, address, customer id (D-042/D-045)
- [ ] D-055: Indonesian copy
- [ ] No strike action, no money text (US-059 owns the strike; D-058 no money)
- [ ] UI task: render check on `/klaim` with one 4-day-old and one fresh approved claim
- [ ] `bun run check` clean

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (http://127.0.0.1:3002/klaim as admin@koi.dev, two seeded `approved` claims,
`approved_at` 4 days apart set with psql): the older row shows the overdue badge, the
fresh one does not → clean; screenshot path reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-056 (task T-056.4)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify AC1–AC4. AC3 is policy (no code) — say so rather than inventing a test.
Decisions: D-027, D-038, D-054, D-058, D-060, D-055, D-042/D-045/D-052.
Code under test: packages/api/src/workflows/{resolve-claim,confirm-claim}.ts,
src/workflows/steps/claim.ts, src/jobs/confirm-claims.ts,
src/api/vendor/claims/[id]/resolve/route.ts,
src/api/store/won-lots/[id]/claims/confirm/route.ts, the three row mappers, and the two
screens + `/klaim`.
Commands (alone): bun run test:integration:http -- claim-resolution; then --
confirm-claims-job. Then bun run check in both Koi apps.
Seeding: lot + claim through the module service (claims-read.spec.ts:134-199); for the
browser set `approved_at`/`resolved_at` with psql (never a test route).
Browser (render-check): farmer resolves on /akun/kebun/terjual → row reads
"Menunggu konfirmasi"; winner confirms on /akun/menang → "Selesai"; admin sees the overdue
badge on the 4-day-old approved claim and not on the fresh one.
Watch for: a skipped transition (`approved → confirmed` in one call) or a repeat returning
200; `resolved_at` set on a non-resolution; `confirmed_at` from the job on a row that was
not `resolved`; a second job run changing anything; any `wallet_transaction` row, amount
field or money text (D-058); a lot `status`/`winner_customer_id`/`final_price` change;
another farm resolving or another customer confirming and getting anything but 404;
a suspended farm resolving (403, D-054 literal; if D-060 is extended to resolve, this
becomes 200 — say which the code does rather than failing it).
Do not change app code. Report PASS/FAIL per AC with file:line and command output; bugs
with repro and expected/actual.
```

**Coverage:** AC1 to T-056.1a/.2a/.2b. AC2 to T-056.1a (data) + T-056.3 (flag), the strike
itself US-059 T-059.2. AC3 to no code (policy). AC4 to T-056.1b/.1a. Plan "Dead-on-arrival
claims 4-6" and "Claim statuses (D-027, D-038)" stay covered by US-054, US-055, US-056,
US-061.

### US-057 Winner rates the farmer - `done (evidence: packages/api/integration-tests/http/lot-ratings.spec.ts 17/17 incl. qa's 300-char boundary case; won-lots.spec.ts 12/12 regression twice; packages/api/src/workflows/steps/farmer-rating.ts:8,37-43 (window shipped|delivered|claimed), :33 (winner-only 404), :74-79 (409 rating_exists, DB unique index); packages/api/src/modules/moderation/models/farmer-rating.ts (unique lot_id + stars/comment checks); packages/api/src/modules/moderation/migrations/Migration20261118092043.ts:7,9 (unique index confirmed in DB); packages/api/src/api/store/ratings/route.ts:38-39,45-50,63,79-84,100-110 (one-decimal average, default 10, newest first, first-name-only raters); packages/api/src/api/store/ratings/validators.ts:8 (limit 10/50); packages/api/src/api/store/won-lots/route.ts:242-246,296 and [id]/route.ts:50 (`rating` on both reads); apps/storefront-koi/src/components/sections/AccountPage/components/RateFarmer.tsx; apps/storefront-koi/src/components/sections/PartnerPage/components/Partner.tsx:169-215 (average, count, no block when none); unit 25/25, packages/api tsc clean, storefront check 240/240, admin-koi check 53/53, helper tests 13/13; browser "4,6 · 5 penilaian", first names only, rate-then-read-only; qa PASS after fix round 1)`
**Accepted 2026-11-18.** qa PASS on AC1 to AC2 after one fix round. Fix round 1:
(1) `farmer-rating.ts:40-49` no longer keys on `code` - every 409 becomes
"Status lot sudah berubah. Halaman diperbarui." plus a refresh, and the dead
`lot_not_shipped` branch was deleted, the spec rewritten around
`invalid_state_error` (Medusa rewrites 409 bodies). (2) ratings paging is now
default 10 / max 50 (`validators.ts:8`, `middlewares.ts:356`, `ratings/route.ts:45`)
with spec cases `?limit=51` to 400 and default limit 10. Not verified by design:
concurrent ratings (DB unique index only) and a banned winner rating (no ban
guard in the rating path, consistent with US-059 AC2).
**mvp-Q48 recorded as the shipped rule (2026-11-18):** a winner may rate on
`shipped`, `delivered` or `claimed` ("once shipped or later"), and the comment is
optional, <= 300 characters. The owner may still choose option (b) - exactly
`shipped` and a required comment - with no migration.
**Status confirmed 2026-11-17:** unchanged by D-058/D-059/D-060/D-061. Built for
Epic 5, after the paid loop.
**Depends on:** US-092 (masking on the public farm page) - satisfied for this
story by returning a display name only (see below). US-092's own encryption
tasks stay open and do not wait on this story.
As a **winner**, I want to rate the farmer after shipping so that other buyers
can judge farms. *(Plan: Ratings)*
- AC1: Available once the lot is `shipped`: 1-5 stars and a comment, once per lot.
- AC2: Ratings show on the farm's page (`mitra/[handle]`).
**PII (D-039):** anything this story shows about the rater beyond a display name (phone, NIK) is masked, because `mitra/[handle]` is a public page. US-092 delivers it.

**Readiness 2026-11-18: built and accepted (`done`).** One new question was
raised and pinned as the build default (`mvp-Q48`). It did not block.
- **The US-092 dependency is satisfied by narrowing the row.** The story needed
  US-092 only to mask whatever the rating shows about the rater. This story
  returns a display name only - the rater's `first_name`, derived at read time,
  and never a customer id, phone, NIK or email. US-092 T-092.2's response
  middleware already masks every `seller`/`sellers` value on `/store/*`
  (`api/utils/mask-response.ts:106-155`), and `mitra/[handle]`'s seller read is
  `GET /store/sellers`. Nothing here waits on US-092's encryption.
- No money: a rating writes no ledger row and moves nothing (D-058's scope is
  the sale. A rating is not a fee).

**What the rating is, pinned:**

| Question | Answer | Source |
|---|---|---|
| Who may rate | the lot's `winner_customer_id` only. Any other caller gets 404 (no existence leak) | AC1. US-051's own-lots scoping |
| Which lot statuses | `shipped`, `delivered`, `claimed` - "once shipped or later". `open`/`unsold`/`won`/`paid`/`cancelled` to 409 `lot_not_shipped` | AC1 ("once the lot is `shipped`"). Interpretation pinned as `mvp-Q48` default |
| One per lot | unique index on `farmer_rating.lot_id`. A second POST to 409 `rating_exists`, no second row | AC1 ("once per lot") |
| Score | 1-5 whole stars, required. Comment optional, <= 300 characters (the existing review sheet's limit) | AC1. `components/sections/AccountPage/components/ReviewForm.tsx` |
| Farmer reply | none in the MVP - no reply column, no route, no button | plan "Ratings" says only "1-5 stars and a comment" |
| Farmer sees | the same public list on their own farm page. No separate Farmer-area ratings screen in this story | plan "Ratings". Story has two tasks only |
| What the farm page shows | average to one decimal + count + the latest 6 (stars, comment, rater first name, date). No ratings to the whole block is hidden, never "0,0" | AC2. `lib/adapters/seller.ts:11-15` (no invented zeroes) |
| Rater name | first name only, from `customer.first_name`, at read time. No mask characters, no id | story's PII line ("beyond a display name") |
| Banned winner | may still rate - AC2 of US-059 blocks only join, bid and auction creation | US-059 AC2 |

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | /store/won-lots/:id/rating | **no** (T-057.1) | body `{ stars: 1..5, comment?: string ≤300 }` to 201 `{ rating: { id, lot_id, stars, comment, created_at } }`. 400 bad body. 401 no token. 404 unknown lot or not the caller's win (`"Lot tidak ditemukan."`). 409 `lot_not_shipped` / `rating_exists` |
| GET | /store/won-lots and /store/won-lots/:id | yes | rows gain `rating: { id, stars, comment, created_at } \| null` (T-057.1) |
| GET | /store/ratings?seller_id=:id | **no** (T-057.1b) | `{ average: number \| null, count, ratings: [{ id, stars, comment, created_at, rater: { name } }], limit, offset }`. 404 unknown or non-`open` seller (`"Mitra tidak ditemukan."`) |

- [x] T-057.1 [backend] `farmer_rating` model + `rateFarmerWorkflow` + `POST /store/won-lots/:id/rating` + `rating` on the won-lot rows
- [x] T-057.1b [backend] `GET /store/ratings` aggregate for the public farm page
- [x] T-057.2 [storefront] Rating sheet on a `shipped`+ won lot
- [x] T-057.3 [storefront] Ratings block on `mitra/[handle]`
- [x] T-057.4 [qa] Once per lot. Only the winner. Only at/after `shipped`. Nothing PII in the payload

#### Briefs

```text
Story: US-057 (task T-057.1)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria
- AC1: Available once the lot is `shipped`: 1–5 stars and a comment, once per lot.

## Decisions in force
D-058: a rating moves no money — no wallet read, no ledger row, no payout.
D-055: Indonesian messages; the app keys on `code`/status, never message text.
D-042/D-045: the row returns no customer id, phone, NIK or email; the rater is a
first name only. D-039 stands (name is the permitted display value).
CLAUDE.md §8: one workflow with compensation; one row per lot enforced by the DB.

## Build
- Model src/modules/moderation/models/farmer-rating.ts:
  `FarmerRating { id: model.id({ prefix: "frat" }).primaryKey(), lot_id: text,
  customer_id: text, seller_id: text, stars: model.number(), comment: text().nullable() }`.
  Unique index `{ on: ["lot_id"], unique: true }`, indexes `{ on: ["seller_id", "created_at"] }`.
  Soft references only (§9). Add `FarmerRating` to the `MedusaService({...})`
  call in modules/moderation/service.ts (keep every model already listed);
  migration `bunx medusa db:generate moderation`.
- Guard step `getRateableLotStep({ lot_id, customer_id })`, read only, under the
  `lot:<id>` lock: `query.graph` lot fields `id, status, winner_customer_id,
  auction.seller_id`. Missing lot, or `winner_customer_id !== customer_id` →
  NOT_FOUND "Lot tidak ditemukan." (no existence leak). `status` not in
  `["shipped","delivered","claimed"]` → CONFLICT "Lot ini belum dikirim, jadi
  belum bisa dinilai." code `lot_not_shipped`. Returns `seller_id`.
- Insert step `createFarmerRatingStep`: `createFarmerRatings([...])`; catch
  `code === "23505"` → CONFLICT "Anda sudah menilai lot ini." code
  `rating_exists` (copy `createClaimStep`, steps/claim.ts:321-347). Compensation
  deletes the row.
- Workflow src/workflows/rate-farmer.ts `{ lot_id, customer_id, stars, comment }`:
  lock `lot:<id>` → guard → insert → release; return the row.
- Route src/api/store/won-lots/[id]/rating/route.ts: identity from
  `req.auth_context.actor_id`; 201 `{ rating: { id, lot_id, stars, comment,
  created_at } }`. Strict body via zod, imported from a new
  api/store/won-lots/[id]/rating/validators.ts.
- Won-lot read: in api/store/won-lots/route.ts `readWonLotExtras`, add the
  caller's ratings for the page's lot ids to the one batched query (same shape as
  the existing claim read, :207-225) and map `rating: {...} | null` into
  `WonLot`/`toWonLot`; the `:id` route reads the same extras.
- middlewares.ts: `{ method: ["POST"], matcher: "/store/won-lots/:id/rating",
  middlewares: [authenticate("customer", ["bearer","session"]),
  validateAndTransformBody(StoreRateLot)] }`. `bun run codegen`.

## Start from
- packages/api/src/workflows/open-claim.ts (lock, guard, insert, 23505, compensation)
- packages/api/src/workflows/steps/claim.ts:321-347 (unique-race 409)
- packages/api/src/api/store/won-lots/route.ts:190-260 (batched extras, the
  `claim` field added the same way)

## Do not touch
- apps/**; the claim model/workflows; any auction, lot or wallet code; US-059/060/061

## Spec (packages/api/integration-tests/http/lot-rating.spec.ts)
Seed a closed lot per case through the module service (winner = the test customer).
- `shipped` + stars 5 + comment → 201, row saved; module read agrees
- second POST → 409 `rating_exists`, still one row
- `delivered` and `claimed` → 201 (the pinned window)
- `open` / `unsold` / `won` / `paid` / `cancelled` → 409 `lot_not_shipped`, no row
- another customer's lot (not the winner) → 404, no row; unknown id → 404
- stars 0, 6, 2.5, or a missing `stars` → 400; 301-character comment → 400; strict body
- no customer token → 401
- `GET /store/won-lots` then carries `rating` on that row and null on another
- forced failure after the insert → row deleted (compensation)
- serialised JSON has no customer id, phone, email, NIK or address

## Cross-cutting checklist
- [ ] PII: first name only, no id/phone/email/NIK anywhere (D-042/D-045); self
      customer fields stay as they are
- [ ] D-055: the two 409 codes and the 404 message in Indonesian
- [ ] No money, no ledger row, no payout (D-058)
- [ ] One mutation per step with compensation; timestamps from the server
- [ ] `bun run codegen`; `bun run tsc` clean in BOTH Koi apps

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list the generated rating route name
cd packages/api && bun run test:integration:http -- lot-rating → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (route, body, 201 shape, every error) +
migration name + the won-lot `rating` field.
```

```text
Story: US-057 (task T-057.1b)   Release: mvp
Agent: backend   Expected: <=30 min
Starts after: T-057.1 (model and rows).

## Acceptance criteria
- AC2: Ratings show on the farm's page (`mitra/[handle]`).

## Decisions in force
D-042/D-045: rater first name only; no customer id, phone or email.
D-046/D-061: a suspended farm is not public; `GET /store/sellers` returns only
`open` sellers, so a non-open seller is 404 here too. D-055: Indonesian messages.

## Build
- src/api/store/ratings/validators.ts: `StoreGetRatingsParams` — `seller_id`
  (required string), `limit` default 10 max 50, `offset` default 0.
- src/api/store/ratings/route.ts (public: publishable key, no customer token):
  1. read the seller `{ id, status }` by id; missing or `status !== "open"` →
     NOT_FOUND "Mitra tidak ditemukan."
  2. `query.graph` `farmer_rating` fields `id, stars, comment, created_at,
     customer_id`, filters `{ seller_id }`, order `created_at DESC`, paged.
  3. one batched customer read for the page's `customer_id`s →
     `customer.first_name` only.
  4. `average`: mean of all the seller's ratings to one decimal
     (`Math.round(sum/count*10)/10`), null when count is 0; `count` from
     `metadata.count`.
  5. `{ average, count, ratings: [{ id, stars, comment, created_at,
     rater: { name } }], limit, offset }`. Never select phone, email, NIK or the
     customer id into the response.
- middlewares.ts: `{ method: ["GET"], matcher: "/store/ratings", middlewares:
  [validateAndTransformQuery(StoreGetRatingsParams, { defaults: [], isList: true,
  defaultLimit: 10 })] }`. `bun run codegen`.

## Start from
- packages/api/src/api/store/lots/route.ts (public read, paged, batched joins)
- packages/api/src/api/vendor/claims/route.ts:47-67 (`winnersById`, the same
  name-only batched read)

## Do not touch
- apps/**; Mercur's `/store/sellers*`; the rating write (T-057.1)

## Spec (append to packages/api/integration-tests/http/lot-rating.spec.ts)
- three ratings on seller A, one on seller B → A returns count 3, its average,
  newest first; B's row absent
- zero ratings → `average: null`, `count: 0`, `ratings: []`
- unknown seller id and a `suspended` seller → 404 "Mitra tidak ditemukan."
- `limit`/`offset` page correctly; `limit` > 50 → 400
- serialised JSON has no customer id, phone, email or NIK

## Cross-cutting checklist
- [ ] PII: first name only (D-042/D-045)
- [ ] D-055: the 404 message in Indonesian
- [ ] Read only: no workflow needed, no writes
- [ ] `bun run codegen`; `bun run tsc` clean in BOTH Koi apps

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list the generated ratings route name
cd packages/api && bun run test:integration:http -- lot-rating → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (query, 200 shape, 404) + the average rule.
```

```text
Story: US-057 (task T-057.2)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=40 min
Starts after: T-057.1 and its codegen.

## Acceptance criteria
- AC1 (winner half): the winner can rate a `shipped` lot, once.

## Decisions in force
D-055: a 409 body is rewritten by Medusa, so the app writes its own copy and
keys on status/code. D-042/D-045: nothing about the rater leaves the form.
D-058: no money text anywhere on this screen.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/won-lots | yes | rows gain `rating: { id, stars, comment, created_at } \| null` (T-057.1) |
| POST | /store/won-lots/:id/rating | no → T-057.1, first | `{ stars, comment? }` → 201 `{ rating }`; 404; 409 `lot_not_shipped` / `rating_exists` |
| GET | /store/ratings?seller_id= | no → T-057.1b | used by T-057.3 only |

## Build (one surface: a won-lot row on `/akun/menang`)
- src/lib/helpers/lot-rating.ts (+ .test.ts): `canRateLot({ status, rating })` →
  `{ show: boolean }` (status in `shipped|delivered|claimed`, no `rating` yet);
  `ratingFailureInfo({ status, code, message })` → 409 `rating_exists`
  "Lot ini sudah dinilai. Halaman diperbarui." (refresh); 409 `lot_not_shipped`
  "Lot ini belum dikirim, jadi belum bisa dinilai." (refresh); 404
  "Lot ini tidak ditemukan." (refresh); else the server's message.
- src/lib/data/lots.ts: `rateLot(id, { stars, comment })` beside the delivered
  action, same result shape and `revalidatePath(ROUTES.wonLots)`; extend the
  `WonLot` type with `rating`.
- src/components/sections/AccountPage/components/RateFarmer.tsx: client sheet
  copied from `ReviewForm.tsx` (StarsInput via `Controller`, bare textarea ≤300,
  zod schema with 1–5 required). Submit → toast "Terima kasih, penilaian
  terkirim." → `router.refresh()`. Busy state on the button.
- WonLotsPage.tsx row: when `canRateLot(...).show` draw "Nilai kebun"; when
  `rating` exists draw `Sudah dinilai — ★{stars}` and no button. Never show a
  button on `won`/`paid`.

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/components/ReviewForm.tsx
- apps/storefront-koi/src/components/sections/AccountPage/WonLotsPage.tsx:100-200
- apps/storefront-koi/src/lib/helpers/review-subjects.test.ts (test style)

## Do not touch
- packages/api; apps/admin-koi; the claim block; `ReviewForm` itself

## Cross-cutting checklist
- [ ] D-055: 409/404 copy is the app's own; never key on message text
- [ ] No PII in the form; no money text (D-058)
- [ ] Uses `@koi/ui` + existing atoms; no raw `fetch`
- [ ] UI task: render check on `/akun/menang`, one submit (render-check skill)
- [ ] `bun run check` clean

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check (/akun/menang as a seeded winner with one `shipped` lot, one
`delivered` lot already rated, one `won` lot — psql): button only on `shipped`
and unrated; submit → "Sudah dinilai — ★5"; a second submit path is not offered
→ clean; screenshot path reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-057 (task T-057.3)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=35 min
Starts after: T-057.1b and its codegen.

## Acceptance criteria
- AC2: Ratings show on the farm's page (`mitra/[handle]`).

## Decisions in force
D-042/D-045: the rater is a first name from the server; nothing else.
D-046/D-061: the page already 404s a non-public seller — keep that path.
`lib/adapters/seller.ts:11-15`: never invent zeroes; hide the block instead.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /store/sellers | yes | the page's existing seller read, unchanged |
| GET | /store/ratings?seller_id=:id | no → T-057.1b | `{ average, count, ratings: [{ id, stars, comment, created_at, rater: { name } }] }`; 404 |

## Build (one surface: the identity band's reviews block)
- src/lib/data/ratings.ts: `listSellerRatings(sellerId, limit = 6)` in the same
  shape as the other public reads; a failure returns `{ average: null, count: 0,
  ratings: [] }` so the page still renders.
- PartnerPage.tsx: one extra parallel read; pass `ratings` to `Partner`.
- components/PartnerPage/components/Partner.tsx: below the identity band, a
  "Penilaian" block drawn only when `count > 0`: `{average formatted id-ID} ·
  {count} penilaian`, then each of the latest 6 as stars (`<Stars value>`),
  first name, `formatAgo(created_at)`, and the comment as text (never HTML).
- No star block on the directory cards; no pagination in this task.

## Start from
- apps/storefront-koi/src/components/sections/PartnerPage/components/Partner.tsx
- apps/storefront-koi/src/components/atoms/Stars/Stars.tsx
- apps/storefront-koi/src/lib/helpers/format-ago.ts

## Do not touch
- packages/api; apps/admin-koi; the shelf/pagination; the seller adapter

## Cross-cutting checklist
- [ ] No PII beyond the server's first name; never print an id (D-042/D-045)
- [ ] Nothing rendered as HTML (`dangerouslySetInnerHTML` is banned here)
- [ ] Empty/error state hides the block (no "0,0", no layout hole)
- [ ] UI task: render check on `/mitra/<handle>` for a rated and an unrated farm
- [ ] `bun run check` clean; no raw `fetch`

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check (/mitra/sakura-koi-farm with 3 seeded ratings; one unrated farm):
average and count, three rows, comments as text; unrated farm shows no block,
no "NaN"/"undefined" → clean; screenshot path reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-057 (task T-057.4)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify AC1–AC2. Decisions: D-042/D-045, D-055, D-058. Code under test:
src/modules/moderation/models/farmer-rating.ts, workflows/rate-farmer.ts,
steps/farmer-rating.ts, api/store/won-lots/[id]/rating/route.ts,
api/store/ratings/route.ts, the two screens.
Commands (alone): bun run test:integration:http -- lot-rating. Then bun run
check in storefront-koi.
Seeding: lots and ratings through the module service; the browser's `shipped`
lot state with psql.
Browser (render-check): winner rates on /akun/menang; the farm page shows the
rating with the rater's first name only.
Watch for: a rating from anyone but the winner (must be 404); a rating on `won`
or `paid` (409); a second rating creating a second row; stars outside 1–5
accepted; a comment over 300 stored; any customer id, phone, email or NIK in a
payload or the page source; any money/ledger row; an invented "0,0" average.
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

**Coverage:** AC1 to T-057.1, T-057.2, T-057.4. AC2 to T-057.1b, T-057.3,
T-057.4. Plan "Ratings" is fully covered. `mvp-Q48` (window, comment
requiredness) is non-blocking. The defaults above are what the briefs build.

### US-058 Farmer reports a winner who didn't pay - `done (evidence: packages/api/integration-tests/http/lot-reports.spec.ts 17/17 (US-058 cases; qa's 18th run was US-059's strike case, which ships with US-059) (deadline 409, non-`won` 409, won without closed_at 409, second report 409 one row, other farm 404, 401 anonymous, pending/suspended/terminated 403, non-empty body 400, compensation deletes the row, lot byte-identical after the report, 0 wallet rows, no second-bidder field); packages/api/src/workflows/report-unpaid-lot.ts; packages/api/src/workflows/steps/lot-report.ts; packages/api/src/api/vendor/sold-lots/[id]/report/route.ts; packages/api/src/api/admin/reports/route.ts (default `open`, `?status=open`, `?winner_id` all-time, paging, 401, names only). apps/admin-koi/src/app/(app)/laporan/page.tsx + ReportQueue.tsx (Asia/Jakarta dates, read-only, empty state, nav entry, signed-out redirect). QA PASS fix round 1)
**D-058 sets the deadline.** The winner pays the farmer directly, off-platform,
within 1x24 h of the lot closing, so the deadline is `closed_at` + 24 h (the same
`pay_by` the winner's won-lot rows show, `store/won-lots/route.ts:102,136`). The
2026-11-16 escrow note is void: there is no invoice expiry, and the farmer reports
once that deadline passes.
As a **farmer**, I want to report a winner who didn't pay within 1x24 h so that
admin can act. *(Plan: Winner doesn't pay, D-026, D-058)*
**Superseded in part by D-079 (2026-11-25).** The farmer can no longer create a
report: the admin raises non-payment from the overdue `won` list in admin-koi and
gives the strike there. The route and the Farm area control are removed by
US-108 T-108.7. Existing `lot_report` rows stay (append-only). AC1 below records
what this story built. AC2 stands. The report's own gates and specs are unchanged
until T-108.7 removes the route.
- AC1: The farmer can report after the deadline. The admin reviews it and may give a strike.
- AC2: Any offer to the second-highest bidder is fully off-platform. The platform records nothing about it and never reassigns the lot. Winner and final price stay as saved at close (D-026).
- [x] T-058.1 [backend] `lot_report` model (one per lot) + `reportUnpaidLotWorkflow` + `POST /vendor/sold-lots/:id/report` + `pay_by`/`unpaid` on the sold-lot row
- [x] T-058.2 [storefront] "Laporkan belum dibayar" on a `won` sold lot once the deadline passes
- [x] T-058.3 [backend] `GET /admin/reports` (queue by status, per-winner by `winner_id`), names only
- [x] T-058.4 [admin] `/laporan` queue (read-only, the strike is US-059 T-059.2)
- [x] T-058.4b [admin] `/pengguna` "Laporan belum dibayar" tab - built as US-070 T-070.2c's Laporan tab (`apps/admin-koi/src/components/AccountTabs.tsx:24,37-47`, `lib/data/accounts.ts:139` `listUserReports`). Label shows `count` and the "Menampilkan N dari M" cap *(ticked 2026-11-20 at US-070 acceptance)*
- [x] T-058.5 [qa] The deadline gates the report. A second report is refused. The lot never changes. Nothing about a second bidder is stored or shown

**Accepted 2026-11-18 (qa PASS, fix round 1).** AC2 checked against the DB:
after a report the lot row is byte-identical (status `won`, same winner, same
`final_price`, same `updated_at`), `lot_report` holds one row and
`wallet_transaction` none. No second-bidder field exists in `packages/api` or
either app. The `/pengguna` tab from T-058.4 was not built (it was optional in
the brief). `/laporan` carries the queue, and `T-058.4b` tracks the tab inside
US-070.

**Readiness 2026-11-17: ready (`todo`). Nothing blocks it, and no new question.**
- The deadline source is decided and already in the tree: `lot.closed_at` (US-050) + 24 h,
  the same `PAY_WINDOW_MS` the winner's row uses. No setting, no new column for it.
- D-026/D-037 fix what a report is: a record, never a lot change. D-027/D-038 govern only
  claims. A lot report adds no claim state.
- US-056's non-blocking `mvp-Q47` does not touch this story.

**What the report needs, pinned:**

| Question | Answer | Source |
|---|---|---|
| Which lot statuses qualify | `won` only. `paid`/`shipped`/`delivered`/`claimed` to 409 (the farmer was paid). `open`/`unsold`/`cancelled` to 409 (no winner) | D-058's `won → paid`. Plan "Lot lifecycle" |
| The deadline source | `closed_at` + 24 h, one shared constant, compared on the server. The app only mirrors it to hide the button | D-058. `store/won-lots/route.ts:102` |
| Does a report change the lot? | **No.** `status` stays `won`. `winner_customer_id` and `final_price` untouched. The lot is never reassigned, and no second-bidder offer is recorded | D-026 (AC2). CLAUDE.md section 8 |
| Is there a report status? | One value, `open`. Only the admin leaves it, by giving a strike (US-059). The farmer has no transition after reporting | D-037. Plan "Strikes" |
| Idempotent? | **Yes, one report per lot** (unique index on `lot_id`). A second POST to 409 `lot_already_reported`, no second row | mvp-Q44's one-per-lot shape |
| Does the report warn or punish the winner? | No. No notification, no ban, no strike on report. The admin acts | plan "Strikes" |
| Money | None. No refund, no ledger row, no payout. A refund the farmer chooses is paid directly and is not recorded | D-058 |

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | /vendor/sold-lots/:id/report | **no** (T-058.1) | no body to 201 `{ report: { id, lot_id, status: "open", pay_by, reported_at } }`. 403 pending/rejected/terminated. 404 another farm's lot. 409 `lot_not_payable` / `pay_deadline_not_passed` / `lot_already_reported` |
| GET | /vendor/sold-lots | yes | rows gain `pay_by: string \| null` and `unpaid: { reported_at: string } \| null` (T-058.1) |
| GET | /admin/reports?status=open | **no** (T-058.3) | `{ reports: [{ id, lot_id, status, reported_at, pay_by, winner: { name }, seller: { name }, product: { title, thumbnail } }], count, limit, offset }` |
| GET | /admin/reports?winner_id=:id | **no** (T-058.3) | same rows, all time (D-037) |

#### Briefs

```text
Story: US-058 (task T-058.1)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: US-052 T-052.4 (`won` is a reachable state), D-058 in force.

## Acceptance criteria
- AC1: The farmer can report after the deadline. The admin reviews it and may give a strike.
- AC2: Any offer to the second-highest bidder is fully off-platform. The platform records nothing about it and never reassigns the lot; winner and final price stay as saved at close (D-026).

## Decisions in force
D-058: the deadline is `closed_at` + 24 h compared on the server; no money moves.
D-026: the report records only that the farmer reported; the lot keeps `won`, its
`winner_customer_id` and `final_price`; nothing about a second bidder is stored.
D-037: one report = one "unpaid win" (US-071's shill table reads this table); no count
column here. D-054 literal: the paid/shipped exception does not cover this route, so it
runs `validateSellerOpenStep` first and a suspended farm gets 403 — say so in the report
(likely D-060-style follow-up, not a blocker). D-003: seller from `req.seller_context`.
D-055: Indonesian messages. CLAUDE.md §9: thin module, thin typed route; §8: workflow with
compensation, server clock.

## Build
- New model src/modules/moderation/models/lot-report.ts:
  `LotReport { id: model.id({ prefix: "lrep" }).primaryKey(), lot_id: text, seller_id: text,
  winner_customer_id: text, status: model.enum(["open"]).default("open") }`.
  Indexes `{ on: ["lot_id"], unique: true }`, `{ on: ["winner_customer_id"] }`,
  `{ on: ["seller_id", "status"] }`. Soft references only. Register it:
  `MedusaService({ Claim, LotReport })` in service.ts. Migration
  (`bunx medusa db:generate moderation`).
- One constant: move `PAY_WINDOW_MS` out of `api/store/won-lots/route.ts:102` into
  `src/utils/pay-window.ts` (`export const PAY_WINDOW_MS = 24 * 60 * 60 * 1000`) and import
  it in both the won-lots route and this workflow — one number, not two.
- steps/lot-report.ts:
  - `getReportableLotStep({ seller_id, lot_id })`, read only, under the `lot:<id>` lock:
    `query.graph` on `lot` fields `id, status, closed_at, winner_customer_id,
    auction.seller_id`; missing or `auction.seller_id !== seller_id` → NOT_FOUND "Lot tidak
    ditemukan."; `status !== "won"` → CONFLICT "Lot ini tidak bisa dilaporkan." code
    `lot_not_payable`; no `closed_at` → CONFLICT same code; `Date.now() < closed_at + pay
    window` → CONFLICT "Batas waktu pembayaran belum lewat." code `pay_deadline_not_passed`.
  - `createLotReportStep({ lot_id, seller_id, winner_customer_id })`: insert one row; catch
    `code === "23505"` → CONFLICT "Lot ini sudah dilaporkan." code `lot_already_reported`
    (createClaimStep shape, steps/claim.ts:321-347). Compensation deletes the row.
- Workflow src/workflows/report-unpaid-lot.ts `{ seller_id, lot_id }`: lock → `validateSellerOpenStep`
  → guard → create → release; return the row.
- Route src/api/vendor/sold-lots/[id]/report/route.ts: body-less, strict empty body (paid/route.ts:24-31),
  `{ report: { id, lot_id, status, pay_by, reported_at } }` with `pay_by` = closed_at + 24 h
  ISO and `reported_at` = the row's `created_at` ISO (no extra column). Import
  `.../types/seller-context`.
- `GET /vendor/sold-lots` (route.ts): read the page's reports in one `query.graph` on
  `lot_report` filtered by the page's lot ids; add `pay_by` (closed_at + 24 h, ISO or null)
  and `unpaid: { reported_at } | null` to `SoldLot` and `toSoldLots`.
- middlewares.ts: no entry (no body; Mercur's `/vendor/*` catch-all authenticates and
  resolves `seller_context`). `bun run codegen`.

## Start from
- packages/api/src/workflows/open-claim.ts + steps/claim.ts:321-347 (lock, guard, insert,
  23505 → 409, compensating delete)
- packages/api/src/workflows/mark-lot-sold-status.ts:87-118 (`getPayableLotStep`: same
  ownership + status shape)
- packages/api/src/api/vendor/sold-lots/route.ts (the row mapper to extend)

## Do not touch
- apps/**; the claim model or workflows; any lot column (`status`, `winner_customer_id`,
  `final_price`); wallet, ledger or payout code; US-059's strike work

## Spec (packages/api/integration-tests/http/vendor-unpaid-report.spec.ts)
Seed a closed `won` lot through the module service with `closed_at` set.
- `closed_at` = now − 25 h, status `won` → 201, row `open`; module read agrees
- second POST → 409 `lot_already_reported`, still one row
- `closed_at` = now − 23 h → 409 `pay_deadline_not_passed`, no row
- `paid` / `shipped` / `delivered` → 409 `lot_not_payable`, no row; `open` / `unsold` /
  `cancelled` → same
- another seller's lot → 404, no row; unknown id → 404
- pending / rejected / terminated farm → 403; suspended-after-approval farm → 403 (D-054
  literal, which names paid and shipped only — note it in the report)
- no member token / no `x-seller-id` → 401
- after the report: lot `status` still `won`, `winner_customer_id` and `final_price`
  unchanged; no `wallet_transaction` row; no second-bidder field anywhere
- `GET /vendor/sold-lots` then carries `pay_by` and `unpaid.reported_at` on that row and
  `unpaid: null` on another
- forced failure after the insert → row deleted (compensation)
- serialised JSON has no video key, URL, phone, address, customer id or amount

## Cross-cutting checklist
- [ ] `validateSellerOpenStep` first (D-054 names paid/shipped only; say so in the report)
- [ ] PII: no customer id, phone, address or email in any response (D-042/D-045/D-052)
- [ ] D-055: Indonesian messages for all three 409s and the 404
- [ ] No money, ledger row or payout (D-058); the lot is never changed (AC2)
- [ ] One mutation per step with compensation; timestamps from the server
- [ ] Route imports `.../types/seller-context`; `bun run codegen`; `bun run tsc` clean in
      BOTH Koi apps

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list the generated report route name
cd packages/api && bun run test:integration:http -- vendor-unpaid-report → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (route, body, 201 shape, every error status + code)
+ migration name + the two new sold-lot row fields.
```

```text
Story: US-058 (task T-058.2)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=35 min
Starts after: T-058.1 and its codegen.

## Acceptance criteria
- AC1 (farmer half): the farmer can report once the deadline has passed.

## Decisions in force
D-058 (deadline `closed_at` + 24 h, carried as `pay_by`), D-055 (a 409 body is rewritten →
the app writes its own copy; key on status), D-052 (no winner phone/address), D-026 (the
report changes nothing about the lot).

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /vendor/sold-lots | yes | rows gain `pay_by: string \| null` and `unpaid: { reported_at } \| null` (T-058.1) |
| POST | /vendor/sold-lots/:id/report | no → T-058.1, first | no body → 201 `{ report: { id, lot_id, status: "open", pay_by, reported_at } }`; 403; 404; 409 `lot_not_payable` / `pay_deadline_not_passed` / `lot_already_reported` |

## Build (one surface: a `won` sold-lot row on `/akun/kebun/terjual`)
- src/lib/helpers/sold-lot-actions.ts (+ .test.ts): `canReportUnpaid({ status, payBy,
  reportedAt, now })` → `{ show: boolean }` (status `won`, `pay_by` passed, no report yet);
  `unpaidFailureInfo({ status, code, message })` → 409 "Laporan tidak bisa dikirim. Halaman
  diperbarui." (refresh), 404 "Lot ini tidak ditemukan." (refresh), 403 the server's
  Indonesian message, else the server's message.
- SoldLotsPage.tsx `won` row: when `canReportUnpaid(...).show` draw "Laporkan belum
  dibayar" (client component `ReportUnpaid.tsx` copied from `MarkPaid.tsx`: confirm
  "Pemenang belum membayar sampai batas waktu? Laporkan ke admin." → busy → toast "Laporan
  dikirim." → `router.refresh()`). When `unpaid` is present show "Dilaporkan {reported_at}"
  and keep "Tandai sudah dibayar" (a late payment still settles the lot; the report never
  blocks it). No amount, no refund or strike wording.
- src/lib/data/sold-lots.ts: `reportUnpaidLot(id)` beside `markSoldLotPaid`, same result
  shape and `revalidatePath(ROUTES.farmSold)`; extend the `SoldLot` type.

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/components/MarkPaid.tsx
- apps/storefront-koi/src/lib/helpers/sold-lot-actions.ts:49-74
- apps/storefront-koi/src/components/sections/AccountPage/SoldLotsPage.tsx:260-340

## Do not touch
- packages/api; apps/admin-koi; WonLotsPage; the claim block

## Cross-cutting checklist
- [ ] D-055: 409/404 copy is the app's own; never key on message text
- [ ] PII unchanged: winner's name only, no phone or address (D-052)
- [ ] No money, amount, refund or strike text (D-058, US-059)
- [ ] Button visibility reads the server's `pay_by`, never a client-side 24 h guess
- [ ] UI task: render check on `/akun/kebun/terjual`, one report submit (render-check skill)
- [ ] `bun run check` clean; no raw `fetch`

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check (/akun/kebun/terjual as sakura.koi.farm@koi.dev, one `won` lot with
`closed_at` 25 h old and one 2 h old, set with psql): the button appears only on the old
row, submit → "Dilaporkan …" and the pay action still present → clean; screenshot path
reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-058 (task T-058.3)   Release: mvp
Agent: backend   Expected: <=30 min
Starts after: T-058.1 (the `lot_report` model and its rows).

## Acceptance criteria
- AC1 (admin half): the admin can review a report. The strike is US-059.

## Decisions in force
D-002 (routes under `/admin/*`, admin-authenticated by Medusa's default), D-026 (no
second-bidder field exists, so none is shown), D-037 (counts cover all time), D-042/D-045
(the winner is a name only; the admin gains no way to read a customer id, phone or email),
D-055 (Indonesian messages).

## Build
- src/api/admin/reports/validators.ts: `AdminGetReportsParams` — `status: z.enum(["open"])
  .optional().default("open")`, `winner_id: z.string().optional()`, `limit`/`offset` exactly
  like `AdminGetClaimsParams`.
- src/api/admin/reports/route.ts, copying `api/admin/claims/route.ts`: one `query.graph` on
  `lot_report` (`id, lot_id, status, created_at, winner_customer_id, seller_id`), filtered
  by status and/or winner_id, newest first; then reuse `readClaimLotInfo` and
  `winnersById` (import from `../vendor/claims/route`) for product title/thumbnail, farm
  name and winner name. Rows: `{ id, lot_id, status, reported_at, pay_by, winner: { name },
  seller: { name }, product: { title, thumbnail } }`; `pay_by` = the lot's `closed_at` +
  `PAY_WINDOW_MS` (import the constant from T-058.1); `reported_at` = the row's `created_at`
  ISO. Never select a phone, email or address.
- middlewares.ts: `GET /admin/reports` → `validateAndTransformQuery(AdminGetReportsParams,
  { defaults: [], isList: true, defaultLimit: 20 })`. `bun run codegen`.

## Start from
- packages/api/src/api/admin/claims/route.ts (the merged row to copy)
- packages/api/src/api/vendor/claims/route.ts (`readClaimLotInfo`, `winnersById`)

## Do not touch
- apps/**; the report workflow or model (T-058.1); the claim routes; US-059

## Spec (packages/api/integration-tests/http/admin-reports-read.spec.ts)
Seed two `open` reports (and one on another winner) through the module service.
- `?status=open` returns both, newest first, with the winner's and farm's names, no customer
  id, no phone; `pay_by` = lot `closed_at` + 24 h
- `?winner_id=<id>` returns only that winner's reports, all time
- a report whose lot was later `paid` is still listed (the report is a record)
- no admin token → 401/403
- serialised JSON has no customer id, phone, email, address or amount

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list the generated reports route name
cd packages/api && bun run test:integration:http -- admin-reports-read → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (both queries, 200 shape, errors).
```

```text
Story: US-058 (task T-058.4)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=45 min
Starts after: T-058.3 and its codegen. Two surfaces (the queue and the per-account tab) read
one route. The strike button is NOT here (US-059 T-059.2).

## Acceptance criteria
- AC1 (admin half): the admin reviews the report. The strike is US-059.

## Decisions in force
D-002 (this app only, `/admin/*`), D-026 (nothing about a second bidder is stored or
shown), D-037 (every count covers all time), D-042/D-045 (the winner is a name only; an
admin gains no new way to read a customer id), D-055 (Indonesian copy). admin-koi rule: a
punishing action needs a written reason — that action is US-059's, so this screen is
read-only.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /admin/reports?status=open | yes (T-058.3) | `{ reports: [{ id, lot_id, status, reported_at, pay_by, winner: { name }, seller: { name }, product: { title, thumbnail } }], count, limit, offset }` |
| GET | /admin/reports?winner_id=:id | yes (T-058.3) | same rows, all time (D-037) |

## Build
- src/const/routes.ts: `reports: '/laporan'`. src/const/nav.ts: an "Antrean" item "Laporan
  belum dibayar", `ready: true`. Leave `/pengguna` `ready: false` unless you also build the
  tab (optional if time runs short — say so).
- src/app/(app)/laporan/page.tsx: `requireAdmin(ROUTES.reports)`, one read,
  `ReportQueue.tsx` (copy `ClaimQueue.tsx`'s row: product title + thumbnail, farm name,
  reported time, `pay_by`, badge "Terbuka"). Empty copy "Tidak ada laporan menunggu."
- src/lib/data/reports.ts: `listReports(status, limit, offset)` and
  `listWinnerReports(winnerId)`, each calling `requireAdmin(ROUTES.reports)` first, with the
  same narrowing cast as `listClaims`.
- src/lib/helpers/report-format.ts (+ .test.ts): status label, `formatReportedAt`,
  `reportDeadlineLabel(payBy)`.

## Start from
- apps/admin-koi/src/components/ClaimQueue.tsx (row to copy)
- apps/admin-koi/src/app/(app)/klaim/page.tsx (page shape)
- apps/admin-koi/src/lib/data/claims.ts (guarded read + cast)

## Do not touch
- apps/storefront-koi; US-059's strike model/actions; the claim queue's behaviour

## Cross-cutting checklist
- [ ] D-002: every server action calls `requireAdmin(ROUTES.reports)` itself
- [ ] PII: names only — no customer id, phone, email or address (D-042/D-045/D-052)
- [ ] D-055: Indonesian copy
- [ ] No strike action, no money, no second-bidder field (D-026, US-059)
- [ ] UI task: render check on `/laporan` with two seeded reports
- [ ] `bun run check` clean; no raw `fetch`

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (http://127.0.0.1:3002/laporan as admin@koi.dev, two seeded `open` reports):
both rows show winner name, farm, reported time and deadline; no phone or customer id in
the page source → clean; screenshot path reported.
Report: standard header + the route's API contract + render check result + screenshot path.
```

```text
Story: US-058 (task T-058.5)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify AC1–AC2. Decisions: D-026, D-037, D-054, D-058, D-055, D-042/D-045/D-052.
Code under test: packages/api/src/modules/moderation/models/lot-report.ts,
src/workflows/report-unpaid-lot.ts, src/workflows/steps/lot-report.ts,
src/api/vendor/sold-lots/[id]/report/route.ts, src/api/vendor/sold-lots/route.ts,
src/api/admin/reports/route.ts, and the two screens.
Commands (alone): bun run test:integration:http -- vendor-unpaid-report; then --
admin-reports-read. Then bun run check in both Koi apps.
Seeding: a closed `won` lot through the module service with `closed_at` set; for the browser
set `closed_at` with psql (never a test route).
Browser (render-check): farmer reports on /akun/kebun/terjual after the deadline → row reads
"Dilaporkan …" and "Tandai sudah dibayar" is still offered; the admin sees it on /laporan.
Watch for: a report before the deadline returning 201; a second report creating a second
row; a `paid`/`shipped` lot accepted; the lot's `status`, `winner_customer_id` or
`final_price` changing (AC2); any second-bidder field, amount, ledger row or money text; a
customer id, phone, email or address in any response or page source; a suspended farm
reporting (403 per D-054 literal — if the code allows it, say which rule it applies rather
than failing silently); a report that gives a strike or bans anyone (US-059's).
Do not change app code. Report PASS/FAIL per AC with file:line and command output; bugs
with repro and expected/actual.
```

**Coverage:** AC1 to T-058.1/.2/.3/.4. AC2 to T-058.1 (no lot change, no second-bidder
field), T-058.4 (nothing shown about an offer), T-058.5. Plan "Winner doesn't pay" and the
report half of "Strikes" are covered here. The strike and ban are US-059.

### US-059 Strikes and bans - `done (evidence: packages/api/integration-tests/http/strikes.spec.ts:224-471 (15/15); strikes-ban.spec.ts:265-436 (10/10, incl. 1 strike joins/bids, one removed or 181-day-old lifts the ban, banned farmer still marks paid/ships/accepts a claim); packages/api/src/utils/strike.ts:12-56 (180-day window, `isBanned` >=2, one batched read); src/workflows/steps/ban.ts:19-44; gates at join-auction.ts:33-40, place-bid.ts:31-38, create-auction.ts:48-56; src/workflows/give-strike.ts, remove-strike.ts; src/api/admin/strikes/{route.ts,[id]/remove/route.ts,rows.ts,validators.ts}; admin rows `active_strikes`/`banned` in admin/claims/route.ts and admin/reports/route.ts (one batched read each); apps/admin-koi StrikePanel.tsx + data/strikes.ts on /laporan and /klaim; unit 25/25; browser 403 banned_customer/banned_seller with the exact Indonesian message and no row, removal writes three columns + reason, second remove 404, blank reason refused in both forms; qa PASS on AC1–AC4, no bugs)` (the "winner didn't pay" strike part is back in scope, 2026-11-17, D-058)
As an **admin**, I want to give strikes after checking a report so that repeat
offenders are banned. *(Plan: Strikes, D-058)*
- AC1: Admin gives each strike with a reason (winner: didn't pay, farmer: didn't ship a paid lot, or refused an approved claim). *(The "winner didn't pay" reason is in scope again: D-058 restores the 1x24 h deadline (`closed_at` + 24 h, US-058) and the farmer's report, so all three reasons build.)*
- AC2: 2 active strikes = ban. A banned winner can't join or bid. A banned farmer can't create auctions.
- AC3: Strikes expire after 6 months. Admin can remove a strike with a reason.
- AC4: Every ban and every suspend needs a written reason, the same rule as a farm rejection (D-041). admin-koi refuses the action without one.
- [x] T-059.1a [backend] `strike` model + migration + give/remove workflows + three admin routes + `active_strikes`/`banned` on the report and claim rows - `modules/moderation/models/strike.ts`, `Migration20261118064124.ts`, `utils/strike.ts:12-56`, `workflows/give-strike.ts`, `remove-strike.ts`, `steps/strike.ts`, `api/admin/strikes/{route.ts,[id]/remove/route.ts,rows.ts,validators.ts}`, batched reads in `admin/claims/route.ts` and `admin/reports/route.ts`. `strikes.spec.ts` 15/15. `strike.unit.spec.ts` passes. QA PASS
- [x] T-059.1b [backend] `assertNotBannedStep` wired into join, bid and create-auction (D-047's deferred checks) - `steps/ban.ts:19-44`. Gates at `join-auction.ts:33-40`, `place-bid.ts:31-38`, `create-auction.ts:48-56`. `strikes-ban.spec.ts` 10/10. Banned farmer still marks paid, ships and decides claims (200). QA PASS
- [x] T-059.2 [admin] Strike button on a `/laporan` row and on an overdue `/klaim` row, plus the user's strike history and remove action - `components/StrikePanel.tsx`, `lib/data/strikes.ts` (each server action calls `requireAdmin` itself: :66, :83, :107), `helpers/strike-format.ts`, wired into `ReportQueue.tsx` and `ClaimQueue.tsx`. Browser give/remove/history, blank reason refused. Admin-koi `bun run check` 53/53. QA PASS
- [x] T-059.3 [qa] Expiry, removal lifting the ban, and all three refused actions (US-041 AC4, US-042 AC1 ban clauses) - qa PASS (180-day boundary, removal, all three gates, no wallet row)

**Non-blocking notes from qa (2026-11-18):**
- **Documented deviation from the brief, not a defect:** a `vendor` call with a member token and no `x-seller-id` answers **400** from Mercur's `ensureSellerMiddleware`, not 401. Platform-wide `vendor` behaviour. Not introduced by this story.
- No end-to-end spec gives a `farmer_claim_refused` strike from an overdue claim. The enum (three types) and the `/klaim` approved-row default cover it.
- `StrikePanel` accepts a `seller_id` target that neither queue passes - a harmless unused option.
- Known upstream base-ui `useId` attribute diff on some page loads. Not from our code, not blocking.
- Data left behind by qa: none - strike 0, claim 0, lot_report 0, wallet unchanged.

**Readiness 2026-11-18: ready (`todo`). Nothing blocks it. One new question,
non-blocking (`mvp-Q49`), with the build default pinned below.**
- **A strike is one row in a new `strike` table**, written only by an admin after
  checking a report or an overdue claim: `customer_id` (the account, D-003 - a
  farmer and a winner are the same identity), optional `seller_id` and `lot_id`,
  `reason_type`, a required Indonesian `reason` (D-041), `created_by` (admin),
  and the row's own `created_at`. Removing a strike writes `removed_at`,
  `removed_by`, `removed_reason` on that row - nothing is deleted, and nothing is
  written to the wallet (D-058: no money, no ledger row, no payout).
- **There is no ban table.** AC2's "2 active strikes = ban" is a derived state:
  **active** = not removed **and** `created_at` newer than 6 months (AC3). A ban
  is `active_count >= 2`, computed by one read helper. Removing a strike or
  letting one expire drops the count and lifts the ban with no separate action,
  so nothing can drift out of sync. `mvp-Q49` asks whether the ban should instead
  be an explicit admin action. The build follows AC2 literally (automatic at the
  second active strike, with the second strike's own written reason as the ban's
  reason, so D-041 is satisfied).
- **Ban checks do not exist yet at join or bid.** Verified: `steps/join-fee.ts:20`
  and `steps/bid.ts:42` both carry a `ponytail:` naming US-059 T-059.1 as where
  the check lands (D-047). This story adds them. US-041 AC4's and US-042 AC1's
  ban clauses are verified here, not there.
- **What a ban blocks (AC2 only):** joining an auction, placing a bid, and
  creating an auction. Not rating a farmer (US-057), marking a won lot delivered,
  opening or deciding a claim, marking a sold lot paid or shipped (D-054/D-060
  stand), or reading anything.
- **A customer ban does not suspend the farm.** D-054/D-060 exceptions are
  untouched. A banned farmer still has the seller status they had. The ban blocks
  creation through the strike count, not through Mercur's seller status.

**The three strike reasons, pinned:**

| `reason_type` | Who | Where the admin acts | Backing |
|---|---|---|---|
| `winner_unpaid` | winner | `/laporan` (US-058 report row) | report exists and `closed_at + 24 h` passed (D-058) |
| `farmer_not_shipped` | farmer | the admin's own record page. No queue row in the MVP, so the API accepts `lot_id` directly | plan "Strikes". No shipping deadline exists, so it is an admin judgment (noted in `mvp-Q49`) |
| `farmer_claim_refused` | farmer | `/klaim` approved tab (US-056 T-056.3 flag) | approved claim past 3 days, or a refusal not acted on (`mvp-Q47` option a) |

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | /admin/strikes | **no** (T-059.1a) | body `{ customer_id?, seller_id?, lot_id?, reason_type, reason }` to 201 `{ strike: { id, customer_id, seller_id, lot_id, reason_type, reason, created_at, removed_at }, ban: { active_count, banned } }`. 400 `"Alasan strike wajib diisi."` / `"Jenis strike tidak dikenal."`. 404 `"Akun pemilik kebun tidak ditemukan."` / `"Lot tidak ditemukan."` |
| POST | /admin/strikes/:id/remove | **no** (T-059.1a) | body `{ reason }` to 200 `{ strike, ban }`. 400 `"Alasan pencabutan wajib diisi."`. 404 `"Strike tidak ditemukan."` (unknown or already removed) |
| GET | /admin/strikes?customer_id=:id | **no** (T-059.1a) | `{ strikes: [...], active_count, banned, limit, offset }` - the history the admin needs before a second strike |
| GET | /admin/reports | yes after US-058 T-058.3 | rows gain `active_strikes: number`, `banned: boolean` (T-059.1a) |
| GET | /admin/claims?status=approved | yes | rows gain `active_strikes: number`, `banned: boolean` for the seller's customer (T-059.1a) |
| POST | /store/auctions/:id/join | yes | gains 403 `banned_customer` `"Akun Anda diblokir karena memiliki 2 strike aktif."` (T-059.1b) |
| POST | /store/bids | yes | gains the same 403 `banned_customer` (T-059.1b) |
| POST | /vendor/auctions | yes | gains 403 `banned_seller` `"Akun Anda diblokir karena memiliki 2 strike aktif."` (T-059.1b) |

#### Briefs

```text
Story: US-059 (task T-059.1a)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria
- AC1: Admin gives each strike with a reason (winner: didn't pay; farmer: didn't ship a paid lot, or refused an approved claim).
- AC2 (data half): a customer's active strikes are countable and a ban is `>= 2`.
- AC3: Strikes expire after 6 months. Admin can remove a strike with a reason.
- AC4: Every ban needs a written reason (D-041).

## Decisions in force
D-058: strikes move no money and write no ledger row.
D-041/D-015: a written reason is mandatory and the admin is recorded.
D-042/D-045: no NIK/bank/phone in a strike row; names are fine.
D-003: one identity is a customer and a member; a strike names the customer.
D-037: an "unpaid win" is the US-058 report row, counted all time.
D-055: Indonesian messages; the apps key on code/status.
D-054/D-060: untouched — a banned farmer is NOT seller-suspended.

## Build
- Model src/modules/moderation/models/strike.ts:
  `Strike { id: model.id({ prefix: "strk" }).primaryKey(), customer_id: text,
   seller_id: text().nullable(), lot_id: text().nullable(),
   reason_type: model.enum(["winner_unpaid","farmer_not_shipped","farmer_claim_refused"]),
   reason: text, created_by: text,
   removed_at: model.dateTime().nullable(), removed_by: text().nullable(),
   removed_reason: text().nullable() }`.
  Indexes `{ on: ["customer_id", "created_at"] }`, `{ on: ["lot_id"] }`.
  Register in modules/moderation/service.ts (`MedusaService({ Claim, LotReport,
  Strike })`, plus any model another story already added); migration
  `bunx medusa db:generate moderation`.
- Helper src/utils/strike.ts (+ __tests__/strike.unit.spec.ts):
  `STRIKE_WINDOW_DAYS = 180`; `isActiveStrike(row, now)` = `removed_at === null &&
  created_at > now - 180 days`; `isBanned(activeCount)` = `activeCount >= 2`.
  Unit cases: exactly 180 days old = expired; removed = inactive; 2 = banned,
  1 = not.
- Read step `getActiveStrikeCountStep({ customer_id })`: `query.graph` `strike`
  fields `id, removed_at, created_at`, filter `{ customer_id }`, count with the
  helper. Read-only, no compensation.
- Workflows src/workflows/give-strike.ts and remove-strike.ts, each locked on
  `strike-user:<customer_id>`:
  - give: resolve the subject — `customer_id` as given, else `seller_id` → member
    email → customer (reuse `applicantsByEmail`, api/admin/farms/route.ts:132-160),
    else the lot's `winner_customer_id`; missing → 404. Insert the row
    (`created_by` = `req.auth_context.actor_id`). Compensation deletes it.
  - remove: load the row; missing or `removed_at` already set → NOT_FOUND "Strike
    tidak ditemukan."; update `removed_at: now, removed_by, removed_reason`.
    Compensation restores the previous three columns.
- Routes:
  - POST src/api/admin/strikes/route.ts (admin only by Medusa's /admin default):
    201 `{ strike, ban: { active_count, banned } }`, recomputed after the write.
  - POST src/api/admin/strikes/[id]/remove/route.ts: 200, same envelope.
  - GET src/api/admin/strikes/route.ts: `customer_id` required,
    `limit`/`offset`; `{ strikes, active_count, banned, limit, offset }`.
  Every row returns `customer_id`, `seller_id`, `lot_id`, `reason_type`,
  `reason`, `created_at`, `removed_*`; never phone, NIK or bank.
- Extend the US-058 report row and the admin claim row with `active_strikes` and
  `banned`, read in ONE batched `query.graph` over the page's customer ids (the
  report's `winner_customer_id`; the claim's seller via the saved `seller_id` and
  the member email). No N+1 read.
- validators.ts per route (zod, `.strict()`): `reason` trimmed min 1 max 500,
  `reason_type` enum, optional ids as strings. Middlewares: POST bodies by
  `validateAndTransformBody`, GET query by `validateAndTransformQuery`.
- `bun run codegen`.

## Start from
- packages/api/src/workflows/steps/claim.ts:240-300 (decision step + compensation)
- packages/api/src/api/admin/farms/route.ts:132-160 (`applicantsByEmail`)
- packages/api/src/utils/pay-window.ts (small constant + unit spec pattern)

## Do not touch
- apps/**; join, bid and create-auction workflows (T-059.1b); the claim and
  report models; seller status/suspend logic (D-054/D-060); US-060/061

## Spec (packages/api/integration-tests/http/admin-strikes.spec.ts)
- a `winner_unpaid` strike on a US-058 report's winner → 201, row saved with the
  admin id; `ban.active_count` 1, `banned` false
- a second strike → `active_count` 2, `banned` true
- remove the second with a reason → `active_count` 1, `banned` false; the row
  still exists with `removed_at`, `removed_by`, `removed_reason`
- remove the same strike twice → 404 "Strike tidak ditemukan."
- blank reason on give and on remove → 400; unknown `reason_type` → 400
- unknown `customer_id`, `seller_id` and `lot_id` → 404; a seller with no
  customer on its identity → 404, no partial row
- a strike 181 days old (insert via the module, then psql) is not counted:
  `active_count` 0, `banned` false
- forced failure after the insert → no row (compensation); after the remove → the
  three removal columns are null again
- report and claim rows carry `active_strikes`/`banned` for the whole page (say
  how you checked it is one query: code read or a query counter)
- no ledger row and both wallet balances unchanged (D-058)

## Cross-cutting checklist
- [ ] D-041: no strike and no removal without a written reason, recorded with the admin
- [ ] D-055: Indonesian messages; the apps key on code/status
- [ ] No money, no ledger row, no payout (D-058); no seller suspend
- [ ] One mutation per step with compensation; expiry is computed, never a stored flag
- [ ] PII: no NIK/bank/phone in any strike payload (D-042/D-045)
- [ ] `bun run codegen`; `bun run tsc` clean in BOTH Koi apps

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run test:unit → strike unit spec pass
cd packages/api && bun run codegen → run; list the generated strike routes
cd packages/api && bun run test:integration:http -- admin-strikes → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (three routes, bodies, 201/200 shapes,
every error) + migration name + the expiry rule.
```

```text
Story: US-059 (task T-059.1b)   Release: mvp
Agent: backend   Expected: <=35 min
Starts after: T-059.1a (strike model and helper).

## Acceptance criteria
- AC2: A banned winner can't join or bid. A banned farmer can't create auctions.

## Decisions in force
D-047: this is where the deferred ban checks land; US-041 AC4 and US-042 AC1
ban clauses are verified here.
D-054/D-060: paid, shipped, delivered and claim decisions are untouched.
D-055: Indonesian message, codes `banned_customer` / `banned_seller`.
D-058: no money changes in any of the three paths.

## Build
- One read step src/workflows/steps/ban.ts `assertNotBannedStep({ customer_id,
  code })`: count the customer's `strike` rows with `isActiveStrike`; on `>= 2`
  throw FORBIDDEN "Akun Anda diblokir karena memiliki 2 strike aktif." with the
  given code. Read-only, no compensation.
- Join: src/workflows/join-auction.ts — run the step first, inside the existing
  `auction-join:` lock, before `getJoinableAuctionStep`. Delete the `ponytail:`
  at steps/join-fee.ts:20 and name the step there.
- Bid: src/workflows/place-bid.ts — same, first step inside the `lot:<id>` lock;
  delete the `ponytail:` at steps/bid.ts:42.
- Create auction: src/api/vendor/auctions/route.ts POST reads
  `req.auth_context.app_metadata?.customer_id` (the submit route already does,
  :18-22) and passes `customer_id` into `createAuctionWorkflow`, which runs
  `assertNotBannedStep({ customer_id, code: "banned_seller" })` before
  `validateSellerOpenStep`. No `customer_id` on the token → skip the ban step
  (submit refuses the incomplete profile later, unchanged). Add
  `customer_id?: string` to `CreateAuctionWorkflowInput` and thread it.
- Do NOT add the check to: add-draft-lots, update-draft-auction, paid, shipped,
  delivered, claims, live-link. AC2 lists three actions only.

## Start from
- packages/api/src/workflows/join-auction.ts:19-45
- packages/api/src/workflows/place-bid.ts:24-45
- packages/api/src/api/vendor/auctions/route.ts:180-205 (POST)
- packages/api/src/workflows/steps/validate-seller-open.ts (a read guard that throws)

## Do not touch
- apps/**; the strike routes (T-059.1a); seller suspend/terminate logic; US-060/061

## Spec (append to packages/api/integration-tests/http/admin-strikes.spec.ts)
- 2 active strikes → join → 403 `banned_customer`, no participant, no `join_fee`
  row; a bid → 403 `banned_customer`, no bid row, `current_price` unchanged
- 1 active strike → join and bid both succeed
- 2 strikes, one removed → both succeed (ban lifted)
- 2 strikes, one 181 days old → both succeed (expired)
- farmer with 2 active strikes → POST /vendor/auctions → 403 `banned_seller`, no
  auction and no product created; the same farmer with 1 strike → 201
- a banned winner can still mark a won lot delivered and open a claim; a banned
  farmer can still mark a sold lot paid and shipped — proves the check is only
  where AC2 says
- a suspended (not banned) farmer's create is still 403 from
  `validateSellerOpenStep` — unchanged

## Cross-cutting checklist
- [ ] One step reused three times; no route duplicates the check
- [ ] D-055: Indonesian message and code on the error
- [ ] A refused join writes no participant and no ledger row; no other money moves
- [ ] D-054/D-060 exceptions untouched
- [ ] No new `any`; both Koi apps' tsc clean (no route type change here)

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run test:integration:http -- admin-strikes → pass (alone)
cd packages/api && bun run test:integration:http -- join-auction → pass (alone)
cd packages/api && bun run test:integration:http -- place-bid → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + the three refusal points + the unchanged paths verified.
```

```text
Story: US-059 (task T-059.2)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=45 min
Starts after: T-059.1a and its codegen.

## Acceptance criteria
- AC1: the admin gives a strike, with a reason, from the row that evidences it.
- AC4: no strike and no removal without a written reason; the screen refuses a blank one.

## Decisions in force
D-002: admin-koi only. D-041/D-015: written reason mandatory, confirmation before
the action. D-055: a 409/404 body is rewritten, so the app writes its own copy and
keys on status/code. D-042: masked PII only — names and reasons, never NIK, bank
or phone. D-058: no money text.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /admin/reports | yes after US-058 | rows gain `active_strikes`, `banned` (T-059.1a) |
| GET | /admin/claims?status=approved | yes | rows gain `active_strikes`, `banned` (T-059.1a) |
| GET | /admin/strikes?customer_id= | no → T-059.1a, first | `{ strikes, active_count, banned }` |
| POST | /admin/strikes | no → T-059.1a | `{ customer_id?, seller_id?, lot_id?, reason_type, reason }` → 201 `{ strike, ban }` |
| POST | /admin/strikes/:id/remove | no → T-059.1a | `{ reason }` → 200 `{ strike, ban }` |

## Build (one surface: a strike panel reused on two rows)
- src/lib/data/strikes.ts: `listStrikes(customerId)`, `giveStrike(input)`,
  `removeStrike(id, reason)` — each calls `requireAdmin()` first (admin-koi
  CLAUDE.md security rule), then `sdk.admin.strikes.*` with the existing header
  helper.
- src/lib/helpers/strike-format.ts (+ test): `reasonTypeLabel` (winner_unpaid →
  "Pemenang tidak membayar"; farmer_not_shipped → "Petani tidak mengirim";
  farmer_claim_refused → "Klaim disetujui tidak dipenuhi"), `banLabel(banned)`
  ("Diblokir" / "Tidak diblokir"), `strikeFailureInfo({ status, message })` for the
  app's own copy on 400/404.
- src/components/StrikePanel.tsx (client): "Beri strike" opens a confirm dialog
  with the reason type (select, defaulted per row: report row → `winner_unpaid`,
  approved-claim row → `farmer_claim_refused`) and a required textarea. Confirm
  copy: "Strike ini tidak bisa dihapus, hanya dicabut dengan alasan. Dua strike
  aktif memblokir akun." On success toast "Strike diberikan." +
  `router.refresh()`. Below: the user's strike list (reason type, reason, date,
  "Dicabut") and "Cabut strike" with its own required reason, offered only on an
  active row.
- `/laporan` (US-058's page component): each row gets the panel with the winner's
  `customer_id` and `lot_id`. `/klaim` approved tab: the same with the seller's
  customer and `lot_id`. Both show `Diblokir` / the active count.
- No new page; no `/pengguna` (US-070 owns it).

## Start from
- apps/admin-koi/src/components/ClaimQueue.tsx (tab row + required-reason dialog)
- apps/admin-koi/src/components/FarmQueue.tsx:470-530 (confirmed destructive action, zod reason)
- apps/admin-koi/src/lib/data/farms.ts (server action + requireAdmin shape)

## Do not touch
- packages/api; apps/storefront-koi; the US-058 and US-056 row shapes beyond
  reading the two new fields; the `/pengguna` nav item (stays `ready: false`)

## Cross-cutting checklist
- [ ] Every server action calls `requireAdmin()` itself
- [ ] Punishing action: confirmation + written reason; blank refused on the client too
- [ ] D-055: 400/404 copy is the app's own; never key on message text
- [ ] No money text, no ledger read (D-058); no PII beyond names and reasons
- [ ] Render check on both routes, one strike and one removal
- [ ] `bun run check` clean

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (/laporan with one report, strike → "2 strike aktif" → "Diblokir";
/klaim approved tab, strike → ban; remove with a reason → "Tidak diblokir";
seed via psql as needed) → no hydration/runtime errors, no "undefined"/"NaN";
screenshot path reported.
Also: signed out, both actions refuse (redirect to /masuk).
Report: standard header + render check result + screenshot path.
```

```text
Story: US-059 (task T-059.3)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify AC1–AC4, including the ban clauses carried by US-041 AC4 and US-042 AC1
(D-047). Decisions: D-041, D-047, D-054, D-058, D-055, D-042.
Code under test: modules/moderation/models/strike.ts, workflows/give-strike.ts,
remove-strike.ts, steps/ban.ts, api/admin/strikes/**, join-auction.ts,
place-bid.ts, vendor/auctions/route.ts, StrikePanel.tsx.
Commands (alone, one at a time): bun run test:integration:http -- admin-strikes;
-- join-auction; -- place-bid. Then bun run test:unit. Then bun run check in
admin-koi and storefront-koi.
Browser (render-check): /laporan and /klaim as admin@koi.dev; /akun and /lelang as
a seeded customer with 2 strikes (psql) to see the refused join and bid.
Watch for: a ban at 1 strike; a 181-day strike still counted; a removed strike
still counted; a second row where there should be one; a missing reason accepted;
a strike or removal with no admin recorded; the ban leaking into paid, shipped,
delivered or claim paths; any ledger row or balance change; the seller suspended
by a customer ban (must not be); phone/NIK/bank in a payload or the admin page
source.
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

**Coverage:** AC1 to T-059.1a, T-059.2. AC2 to T-059.1a (derived ban) and
T-059.1b (three blocked actions), verified T-059.3. AC3 to T-059.1a, T-059.2,
T-059.3. AC4 to T-059.1a (validators), T-059.2 (client), T-059.3. Plan "Strikes
(winners and farmers)" and "Fair play"'s ban-by-hand line are covered. The
shill-bidding table is US-071.

### US-060 Farmer cancels an auction - `done (evidence: packages/api/integration-tests/http/vendor-cancel-auction.spec.ts 11/11 incl. qa's status-step-failure case + 2 refunds of 100 000, balances +100 000 each, exactly 2 new rows, second cancel 409 no second batch; won-lots.spec.ts 12/12 regression twice; packages/api/src/workflows/steps/join-fee.ts:160-205 (each participant's OWN join_fee via created_by), :222-224 (Rp0 skipped), :202-213 (one batched insert); packages/api/src/workflows/cancel-auction.ts:28-56 (no listing-fee refund); packages/api/src/workflows/steps/auction.ts:321-339 (409 live/closed/cancelled, 403 suspended/pending/terminated D-054, 404 other farm); apps/storefront-koi/src/lib/helpers/auction-cancel.ts:11-14 (`canCancelAuction`), components/AccountPage/components/EditAuction.tsx:228-234 (button); unit 25/25, packages/api tsc clean, storefront check 240/240, admin-koi check 53/53, helper tests 13/13; browser cancel of a scheduled auction with 2 joiners → toast naming 2 participants and Rp 200.000, DB 2 refund +100 000 rows; draft/scheduled show the button, live does not; forced status-step failure leaves zero refund rows; qa PASS after fix round 1)`
**Accepted 2026-11-18.** qa PASS on AC1 to AC3 in the same run that closed US-057
after fix round 1. Fix round 1 had two items, both in US-057's rating path: the
409 copy now keys on the status rather than the `code` (Medusa rewrites 409
bodies, dead `lot_not_shipped` branch removed), and ratings paging became default
10 / max 50. US-060's refund pairing, status guard and cancel copy needed no
change and were re-verified in that round.
**Append-only ledger residue (accepted, documented).** qa's verification added 4
rows to the append-only `wallet_transaction` on a test auction it then deleted: 2
`join_fee` (-100000) and 2 `refund` (+100000). Wallets moved `budi` 700k to 800k
and `siti` 4.7M to 4.8M. `sakura` unchanged. Correcting them would itself write to
The ledger (CLAUDE.md section 8: a mistake is fixed with a new entry, never an update),
so they stay as a recorded residue. All other seeded rows were removed.
Not verified by design: concurrent cancels (lock key only) and a suspended-seller
403 in the browser (spec only).
As a **farmer**, I want to cancel my auction before it starts so that I can
withdraw it, with joiners refunded. *(Plan: Cancellations, Refunds in the MVP, D-022, D-031)*
- AC1: Every customer who joined gets a `refund` (+) of their join fee.
- AC2: The farmer's listing fee isn't refunded.
- AC3: The farmer can cancel only while the auction is `draft`, `pending_approval` or `scheduled`. Once it is `live`, the farmer's cancel is refused. Only an admin can cancel it (D-022, D-031, US-091).
- [x] T-060.1 [backend] Cancel workflow: refuse unless `draft`, `pending_approval` or `scheduled`, refund each participant, set status `cancelled`
- [x] T-060.2 [storefront] Cancel action in the Farmer area, hidden once the auction is `live`
- [x] T-060.3 [qa] Refunds total exactly the join fees collected. No `listing_fee` refund is written. A farmer cancel on a `live` auction is refused on the server

**Readiness 2026-11-18: built and accepted (`done`). The D-058 question was
resolved explicitly below. No question was needed.**

**D-058 vs the refund - resolved explicitly.** D-058's "the ledger is untouched"
is about the **sale**: the winner pays the farmer directly, so the platform never
debits or credits a wallet for a lot's price, and pays out nothing. A join fee is
**not** sale money: it is prepaid platform credit (plan "Store credit wallet",
"Credit can only pay platform fees"). Refunding it on a cancel is the plan's own
rule for the MVP (plan "Refunds in the MVP": "only when a farmer or an admin
cancels an auction, ... a `refund` of their join fee". D-022, D-034). So this
story **does** write `refund` rows to `wallet_transaction`, using the `refund`
type already in the enum (`models/wallet-transaction.ts:5-11`). Nothing here
touches a lot's price, a payout balance or farmer payment.

**Every rule pinned:**

| Question | Answer | Source |
|---|---|---|
| Which statuses a farmer may cancel | `draft`, `pending_approval`, `scheduled`. `live`, `closed`, `cancelled` to 409 `auction_not_cancellable` "Lelang ini sudah berjalan, jadi tidak bisa dibatalkan sendiri. Hubungi admin." | AC3, D-022, D-031 |
| What the refund is | one `refund` (+) row per participant, equal to the `join_fee` (-) that customer's wallet actually recorded for this auction (`reference = auction_id`). Never `auction.join_fee`, never a recomputation | AC1. D-034. `steps/join-fee.ts:151-180` |
| Rp0 join (admin override) | no `join_fee` row was written, so no `refund` row is written for it - "refunds total exactly what was collected" | `chargeJoinFeeStep`'s `amount <= 0` branch |
| Listing fee | never refunded. `draft`/`pending_approval`: nothing was charged (D-020). `scheduled`: the charge stands | AC2, D-020 |
| Participants | rows are kept (audit). The auction is not joinable afterwards because only `scheduled`/`live` are (D-048) | AC1. D-048 |
| Bids | none can exist before `live` (bidding needs a `live` auction, `steps/bid.ts:111-117`), so a farmer cancel never touches a bid | verified code |
| Lots | **untouched, stay `open`.** D-035 lets only an admin write lot `cancelled`, and D-046 makes a cancelled auction never public, so no lot status is needed. The close job already skips them (its guard refuses a lot of a cancelled auction, `steps/lot.ts:56-57`) | D-035, D-046. Verified code |
| Second cancel | 409 (the first set `cancelled`), so no second refund batch | AC1. Lock |
| Suspended farm | 403 `validateSellerOpenStep` - D-054's exception covers only paid/shipped (and D-060 claims), not cancelling | D-054, D-060 |
| Retry / idempotence | the workflow locks `auction:<id>` and re-checks the status inside the lock: a retry after success is a 409, before any write it starts clean | CLAUDE.md section 8 |

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | /vendor/auctions/:id/cancel | **no** (T-060.1) | no body to 200 `{ auction: VendorAuction, refund: { participants: number, total: number } }` (`status: "cancelled"`, `total` = whole rupiah refunded). 400 non-empty body `"Pembatalan tidak memakai body."`. 403 `"Kebun Anda belum disetujui, jadi area petani belum terbuka."`. 404 `"Lelang tidak ditemukan."` (unknown or another farm's). 409 `auction_not_cancellable` |
| GET | /vendor/auctions and /vendor/auctions/:id | yes | unchanged shape. A cancelled auction reads `status: "cancelled"` |
| GET | /store/wallet | yes | shows the `refund` rows like any other entry (no shape change) |

#### Briefs

```text
Story: US-060 (task T-060.1)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria
- AC1: Every customer who joined gets a `refund` (+) of their join fee.
- AC2: The farmer's listing fee isn't refunded.
- AC3: The farmer can cancel only while the auction is `draft`, `pending_approval` or `scheduled`. Once it is `live`, the farmer's cancel is refused.

## Decisions in force
D-022/D-031: the three cancellable statuses; once live, only an admin.
D-034: a cancel refunds every join fee and nothing else.
D-020: the listing fee is charged only at approval; never refunded.
D-058: no sale money moves; a join fee is platform credit, so its refund IS a
ledger row of type `refund` (resolved in the story's readiness note).
D-054/D-060: not extended — cancelling keeps `validateSellerOpenStep`.
D-035: a farmer never writes lot `cancelled`; lots stay `open`.
D-055: Indonesian messages; the app keys on code/status.
CLAUDE.md §8: the ledger is append-only. One batched refund write, no
compensation; the status step compensates.

## Build
- Read guard `getCancellableAuctionStep({ auction_id, seller_id })`, under the
  `auction:<id>` lock: `query.graph` auction `id, seller_id, status,
  join_fee, fee_override_join_fee`. Missing or another seller → NOT_FOUND
  "Lelang tidak ditemukan." (no existence leak). Status not in
  `["draft","pending_approval","scheduled"]` → CONFLICT "Lelang ini sudah
  berjalan, jadi tidak bisa dibatalkan sendiri. Hubungi admin." code
  `auction_not_cancellable`. Returns `{ id, previous_status }`.
- Refund read step `getJoinFeeRefundsStep({ auction_id })`: `query.graph`
  `auction_participant` fields `id, customer_id, auction_id`; then ONE
  `query.graph` over `wallet_transaction` with fields `id, wallet_id, amount,
  created_by, reference, type` and filters `{ reference: auction_id,
  type: "join_fee" }`. Pair each participant with their own `join_fee` row via
  `created_by === participant.customer_id` (the charge step writes
  `created_by: customer_id`, steps/join-fee.ts:170-178). Build
  `[{ wallet_id, amount: <absolute join_fee amount>, reference: auction_id,
  created_by: "refund" }]`. A participant with no ledger row (Rp0 fee) gets no
  refund. Return the rows plus the total.
- Workflow src/workflows/cancel-auction.ts `{ seller_id, auction_id }`:
  1. lock `auction:<id>` (same key as approve/reject/start/close)
  2. `validateSellerOpenStep` (403 for a suspended farm)
  3. `getCancellableAuctionStep`
  4. `getJoinFeeRefundsStep`
  5. `setAuctionFieldsStep({ id, update: { status: "cancelled" } })` — existing
     step, compensates back to the previous status
  6. `refundJoinFeesStep`: ONE `createWalletTransactions(rows)` call (all rows or
     none at the DB). Last mutation, no compensation — the ledger is
     append-only; nothing that can abort runs after it. If the call throws,
     step 5 compensates and no row exists.
  7. release the lock; return `{ auction, refund: { participants: rows.length,
     total } }`.
- Route packages/api/src/api/vendor/auctions/[id]/cancel/route.ts (thin): reject a non-empty
  body with 400 "Pembatalan tidak memakai body."; identity from
  `req.seller_context!.seller_id`; 200 with the read-back `VendorAuction`
  (`getVendorAuctionDetail`'s mapper, without lots) and the refund envelope.
  Import `…/types/seller-context` (the tsc requirement).
- Mercur's /vendor catch-all authenticates the member; add a middlewares entry
  only if you use a body validator (a body check in the route is enough). Do not
  put a method-less matcher on `/vendor/auctions/:id/cancel`.
- `bun run codegen`.

## Start from
- packages/api/src/workflows/decide-auction.ts:25-100 (lock, guard, status step,
  charge as last mutation)
- packages/api/src/workflows/steps/join-fee.ts:128-160 (the charge shape and
  `created_by` convention a refund must mirror)
- packages/api/src/workflows/steps/auction.ts:424-451 (setAuctionFieldsStep's
  compensation)

## Do not touch
- apps/**; lot status/rows; the listing-fee charge; US-091's admin cancel; US-061

## Spec (packages/api/integration-tests/http/farmer-cancel-auction.spec.ts)
Seed an auction with 2 participants (each with a real `join_fee` charge via the
join workflow) and a listing fee charged (approve path).
- cancel a `scheduled` auction with 2 participants → 200, status `cancelled`,
  `refund.participants` 2; two `refund` (+) rows, each equal to that customer's
  `join_fee`; wallet balances rise by exactly those amounts; NO `listing_fee`
  refund row
- cancel a `draft` with no participants → 200, 0 refunds, no ledger row
- cancel a `pending_approval` → 200, `cancelled`
- a participant with an Rp0 join (admin override 0) → no refund row for them
- second cancel → 409 `auction_not_cancellable`, no second refund batch
- `live`, `closed`, `cancelled` → 409; another farm's auction → 404; unknown id → 404
- a suspended farm → 403; the auction stays `scheduled`
- non-empty body → 400, nothing written
- forced failure inside `refundJoinFeesStep` (test wrapper) → status back to
  `scheduled`, zero refund rows (append-only respected)
- auction lots still `open`, `winner_customer_id`/`final_price` null; a close-job
  run afterwards changes nothing (a lot of a cancelled auction is skipped)
- no `listing_fee` row with the auction id after cancel

## Cross-cutting checklist
- [ ] Money: whole-rupiah integers; the refund mirrors the charge exactly
- [ ] Ledger append-only: no update, no delete, one batched insert, no compensation
- [ ] Every mutation in a workflow; the route is thin; identity from `req.seller_context`
- [ ] D-055: Indonesian messages; codes on errors
- [ ] D-054: cancelling is NOT an exception — suspended → 403
- [ ] `bun run codegen`; `bun run tsc` clean in BOTH Koi apps

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list the generated cancel route
cd packages/api && bun run test:integration:http -- farmer-cancel-auction → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (route, body rule, 200 shape, every error)
+ the refund rule as built + the lot-status decision as built.
```

```text
Story: US-060 (task T-060.2)   Release: mvp
Agent: frontend (storefront-koi)   Expected: <=40 min
Starts after: T-060.1 and its codegen.

## Acceptance criteria
- AC3 (screen half): the cancel action is offered only while the auction is
  `draft`, `pending_approval` or `scheduled`, and never once it is `live`.

## Decisions in force
D-055: a 409 body is rewritten; the app writes its own copy and keys on status/code.
D-022/D-031: the three cancellable statuses. D-058's sale scope: the copy says
join fees return to the wallet and the listing fee does not.
A destructive action is confirmed first.

## Endpoint inventory
| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /vendor/auctions/:id | yes | `auction.status` drives visibility |
| POST | /vendor/auctions/:id/cancel | no → T-060.1, first | no body → 200 `{ auction, refund: { participants, total } }`; 403; 404; 409 `auction_not_cancellable` |

## Build (one surface: the farmer's auction detail page)
- src/lib/helpers/auction-cancel.ts (+ .test.ts): `canCancelAuction(status)` →
  true for `draft`, `pending_approval`, `scheduled`. `cancelFailureInfo({ status,
  code, message })` → 409 `auction_not_cancellable` uses the server message and
  sets refresh; 403/404 keep the server message; else the server's message.
- src/lib/data/auctions.ts: `cancelAuction(id)` beside `submitAuction`, same
  `{ success, error, refund }` result shape, `revalidatePath(farmAuctionHref(id))`
  and `revalidatePath(ROUTES.farmHome)`.
- components/AccountPage/components/CancelAuctionButton.tsx (client): an outline
  destructive button "Batalkan lelang" + confirm dialog. Confirmation copy names
  both money facts from AC1/AC2: "Biaya ikut lelang setiap peserta dikembalikan
  ke saldo mereka. Biaya pasang lelang tidak dikembalikan." On success toast
  "Lelang dibatalkan. {n} biaya ikut lelang dikembalikan." and
  `router.refresh()`; after that the page reads `cancelled` and the button is gone.
- EditAuction.tsx: render the button in the page head area when
  `canCancelAuction(auction.status)`; never on `live`/`closed`/`cancelled`.
  `auctionStatusLabel` already handles `cancelled`; no new label.

## Start from
- apps/storefront-koi/src/components/sections/AccountPage/components/SubmitAuctionButton.tsx
- apps/storefront-koi/src/components/sections/AccountPage/components/EditAuction.tsx:240-260 (head) and :415-425 (the read-only notice)
- apps/storefront-koi/src/lib/helpers/sold-lot-actions.test.ts (test style)

## Do not touch
- packages/api; apps/admin-koi; the submit flow; US-091's admin cancel

## Cross-cutting checklist
- [ ] Confirm before the destructive action; the copy states both money facts (AC1, AC2)
- [ ] D-055: 409 copy is the app's own; never key on message text
- [ ] No raw `fetch`; no client-side money maths (the server returns the total)
- [ ] UI task: render check on a draft auction (button), a live one (no button),
      and a cancel that succeeds
- [ ] `bun run check` clean

## Definition of done
cd apps/storefront-koi && bun run check → pass
render check (/akun/kebun/lelang/<draft> shows "Batalkan lelang"; after cancelling
the status reads "Dibatalkan" and the button is gone; /akun/kebun/lelang/<live>
shows no button; the wallet shows the refunds) → clean; screenshot path reported.
Report: standard header + render check result + screenshot path.
```

```text
Story: US-060 (task T-060.3)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify AC1–AC3. Decisions: D-020, D-022, D-031, D-034, D-035, D-048, D-054,
D-058 (its sale scope, not the join-fee refund), D-055.
Code under test: workflows/cancel-auction.ts, steps/auction-cancel.ts,
api/vendor/auctions/[id]/cancel/route.ts, CancelAuctionButton.tsx.
Commands (alone): bun run test:integration:http -- farmer-cancel-auction. Then
bun run check in storefront-koi.
Browser (render-check): /akun/kebun/lelang/<draft>, <scheduled with joiners>,
<live>; /akun/saldo after a cancel.
Watch for: a refund row larger or smaller than the charge; a `listing_fee`
refund anywhere; a refund for a Rp0 join; a second refund batch after a retry; a
cancel accepted on `live`/`closed`/`cancelled`; a farmer cancelling another
farm's auction (must be 404, not 403); lot statuses changed; bids touched; a
suspended farm allowed to cancel; a balance not equal to the ledger sum.
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

**Coverage:** AC1 to T-060.1, T-060.2 (confirmation copy), T-060.3. AC2 to
T-060.1, T-060.2, T-060.3. AC3 to T-060.1 (server), T-060.2 (screen), T-060.3.
Plan "Cancellations (MVP)" farmer-cancel bullet and "Refunds in the MVP" are
covered. The admin cancel (live auction, D-034) stays US-091.

### US-061 Claim videos are cleaned up - `done (evidence: qa PASS 2026-11-18 on claim-video-cleanup 8/8 + claims-read/won-lots 22 tests; Migration20261118114730; models/claim.ts:56; steps/claim.ts:485-537; jobs/delete-claim-videos.ts; workflows/delete-claim-video.ts:26-53; reads won-lots:264, vendor/claims:126, admin/claims:83; qa PASS)`
As the **platform**, I want claim videos deleted 30 days after a claim closes so
that storage stays bounded. *(Plan: Dead-on-arrival claims 7, D-027)*
- AC1: A claim is closed when its status is `confirmed` or `rejected` (D-027). Its video is deleted 30 days after it closed. The claim record stays.
- [x] T-061.1 [backend] The scheduled job deletes the files and keeps the claim record
- [x] T-061.1b [backend] `video_deleted_at` on the claim row and `has_video` derived from it on the three claim rows
- [x] T-061.2 [qa] Only `confirmed` or `rejected` claims closed more than 30 days ago are affected

**Accepted 2026-11-18.** AC1 checked against qa's evidence, line by line:
`Migration20261118114730.ts:6` adds `video_deleted_at timestamptz null`. The
model has it (`models/claim.ts:56`). The guard (`workflows/steps/claim.ts:485-537`)
closes `confirmed` at `confirmed_at`, `rejected` at `decided_at`, and skips
`closedAt >= now - 30d` (`:524-525`), so only strictly older rows pass, and
missing / already-deleted / not-closed rows skip. The job
(`jobs/delete-claim-videos.ts`) filters, pages 50 by `id ASC`, isolates one
failure per id, logs a summary and runs `0 3 * * *`. The read surfaces derive
`has_video` from `video_deleted_at` (`store/won-lots/route.ts:264`,
`vendor/claims/route.ts:126`, admin through `toClaimListRows` and
`admin/claims/route.ts:83`), and none returns `video_file_key`. No money, no
ledger row. qa: claim-video-cleanup 8/8, claims-read|won-lots 22 across 2
suites, test:unit 25/25, admin-koi check 58/58, storefront 238/238, plus the
browser check of `/klaim` and `/akun/kebun/terjual`. Complements qa's own spec
run. No fix rounds.

**Readiness 2026-11-18: ready (`todo`). Nothing blocks it. One ordering
dependency, no question.**
- **Ordering:** the "closed at" timestamp for `confirmed` is `confirmed_at`,
  added by **US-056 T-056.1a**. Start US-061 after that task lands. Do not add a
  second column for the same fact. `rejected` already has `decided_at`
  (`steps/claim.ts:257-299`).
- **Verified:** `src/jobs/` holds only `close-lots.ts` and `start-auctions.ts`
 - there is no cleanup job yet, so T-061.1 creates one. Nothing folds into
  `close-lots.ts` (its filter and log are about lot `end_time`).
- **Verified:** the File Module can delete by key,
  `fileModule.deleteFiles(id: string)` (`@medusajs/file` 2.21.2,
  `file-module-service.d.ts:16-17`), and the local provider's `delete` ignores
  `ENOENT` (`file-local/dist/services/local-file.js:115-130`), which is what
  makes a re-run harmless.
- **Verified:** `has_video` today is the constant `true` in three places
  (`api/store/won-lots/route.ts:245`, `api/vendor/claims/route.ts:119`,
  derived for the winner row through `readWonLotExtras`). After a delete it must
  become `false`, so the row needs one marker: `video_deleted_at`.
- The claim row itself is never deleted (AC1) and `video_file_key` stays where it
  is (a not-null column). No route ever returns it (D-018), and the two private
  video routes already 404 when the provider no longer has the file
  (`api/utils/private-image.ts:26-32`).
- No money: a delete writes no ledger row and touches no wallet (D-058).

**Rules pinned:**

| Question | Answer |
|---|---|
| Which job | a new `src/jobs/delete-claim-videos.ts`, `schedule: "0 3 * * *"` (daily 03:00), own log line. Not `close-lots.ts` |
| What marks a video deletable | claim `status` in `["confirmed","rejected"]` **and** its closed timestamp older than 30 days. Closed timestamp = `confirmed_at` for `confirmed`, `decided_at` for `rejected` (D-027, D-038) |
| Retention window | exactly **30 days** after closed. The row must be strictly older (`closed_at < now - 30 days`) |
| Idempotence | `video_deleted_at` is set only after the delete returns. The provider ignores `ENOENT`, so a crash between delete and update, or a re-run, cannot fail and writes no second delete of a live file |
| Batching | ids read page by page (`PAGE = 50`, `id ASC`) before processing, like `close-lots.ts:9-31`. One failure logged, the rest still run |
| What happens to the claim row | stays, every column unchanged, plus `video_deleted_at` (ISO). `has_video` becomes `false` |
| A non-closed claim | never touched: `open`, `approved`, `disputed`, `resolved` keep their video |
| A closed claim inside 30 days | untouched. `has_video` stays `true` |

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| - | (no new route) | - | - |
| GET | /vendor/claims | yes | `has_video` becomes `false` once the video is gone (T-061.1b) |
| GET | /admin/claims | yes | same change (T-061.1b) |
| GET | /store/won-lots and /store/won-lots/:id | yes | `claim.has_video` becomes `false` (T-061.1b) |
| GET | /vendor/claims/:id/video, /admin/claims/:id/video | yes | already 404 after deletion (provider read fails). No change needed |

#### Briefs

```text
Story: US-061 (task T-061.1b)   Release: mvp
Agent: backend   Expected: <=20 min
Starts after: US-056 T-056.1a (`confirmed_at` exists). Do this before T-061.1.

## Acceptance criteria
- AC1 (read half): the claim record stays, and the API says whether the video is
  still there.

## Decisions in force
D-018/D-040: the file is private; no key or URL in any response, ever.
D-027/D-038: closed = `confirmed` or `rejected`.
D-055: Indonesian messages where a user can see one (these routes show none for
this field). No money (D-058).

## Build
- Migration: add `video_deleted_at: model.dateTime().nullable()` to
  `models/claim.ts`; `bunx medusa db:generate moderation`. No data backfill.
- `has_video` becomes `video_deleted_at === null` in exactly three places:
  `api/store/won-lots/route.ts` (`readWonLotExtras` claim mapping, currently the
  comment "true by construction" at :205-206 and the value at :245),
  `api/vendor/claims/route.ts:119` (`toClaimListRows`), and the admin row inherits
  it (it maps through `toClaimListRows`). Add `video_deleted_at` to each claim
  read's `fields` list.
- Do not select or return `video_file_key` anywhere (unchanged).
- No route, no workflow, no money movement.

## Start from
- packages/api/src/api/store/won-lots/route.ts:190-260
- packages/api/src/api/vendor/claims/route.ts:100-125

## Do not touch
- apps/**; the claim status columns; the video routes; US-056's workflows

## Spec (append to packages/api/integration-tests/http/claims-read.spec.ts)
- a claim with `video_deleted_at` null → `has_video: true` on the winner row, the
  farmer row and the admin row
- set `video_deleted_at` (module update) → all three read `false`
- no response contains `video_file_key` or a URL in either case

## Cross-cutting checklist
- [ ] D-018: never a key or URL
- [ ] `bun run codegen`; `bun run tsc` clean in BOTH Koi apps
- [ ] No money, no ledger (D-058)

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run
cd packages/api && bun run test:integration:http -- claims-read → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + the three read changes + migration name.
```

```text
Story: US-061 (task T-061.1)   Release: mvp
Agent: backend   Expected: <=40 min
Starts after: T-061.1b.

## Acceptance criteria
- AC1: A claim is closed when its status is `confirmed` or `rejected` (D-027). Its video is deleted 30 days after it closed; the claim record stays.

## Decisions in force
D-027/D-038: closed statuses and their timestamps (`confirmed_at`, `decided_at`).
D-018/D-040: private file; only the job touches the bytes.
D-053 stands: nothing auto-confirms delivery; this job reads only claims.
No money (D-058). CLAUDE.md §9: a job fetches by id, runs a workflow, is idempotent and batches.

## Build
- Workflow src/workflows/delete-claim-video.ts `{ claim_id }`:
  1. lock `claim:<id>` (same key as the claim decisions)
  2. read step `getDeletableClaimStep`: `query.graph` claim `id, status,
     video_file_key, video_deleted_at, confirmed_at, decided_at`. Missing,
     already `video_deleted_at` set, status not in `["confirmed","rejected"]`, or
     `closedAt >= now - 30 days` → return `{ skip: true, reason }` (a skip, not an
     error). Else `{ skip: false, file_key }`.
  3. `when` skip false → `deleteClaimVideoFileStep`: resolve `Modules.FILE` and
     `deleteFiles(file_key)`; then `markClaimVideoDeletedStep` sets
     `video_deleted_at: new Date()`. Compensation on the mark is the previous
     null; the file delete has no compensation (a deleted private video is not
     recoverable, and the claim is closed so nothing reads it again).
  4. release the lock; return `{ deleted, skipped }`.
- Job src/jobs/delete-claim-videos.ts:
  - `collectIds` copied from `close-lots.ts:9-31` (page 50, `id ASC`), filter:
    `status: { $in: ["confirmed","rejected"] }` and
    `$or: [{ confirmed_at: { $lt: cutoff } }, { decided_at: { $lt: cutoff } }]`
    where `cutoff = new Date(Date.now() - 30*864e5)`. Add
    `video_deleted_at: null` to the filter so deleted rows leave the page.
  - per id: run the workflow in try/catch, count `deleted`/`skipped`/`failed`
    separately; one `logger.error` per failure.
  - one summary line: `delete-claim-videos: found N, deleted D, skipped S, failed F`.
  - `export const config = { name: "delete-claim-videos", schedule: "0 3 * * *" }`.
- Do not touch `close-lots.ts`, `start-auctions.ts` or any claim route.

## Start from
- packages/api/src/jobs/close-lots.ts (paging, per-id try/catch, summary log, config)
- packages/api/src/workflows/reject-claim.ts (lock + read guard + one mutation)
- packages/api/src/api/utils/private-image.ts:26-32 (`Modules.FILE` resolve)

## Do not touch
- apps/**; the claim model beyond T-061.1b's column; claim decision workflows;
  close-lots and start-auctions

## Spec (packages/api/integration-tests/http/claim-video-cleanup.spec.ts)
Seed claims through the module service, with a real private file per claim
(upload through the same step or `fileModule` write used by open-claim):
- `confirmed` with `confirmed_at` 31 days ago → file gone from the provider
  (`getAsBuffer` throws), `video_deleted_at` set, row still present with every
  other column unchanged, `has_video` false on all three routes
- `rejected` with `decided_at` 31 days ago → same
- `confirmed` 29 days ago → untouched, file still readable, `video_deleted_at` null
- `open`, `approved`, `disputed`, `resolved` with old timestamps → all untouched
  (no `confirmed_at`/`decided_at` is used for them)
- closed 31 days ago but `video_deleted_at` already set → skipped, no error
- file already missing on disk (delete out of band) → job still sets
  `video_deleted_at`, no thrown error (ENOENT ignored), summary says deleted
- run the job twice → second run deletes nothing, summary `deleted 0`
- one row forced to fail (test wrapper) → other rows still processed, job exits
  normally, `failed 1` in the log
- no ledger row, no wallet change (D-058)

## Cross-cutting checklist
- [ ] Idempotent by `video_deleted_at` + provider ENOENT handling; proven by the
      two-run case
- [ ] Batched: paged ids read first, then per-id workflow; no N+1 query per row
- [ ] Job is a plain handler; every mutation inside a workflow; lock per claim
- [ ] No key or URL ever returned; no money (D-058)
- [ ] `bun run tsc` clean; no route change so codegen only if T-061.1b changed types

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run test:integration:http -- claim-video-cleanup → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + the two timestamps used + the skip/deleted counts from
one live tick + migration name from T-061.1b.
```

```text
Story: US-061 (task T-061.2)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify AC1. Decisions: D-018, D-027, D-038, D-053, D-058.
Code under test: packages/api/src/jobs/delete-claim-videos.ts,
workflows/delete-claim-video.ts, steps/claim-video.ts,
models/claim.ts (`video_deleted_at`), the three claim read routes.
Commands (alone): bun run test:integration:http -- claim-video-cleanup; then --
claims-read.
Browser (render-check): /akun/kebun/terjual (farmer) and /klaim (admin) for a
claim whose video was deleted: no video control, no "Tidak ada video unboxing."
contradiction — say what the screen shows.
Watch for: a claim deleted inside the 30 days; a non-closed claim touched;
`resolved` treated as closed (it is not); the claim row deleted or a status
changed; `has_video` still true after the file is gone; a video route returning
bytes after deletion; a second run deleting again or throwing; the job failing
the whole batch on one bad row; a file key or URL in any payload; any money.
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

**Coverage:** AC1 to T-061.1b (the closed/closed-at facts and `has_video`),
T-061.1 (deletion and retention), T-061.2. Plan "Dead-on-arrival claims" item 7
("Videos are deleted 30 days after the claim is closed") is covered.

---

## Epic 6: Admin operations (Milestone 6)

### US-070 Admin manages users - `done (evidence: packages/api/integration-tests/http/admin-accounts.spec.ts 7/7 (:136 mask + ledger sum + derived ban + farm, :186 search/paging, :262 detail 404 Indonesian, :273 one audit row per reveal); packages/api/src/api/admin/accounts/route.ts:148 `maskPhone`, :151-152 derived `active_strikes`/`banned`, :163-185 `q`/`limit`/`offset`, :58-102 batched wallet + seller reads (4 queries, no N+1); packages/api/src/workflows/reveal-customer-pii.ts:19-33 (read + audit in one workflow); packages/api/src/api/admin/customers/[id]/reveal/route.ts:15-31 (POST, identity from auth_context, `/admin` auth only); apps/admin-koi/src/app/(app)/pengguna/page.tsx:61 search, :71 cap notice, :90 masked phone, :104-105 ban badge; pengguna/[id]/page.tsx:52 Indonesian not-found, :119 reveal, :150 wallet, :185 tabs; components/AccountTabs.tsx:29 StrikePanel reused, :47 "Menampilkan N dari M laporan."; admin-koi `bun run check` 62/62, lint + tsc clean both Koi apps; qa PASS fix round 1. Not verified: no pager on the users list (search + cap notice instead); wallet/report error states; browser verification is qa's, not re-run here. T-058.4b delivered by the Laporan tab)`
**Depends on:** US-092 (masking of phone and NIK, the full value only through the logged reveal, D-042).
As an **admin**, I want to see users with their strikes and bans so that I can
act on bad actors. *(Plan: Users and roles, Strikes)*
**PII (D-039, D-042):** phone and NIK on these screens are masked, as on every admin route. The full value only through the logged reveal. US-092 applies.
- [x] T-070.1a [backend] `/admin/accounts` list and detail (wallet, strikes, ban, farm), masked
- [x] T-070.1b [backend] `POST /admin/customers/:id/reveal` for the phone, one audit row
- [x] T-070.2a [admin] `/pengguna` list with search
- [x] T-070.2b [admin] `/pengguna/[id]` profile, masked phone + reveal, wallet
- [x] T-070.2c [admin] Strike and Laporan tabs on the user page
- [x] T-070.3 [qa] Masked everywhere, reveal logs one row, ban state derived, no N+1

**Accepted 2026-11-20** (was ready 2026-11-18). The masking half of
US-092 is in the tree (`utils/mask.ts:15-50`, the global `/admin` response mask at
`api/middlewares.ts:306-308`, the farm queue's masked fields at
`api/admin/farms/route.ts:194-218`, the logged reveal at
`api/admin/farms/[id]/reveal/route.ts` + `steps/pii-reveal.ts`). US-092's
column-level encryption (AC1/AC2) is still unbuilt. This story stores no PII, so
it is not a dependency - say so if qa asks. No new owner question.

**What "manages users" covers, pinned:**

| Action | In this story? | Where / why |
|---|---|---|
| View a user list and one user's detail, with wallet balance, strikes and derived ban | **yes** | T-070.1a, T-070.2a/.2b |
| Search by name or email | **yes** | an admin cannot pick a user from an unfiltered list |
| Give / remove a strike | **yes, by reusing US-059's panel and routes** | AC1 of US-059. Ban is derived (`active_count >= 2`) and `mvp-Q49` covers automatic vs explicit |
| Reveal a user's own phone (logged) | **yes** | D-042 requires a reveal for a full value. Only the farm reveal exists today and it is farm-scoped |
| Suspend a farm | **no** | stays on `/kebun` (`POST /admin/sellers/:id/suspend`, reason enforced at `middlewares.ts:670`). D-054/D-060 untouched |
| Ban a customer by hand | **no separate action** | D-028 means "ban by giving strikes". An explicit ban is `mvp-Q49`'s question, not built here |
| Reset a password / edit profile data | **no** | no route exists for it in the plan, Mercur or the tree. Out of scope |

**PII per field, pinned (D-042/D-045):**

| Field | List | Detail | Full value |
|---|---|---|---|
| Name | full | full | - (not in D-042's masked set, the report and claim rows already show full names) |
| Email | full | full | - (already returned by `/admin/farms`) |
| Phone | `maskPhone` | `maskPhone` | only `POST /admin/customers/:id/reveal`, one audit row |
| NIK | not shown | not shown | stays on `/kebun` (already masked there) |
| Bank account | not shown | not shown | stays on `/kebun` |
| Wallet | balance only | balance + 20 latest ledger rows | - |

**A suspend reason is mandatory (D-041) - but this story adds no suspend.** If
one is ever added, `POST /admin/sellers/:id/suspend` already refuses a blank
reason (`middlewares.ts:239-252`), and a customer ban would need the same rule.

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /admin/accounts | **no** (T-070.1a) | `?q=&limit=&offset=` to `{ accounts: [{ id, first_name, last_name, email, phone, created_at, balance, active_strikes, banned, farm: { id, name, status } \| null }], count, limit, offset }`. Phone masked. 400 `"Kata kunci terlalu panjang."` (>100) |
| GET | /admin/accounts/:id | **no** (T-070.1a) | `{ account: { …same row } }`. 404 `"Akun tidak ditemukan."` |
| POST | /admin/customers/:id/reveal | **no** (T-070.1b) | body `{ field: "phone" }` to 200 `{ field, value }`. One `pii_reveal_audit` row (`record_type: "customer"`, `field: "phone"`). 400 `"Kolom yang bisa ditampilkan hanya nomor telepon."`. 404 `"Akun tidak ditemukan."` |
| GET | /admin/customers/:id/wallet | yes (US-013) | `{ balance, transactions, count, limit, offset }` - reuse |
| GET | /admin/strikes?customer_id=:id | yes (US-059) | history + `active_count` + `banned` - reuse |
| POST | /admin/strikes, POST /admin/strikes/:id/remove | yes (US-059) | reuse. The panel lives on the user page |
| GET | /admin/reports?winner_id=:id | yes (US-058 T-058.3) | all time (D-037) - reuse |
| POST | /admin/sellers/:id/suspend | yes (Mercur) | **not used here** |

#### Briefs

```text
Story: US-070 (task T-070.1a)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria
- T-070.1a: an admin reads a user list and one user's detail with wallet,
  strikes and ban status.
- AC (PII): phone masked everywhere; names/emails as on the existing admin rows.

## Decisions in force
D-002: `/admin/*` only; Medusa's /admin auth is the guard.
D-042/D-045: admins get the mask; no full PII on any response.
D-037: the strike/ban state is the derived `active_count >= 2`, no ban table.
D-055: Indonesian messages; apps key on status/code.
D-058: the wallet is read only; no ledger write.

## Endpoint inventory
| GET | /admin/accounts | no, this task |
| GET | /admin/accounts/:id | no, this task |

## Build
- src/api/admin/accounts/validators.ts: `AdminGetAccountsParams`
  `{ q: z.string().trim().max(100).optional(), limit, offset }` (same bounds as
  admin claims); an Indonesian message via refine for >100.
- src/api/admin/accounts/route.ts (GET):
  - `query.graph` on `customer`, fields `id, first_name, last_name, email, phone,
    created_at, wallet.id`, filters `q ? { $or: [{ email: { $ilike: `%q%` } },
    { first_name: { $ilike: `%q%` } }, { last_name: { $ilike: `%q%` } }] } : {}`,
    `created_at DESC`, paginated. `$ilike` and `$or` are supported by Query
    (Medusa docs, "Apply Filters" / OperatorMap).
  - ONE batched `wallet_transaction` read for the page's wallet ids
    (`wallet_id: { $in: ids }`, fields `amount`), summed per wallet in memory.
    Never call `walletBalance` per row.
  - ONE batched `seller` read for the page's emails: fields
    `id, name, status, members.email`, filter `{ members: { email: { $in: emails } } }`;
    map email → seller. If that relation filter fails in the spec, fall back to
    one unfiltered-by-email read and match in memory — say which you used.
  - `readActiveStrikeCounts(query, ids)` (utils/strike.ts:38) for strikes/banned.
  - Mask with `maskPhone` (utils/mask.ts:46); return the same row shape for
    `/accounts/:id` (one customer, one wallet read, one seller read).
  - 404 on the detail route with `"Akun tidak ditemukan."`.
- middlewares.ts: `validateAndTransformQuery(AdminGetAccountsParams, { defaults: [],
  isList: true, defaultLimit: 20 })` on GET /admin/accounts.
- `bun run codegen`.

## Start from
- packages/api/src/api/admin/reports/route.ts:37-160 (batched lot read + strike read + row mapper)
- packages/api/src/api/admin/farms/route.ts:132-178 (`applicantsByEmail`: email → customer batching)
- packages/api/src/api/admin/customers/[id]/wallet/route.ts (wallet read to reuse)
- packages/api/src/utils/strike.ts:38-64 (`readActiveStrikeCounts`)

## Do not touch
- apps/**; Mercur's `/admin/customers` catch-all; the farm, strike and report routes.

## Spec (packages/api/integration-tests/http/admin-accounts.spec.ts)
- two customers seeded; one with 2 active strikes (insert via the moderation
  service) → `banned: true`, the other `false`
- `?q=` matches an email substring and a last-name substring, case-insensitively;
  a blank/absent `q` lists all, newest first; `limit`/`offset` and `count`
- a farmer customer's row carries `farm: { id, name, status }`; a plain customer
  has `farm: null`
- `balance` equals the sum of that wallet's ledger rows
- serialised JSON has no `ktp_nik`, bank field, address or password; `phone`
  contains `*`
- detail 404 for an unknown id; no admin token → 401/403

## Cross-cutting checklist
- [ ] Read only: `query.graph`, no workflow, no write
- [ ] One batched read per concern; no per-row query
- [ ] D-042/D-045: phone masked, nothing else about a person leaks
- [ ] D-055: the 400 and 404 are Indonesian, written here
- [ ] `bun run codegen`; both Koi apps' `bun run tsc` clean

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list `admin.accounts` and its `$id`
cd packages/api && bun run test:integration:http -- admin-accounts → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract (both routes, shapes, errors) + which
seller-by-email read you used.
```

```text
Story: US-070 (task T-070.1b)   Release: mvp
Agent: backend   Expected: <=30 min
Starts after: T-070.1a.

## Acceptance criteria
- The phone on `/pengguna` is reachable in full only through a logged reveal (D-042).

## Decisions in force
D-042: one audit row per reveal, with who, when, record and field.
D-045: self-view is the only unmasked non-reveal path; admins are not exempt.
D-055: Indonesian messages.

## Endpoint inventory
| POST | /admin/customers/:id/reveal | no, this task |

## Build
- src/api/admin/customers/[id]/reveal/route.ts: body `{ field: "phone" }` (strict),
  calls `revealCustomerPiiWorkflow`; returns `{ field, value }` after the audit row
  (same order as the farm reveal).
- src/workflows/reveal-customer-pii.ts + a read step beside
  `readFarmPiiStep` (steps/pii-reveal.ts): read `customer.phone`; 404
  `"Akun tidak ditemukan."`; `createPiiRevealAuditStep({ record_type: "customer",
  record_id: customer_id, field: "phone", actor_* from req.auth_context })`.
- No change to `src/api/utils/mask-response.ts`: `maskPii` only rewrites keys
  named `phone`, `ktp_nik` and `payment_details`, and the reveal's payload is
  `{ field, value }`, so the full number is not re-masked. Verify that in the
  spec: the 200 body's `value` is not starred.
- validators.ts beside the farm reveal's; middlewares entry for the POST.
- `bun run codegen`.

## Start from
- packages/api/src/workflows/reveal-farm-pii.ts:15-40
- packages/api/src/workflows/steps/pii-reveal.ts:57-90 (`createPiiRevealAuditStep`)
- packages/api/src/api/admin/farms/[id]/reveal/route.ts

## Do not touch
- apps/**; the farm reveal; `maskPii`'s field rules; US-070/091 screens.

## Spec (append to admin-accounts.spec.ts)
- reveal → 200 full phone, exactly one `pii_reveal_audit` row with actor = admin,
  record_type `customer`, record_id = the customer, field `phone`
- unknown customer → 404, zero audit rows
- `{ field: "ktp_nik" }` → 400, no audit row
- a second reveal writes a second row (append-only)
- the list route still returns the mask after a reveal (nothing stored changed)

## Cross-cutting checklist
- [ ] The value is returned only after the audit row exists
- [ ] No PHI/PII in logs; no phone in the audit row beyond `field`
- [ ] `bun run codegen`; both Koi apps' tsc clean

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list `admin.customers.$id.reveal`
cd packages/api && bun run test:integration:http -- admin-accounts → pass (alone)
cd apps/admin-koi && bun run tsc → clean
Report: standard header + the reveal contract + the audit row fields.
```

```text
Story: US-070 (task T-070.2a)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=45 min
Starts after: T-070.1a codegen.

## Acceptance criteria
- T-070.2a: an operator finds a user and sees name, email, masked phone, wallet
  balance, strikes and the ban state.

## Decisions in force
D-002: this app only. D-042/D-045: phone stays masked; no reveal on this screen
(the detail owns it). D-055: Indonesian copy. Admin-koi rule: every server
action calls `requireAdmin()` itself.

## Endpoint inventory
| GET | /admin/accounts | no → T-070.1a, first | `{ accounts, count, limit, offset }`; `?q=` |
| GET | /admin/accounts/:id | no → T-070.1a | `{ account }` |

## Build (one surface: the `/pengguna` list)
- src/const/routes.ts: keep `users: '/pengguna'` and add
  `export const userHref = (id: string) => `${ROUTES.users}/${id}`` beside the
  map (the storefront's `lotHref` shape, `apps/storefront-koi/src/const/routes.ts:76`).
- src/const/nav.ts: flip `users.ready` to `true`, hint stays as written.
- src/lib/data/accounts.ts: `listAccounts(q, limit, offset)` and `getAccount(id)`,
  each calling `requireAdmin(ROUTES.users)` first; the same narrow cast as
  `farms.ts:88` (query validated into `validatedQuery`).
- src/app/(app)/pengguna/page.tsx: `requireAdmin(ROUTES.users)`; reads
  `searchParams.q`; a plain GET form (no client debounce); passes rows to
  `AccountList.tsx`.
- src/components/AccountList.tsx: rows with name, email, masked phone, balance
  formatted `id-ID`, `active_strikes` and a `Diblokir` / `Tidak diblokir` badge,
  farm name when present; each row links to `/pengguna/<id>`; empty copy
  "Tidak ada akun yang cocok."; loading/error states like `FarmQueue.tsx:59-103`.
- src/lib/helpers/account-format.ts (+ test): `accountName`, `banLabel` (reuse
  `strike-format.ts:22-24` if it fits), `formatJoinedAt`.

## Start from
- apps/admin-koi/src/components/FarmQueue.tsx:59-107 (queue shell, empty/error)
- apps/admin-koi/src/lib/data/farms.ts:80-125 (guarded list + cast)
- apps/admin-koi/src/components/ReportQueue.tsx:38-90 (row layout)

## Do not touch
- packages/api; apps/storefront-koi; the detail page (T-070.2b); strikes UI.

## Cross-cutting checklist
- [ ] `requireAdmin(ROUTES.users)` in the data function, not only the page
- [ ] No raw `fetch`; no money maths
- [ ] No reveal button, no NIK, no bank field
- [ ] Render check `/pengguna` (empty, one farmer, one banned customer)

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (/pengguna as admin@koi.dev: search by email, a banned row shows
"Diblokir", a farmer row shows the farm) → clean; screenshot path reported.
Report: standard header + render check + screenshot path.
```

```text
Story: US-070 (task T-070.2b)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=45 min
Starts after: T-070.1b codegen.

## Acceptance criteria
- The detail shows the masked phone, reveals the full one on an explicit click
  (one audit row), and shows the wallet balance and recent ledger.
- T-070.1a: wallet and ban state visible for one account.

## Decisions in force
D-042: the reveal is the only path to the full value and is click-only (never on
render). D-055: Indonesian copy. Admin-koi rule: guarded server actions.

## Endpoint inventory
| GET | /admin/accounts/:id | yes (T-070.1a) | `{ account }` |
| POST | /admin/customers/:id/reveal | yes (T-070.1b) | `{ field: "phone" }` → `{ field, value }` |
| GET | /admin/customers/:id/wallet | yes (US-013) | `{ balance, transactions, count, limit, offset }` |

## Build (one surface: `/pengguna/[id]`, profile + wallet)
- src/app/(app)/pengguna/[id]/page.tsx: `requireAdmin(ROUTES.users)`;
  `getAccount`, `getAccountWallet` (new, in `accounts.ts`: `requireAdmin(ROUTES.users)`
  then `sdk.admin.customers.$id.wallet.query` — do **not** call
  `wallet-adjustments.ts`'s `getCustomerWallet`, whose guard is
  `ROUTES.adjustments`); not-found copy.
- src/lib/data/accounts.ts: `revealCustomerPhone(id)` calling the reveal route
  with the existing header helper; returns `{ success, value } | { success:false, error }`.
- src/components/AccountDetail.tsx: header (name, email, joined, farm, ban
  badge), a `RevealValue`-shaped phone control copied from `FarmQueue.tsx:261-328`
  (idle → "Tampilkan" → full value; never auto-fetch), then the wallet block:
  balance + 20 rows with `walletTransactionTypeLabel` and `formatRupiah`
  (`lib/helpers/wallet-format.ts`). Tabs live here; the Strike and Laporan tabs
  are T-070.2c.
- Wallet/transactions formatting: reuse, never re-derive.

## Start from
- apps/admin-koi/src/components/FarmQueue.tsx:261-328 (`RevealValue`)
- apps/admin-koi/src/components/BalanceCorrection.tsx (wallet rows)
- apps/admin-koi/src/lib/data/wallet-adjustments.ts:85-98 (the `$id.wallet.query`
  call shape to copy; the guard there is not reusable)

## Do not touch
- packages/api; apps/storefront-koi; the list page; the strike/report tabs.

## Cross-cutting checklist
- [ ] The reveal fires only from the click; one click = one call (one audit row)
- [ ] Phone is masked until revealed; masked again on refresh
- [ ] Money `id-ID`, integers only, no client maths
- [ ] Render check `/pengguna/<id>`: reveal on/off, wallet rows, signed out → `/masuk`

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (/pengguna/<seeded id> as admin@koi.dev: masked phone → "Tampilkan"
→ full; wallet balance and rows; a refresh returns to the mask) → clean;
screenshot path reported.
Report: standard header + render check + screenshot path.
```

```text
Story: US-070 (task T-070.2c)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=35 min
Starts after: T-070.2b (the page's tabs).

## Acceptance criteria
- An admin acts on a bad actor from the user page: gives or removes a strike with
  a written reason; reads that user's unpaid reports.
- T-070.1a: strikes and ban status on one user.

## Decisions in force
D-041/D-015: a written reason is mandatory; the UI refuses a blank one.
D-028/mvp-Q49: no ban button — the second active strike is the ban.
D-042: strike and report rows carry no phone/NIK/bank.
D-055: the app writes its own copy on 400/404; never keys on message text.

## Endpoint inventory
| GET | /admin/strikes?customer_id=:id | yes (US-059) | `{ strikes, active_count, banned, count, limit, offset }` |
| POST | /admin/strikes | yes (US-059) | `{ customer_id, reason_type, reason }` → `{ strike, ban }` |
| POST | /admin/strikes/:id/remove | yes (US-059) | `{ reason }` → `{ strike, ban }` |
| GET | /admin/reports?winner_id=:id | yes (US-058 T-058.3) | report rows, all time |

## Build (two tabs on `/pengguna/[id]`)
- "Strike" tab: render the existing `StrikePanel` (`components/StrikePanel.tsx`)
  with `customerId={account.id}`, `target={{ customer_id: account.id }}`,
  `defaultReasonType="winner_unpaid"`. Do not fork the panel.
- "Laporan" tab: `listWinnerReports(account.id)` — add it beside `listReports`
  (`lib/data/reports.ts:48-62`) passing `winner_id`, guarded on
  `requireAdmin(ROUTES.users)` — rendered read-only in `ReportQueue`'s row shape
  (or a compact list); empty copy "Tidak ada laporan untuk akun ini."
- `@koi/ui/primitives/tabs`, keyboard-reachable, like `/kebun` uses tabs.

## Start from
- apps/admin-koi/src/components/StrikePanel.tsx:31-120 (props and history)
- apps/admin-koi/src/components/ReportQueue.tsx:38-120 (row)
- apps/admin-koi/src/components/FarmQueue.tsx:60-103 (tab shell)

## Do not touch
- packages/api; the strike panel itself; the wallet/profile tab; US-071's tab.

## Cross-cutting checklist
- [ ] The panel's own writes stay the only strike mutation; no new route
- [ ] Confirmation + required reason; blank refused on the client too
- [ ] No PII beyond names and reasons
- [ ] Render check: give a first strike, a second → "Diblokir", remove → "Tidak diblokir"

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (/pengguna/<id> as admin@koi.dev, seeded customer with 1 strike:
give a second → badge "Diblokir"; remove one → "Tidak diblokir"; Laporan tab
lists that winner's reports) → clean; screenshot path reported.
Report: standard header + render check + screenshot path.
```

```text
Story: US-070 (task T-070.3)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
Verify the story's ACs (view users with strikes and bans; phone masked; full
phone only through the logged reveal). Decisions: D-002, D-028, D-037, D-041,
D-042, D-045, D-055.
Code under test: api/admin/accounts/**, api/admin/customers/[id]/reveal/route.ts,
workflows/reveal-customer-pii.ts, api/utils/mask-response.ts:148,
components/AccountList.tsx, AccountDetail.tsx, the two tabs.
Commands (alone): bun run test:integration:http -- admin-accounts. Then
bun run check in admin-koi.
Browser (render-check): /pengguna with search, a farmer row, a 2-strike customer;
/pengguna/<id> for each; signed out → /masuk.
Watch for: a full phone anywhere in the list payload or page source; the reveal
writing two audit rows for one click; a second reveal not writing a row; a bid
or strike count off by one; a banned state from one strike; an N+1 read (say how
you checked); the list showing a full name/email that conflicts with D-042 (it
does not — names and emails are not in the masked set).
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

**Coverage:** plan "Users and roles" (the Admin row: strikes and bans, moderating
users) and "Strikes" (ban state visible) to T-070.1a, .1b, .2a - .2c, .3. Plan
"Personal data protection" (masked admin screens, logged reveal) to T-070.1b,
.2b, .3. The ban action itself is US-059's. `mvp-Q49` covers whether it stays
Derived.

### US-071 Admin spots shill bidding - `done (evidence: packages/api/integration-tests/http/admin-farm-bidders.spec.ts 8/8 (:351-382 before/after snapshots of `strike`, `lot_report`, `customer`, `seller` unchanged); packages/api/src/utils/shill.ts:6 `isShillShare` (`farmBids * 2 >= totalBids`, `farmBids > 0`), :11 `isShillUnpaid` (`>= 2`); packages/api/src/utils/__tests__/shill.unit.spec.ts 3/3; packages/api/src/api/admin/farms/[id]/bidders/route.ts:85-100 farm bid read, :93-95 `removed_at == null` filter, :140-143 total-bid read with the same filter (removed bids out of numerator and denominator), route is `query.graph` + `res.json` only; apps/admin-koi/src/components/FarmBidders.tsx:58-75 flagged row + `Perlu ditinjau` badge, :60-75 both flag badges; mounted at apps/admin-koi/src/app/(app)/pengguna/[id]/page.tsx:87,136 (farmers only); qa PASS, 0 bugs; thresholds checked both ways 5/10 flagged, 5/11 not, 6/11 flagged, 1 unpaid not, 2 unpaid flagged; qa recomputed all four columns by SQL and matched rendered values (Siti 19/4/2/0, Budi 11/4/1/0, Agus 1/1/0/0). Observation, not a bug: route.ts:8 imports the plain `winnersById` query helper from `api/vendor/claims/route.ts` — a cross-route helper import, not a cross-module service call)`
As an **admin**, I want to see bid patterns per bidder and farmer so that I can
spot shill bidding. *(Plan: Fair play, D-028, D-037)*
**Depends on:** US-058 (non-payment reports).
- AC1: For each farmer, a bidder table shows bidder, bid count, lots bid on, wins and unpaid wins. An unpaid win is a non-payment report from that farmer on that bidder (US-058). Every count covers all time (D-037).
- AC2: A bidder is flagged when at least 50% of their bids are on that farmer's lots, or when they have at least 2 unpaid wins from that farmer.
- AC3: Flags take no automatic action. The admin bans by hand (US-059, US-070).
- [x] T-071.1 [backend] `/admin` read route: per-farmer bidder table with the two flags (read only, `query.graph`) *(ticked 2026-11-20 at US-071 acceptance)*
- [x] T-071.2 [admin] Bidder table on the user page, flagged rows marked *(ticked 2026-11-20 at US-071 acceptance)*
- [x] T-071.3 [qa] Flag thresholds at exactly 50% and exactly 2 unpaid wins. A flag changes no account *(ticked 2026-11-20 at US-071 acceptance)*

**Readiness 2026-11-18: ready (`todo`). Nothing blocks it.** The report table
this story counts exists in the working tree (`modules/moderation/models/lot-report.ts`,
`api/admin/reports/route.ts`, `api/vendor/sold-lots/[id]/report` - US-058
is still `todo` but its files are present, untracked). US-058's acceptance is
not this story's gate. If it is rejected, this story's counts have no source and
T-071.1 must wait. The table's `seller_id`/`winner_customer_id` and the report
per lot are what D-037 defines.

**Exact flag maths, pinned** (`bidder` = one `customer_id`, `farmer` = one
`seller_id`. Every count all time, D-037):

| Column | Definition |
|---|---|
| bid count (`farm_bids`) | count of that bidder's `bid` rows on lots of that farmer's auctions, **excluding removed bids** |
| lots bid on | distinct lot ids among those rows |
| wins | lots of that farmer with `winner_customer_id = bidder` and status in `won, paid, shipped, delivered, claimed` (a cancelled/unsold lot never had a winner) |
| unpaid wins | count of `lot_report` rows with `seller_id = farmer` and `winner_customer_id = bidder` (a report stays a report even if the lot is later marked paid - D-037, US-058) |
| total bid count (`total_bids`) | count of **all** that bidder's `bid` rows on any lot, any farmer, removed excluded |
| flag A (share) | `farm_bids * 2 >= total_bids` (at least 50%, 0 excluded because a row needs `farm_bids > 0`) |
| flag B (unpaid) | `unpaid_wins >= 2` |
| flagged | flag A or flag B |

Removed bids are excluded from every bid count because US-072 AC2 says a removed
bid does not count. No automatic action exists anywhere: the route is read-only,
writes nothing, and T-071.3 asserts no strike, ban, seller status or customer row
changes.

**PII on this table, pinned:** the row carries the bidder's full `name` and the
opaque `customer_id` (it links to `/pengguna/<id>`, where the strike is given).
No phone, email, NIK, bank or address. D-042 masks phone/NIK/bank/account
holder, not names, and every existing admin row already returns a full name
(`api/admin/reports/route.ts:74-85` shows `winner.name`). D-051's masked-bidder
format governs **public** pages only and is not used here. Masking the name
without a lookup would leave the admin unable to identify the bidder.

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| GET | /admin/farms/:id/bidders | **no** (T-071.1) | `?limit=&offset=` to `{ seller: { id, name }, bidders: [{ customer_id, name, bid_count, lots_bid_on, wins, unpaid_wins, flags: { share: boolean, unpaid: boolean }, flagged }], count, limit, offset }`. Full `name`, no contact field. 404 `"Kebun tidak ditemukan."` |
| GET | /admin/accounts/:id | no to US-070 T-070.1a | the user page this table sits on |
| POST | /admin/strikes | yes (US-059) | the ban by hand happens there, not here |

#### Briefs

```text
Story: US-071 (task T-071.1)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria
- AC1: for each farmer, bidder, bid count, lots bid on, wins, unpaid wins; an
  unpaid win is a US-058 report from that farmer; all counts all time.
- AC2: flagged at >=50% of the bidder's bids on that farmer's lots, or >=2 unpaid
  wins from that farmer.
- AC3: flags take no automatic action.

## Decisions in force
D-028: the table exists for a human ban; no action here.
D-037: unpaid win = the lot_report row; every count all time.
D-051/D-042: D-051's mask is for public pages; this admin table shows a full
name (like the report rows) and no contact field.
D-055: Indonesian 404.
CLAUDE.md §9: read-only route, `query.graph`, thin.

## Endpoint inventory
| GET | /admin/farms/:id/bidders | no, this task |

## Build
- src/api/admin/farms/[id]/bidders/validators.ts: `limit`/`offset` like the other
  admin params (default 50, max 100).
- src/api/admin/farms/[id]/bidders/route.ts (GET):
  1. seller exists? `query.graph` seller fields `id, name`; else 404
     "Kebun tidak ditemukan."
  2. lots: `query.graph` `lot` fields `id, status, winner_customer_id` filter
     `{ auction: { seller_id: id } }` (same-module relation filter).
  3. farm bids: `query.graph` `bid` fields `id, customer_id, amount, lot_id,
     removed_at` filter `{ lot_id: { $in: lotIds } }`; drop `removed_at != null`
     in memory.
  4. per bidder: `farm_bids`, distinct `lots`, `wins` from step 2.
  5. unpaid: `query.graph` `lot_report` fields `winner_customer_id` filter
     `{ seller_id: id }`; count per winner.
  6. denominator: `query.graph` `bid` fields `customer_id, removed_at` filter
     `{ customer_id: { $in: biddersOfFarm } }`; drop removed; count per bidder.
  7. `share = farm_bids * 2 >= total_bids`; `unpaid = unpaid_wins >= 2`;
     `flagged = share || unpaid`.
  8. names: one `query.graph` `customer` fields `id, first_name, last_name` for
     the page's bidders; join into `name` (full, like the report rows).
  9. sort flagged first, then `farm_bids` DESC; paginate after the computation
     (count = number of bidders).
- Put the pure maths in `src/utils/shill.ts` + `__tests__/shill.unit.spec.ts`
  (`isShillShare(farmBids, totalBids)`, `isShillUnpaid(n)`) so the boundary cases
  are unit-tested.
- middlewares.ts: query validator for GET /admin/farms/:id/bidders.
- `bun run codegen`.

## Start from
- packages/api/src/api/admin/reports/route.ts:37-160 (batched reads + `winnersById` name map)
- packages/api/src/utils/strike.ts:38-64 (batched count pattern to copy)

## Do not touch
- apps/**; the lot_report table/model; any bid write; strikes; US-072.

## Spec (packages/api/integration-tests/http/admin-shill-bidders.spec.ts)
- 10 bids total for A, 5 on the farm → `flagged` true (exactly 50%)
- 5 of 11 → false; 6 of 11 → true
- 1 unpaid report → false; 2 → true, even when the lots were later paid
- a bid 2 years old counts (all time)
- a removed bid is not counted in either side of the ratio
- a bidder with no bids on the farm but a report? impossible; report-only row must
  not appear (a bidder row needs `farm_bids > 0`) — assert it
- no writes: count `strike`, `lot_report`, `customer`, `seller` rows before/after
- unknown farm → 404; no admin token → 401/403
- serialised JSON has no phone, email, NIK, bank or address; a full name is
  present (the table needs it) and `customer_id` is present (to link)

## Cross-cutting checklist
- [ ] Pure maths in `utils/shill.ts`, unit-tested at both exact thresholds
- [ ] One batched read per concern; no per-row query
- [ ] Full name + opaque id only; no phone, email, NIK or bank field selected
- [ ] No write anywhere; no workflow
- [ ] `bun run codegen`; both Koi apps' tsc clean

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run test:unit → the shill unit spec passes
cd packages/api && bun run codegen → run; list `admin.farms.$id.bidders`
cd packages/api && bun run test:integration:http -- admin-shill-bidders → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract + the four formulas as built.
```

```text
Story: US-071 (task T-071.2)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=40 min
Starts after: T-071.1 codegen AND US-070 T-070.2b (the user page's tabs).

## Acceptance criteria
- AC1/AC2 on screen: the farmer's bidder table with the five counts and the flags.
- AC3: no action button on the row; the ban is given on the Strike tab.

## Decisions in force
D-002: this app only. D-028: a flag never acts. D-037: labels say "sepanjang waktu".
D-042: no contact field on the row; the name and opaque id are shown as the
backend returns them (D-051's mask is for public pages). D-055: Indonesian copy.

## Endpoint inventory
| GET | /admin/farms/:id/bidders | no → T-071.1, first | `{ seller, bidders, count, limit, offset }` |

## Build (one surface: the "Pola bid" tab on `/pengguna/[id]`)
- src/lib/data/bidders.ts: `listFarmBidders(farmId)`, `requireAdmin(ROUTES.users)`.
- src/components/ShillTable.tsx: columns Bidder (name as returned) · Jumlah bid · Lot ·
  Menang · Menang belum dibayar · Tanda. A flagged row gets a `Badge` "Ditandai"
  (tone urgent) and a caption "Ditandai bila ≥50% bid di kebun ini atau ≥2
  kemenangan belum dibayar. Tanda tidak memblokir akun."
- Each row links to `/pengguna/<customer_id>`; no strike button here.
- Empty copy "Belum ada bid di kebun ini."; the tab renders only when
  `account.farm` exists.
- Add the tab in the same tab list as T-070.2c.

## Start from
- apps/admin-koi/src/components/ReportQueue.tsx:38-120 (table-row layout)
- apps/admin-koi/src/components/ClaimQueue.tsx (badges + tabs)
- apps/admin-koi/src/lib/data/reports.ts:45-70 (guarded read + cast)

## Do not touch
- packages/api; the Strike tab's panel; the farm queue.

## Cross-cutting checklist
- [ ] Guarded server read; no raw fetch
- [ ] No phone/email/NIK/bank on the screen or in the page source
- [ ] No action on a flagged row
- [ ] Render check with a flagged and an unflagged bidder

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (/pengguna/<farmer id> → "Pola bid": one 50% bidder flagged, one
with 1 report not flagged) → clean; screenshot path reported.
Report: standard header + render check + screenshot path.
```

```text
Story: US-071 (task T-071.3)   Release: mvp
Agent: qa   Expected: <=25 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
AC1–AC3, with the exact thresholds.
Decisions: D-028, D-037, D-042, D-051, D-055.
Code under test: api/admin/farms/[id]/bidders/**, utils/shill.ts,
components/ShillTable.tsx.
Commands (alone): bun run test:unit; bun run test:integration:http --
admin-shill-bidders. Then bun run check in admin-koi.
Browser (render-check): /pengguna/<farmer> as admin@koi.dev, one flagged and one
unflagged bidder.
Watch for: 50% treated as 49% or 51%; an unpaid win counted from another farmer;
a paid-later lot dropping its report; a removed bid counted; a flag giving a
strike or changing seller status; a phone or email in the payload; a write of
any kind.
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

**Coverage:** plan "Fair play" (the bidder table, both thresholds, no automatic
action) to T-071.1, .2, .3. D-037's unpaid-win definition to T-071.1 (spec).
D-028's hand-made ban to T-071.2 (link to the Strike tab) and US-059.
Plan "Users and roles" (moderate users) is US-070's.

### US-072 Admin monitors live auctions and removes wrong bids - `done (evidence: packages/api/integration-tests/http/bid-removal.spec.ts 16/16 (:262 mark + price drop, :300 extend kept/end_time never shortened, :325 OB fallback + OB accepted again, :401 refusal after close, :437 blank reason 400 no write, :460 compensation, :505 lot panel drops nothing incl. removed rows); packages/api/src/api/admin/bids/[id]/remove/route.ts:38-60 (POST, admin only, calls the workflow); packages/api/src/api/admin/bids/validators.ts:8-22 reason required, non-blank, max 500 chars (D-063, mvp-Q52); packages/api/src/workflows/steps/bid.ts:268-300 (removed_at guard, `lot_not_open` when not open), :331 removed_at saved, :343 compensation clears the three columns, never deletes; packages/api/src/workflows/remove-bid.ts:16-28 (`lot:<id>` lock, same as place-bid/close-lot); packages/api/src/modules/auction/models/bid.ts:19-21 (removed_at/removed_by/removed_reason columns) + Migration20261118093221:6; packages/api/src/workflows/steps/lot.ts:98 price/winner read filters `removed_at: null`; packages/api/src/api/store/lots/route.ts:76,123,147,221-225 + [id]/route.ts:49 public feed and history exclude removed; packages/api/src/api/admin/live-auctions/route.ts:8-76 (live + cancelled lists, removed counts); apps/admin-koi/src/components/LiveLotPanel.tsx:81-94 reason + confirm + remove, :116 `Dihapus` badge, :124-125 removed time + reason, LiveAuctions.tsx:91-144 live + cancelled lists; qa PASS; AC1–AC5 verified in browser + DB; 999 999 → 400 `bid_too_low`, 1 000 000 → 201 with OB. Not verified: `removed_by` displayed in the panel — persisted (`steps/bid.ts:332`) but `GET /admin/live-lots/:id` does not return it, so the AC2 marking shows reason + time only (T-072.4/T-072.5). qa low bug: reason has no max length (now fixed by D-063, mvp-Q52, 500 chars))`
As an **admin**, I want to watch live auctions and remove obviously wrong bids
so that auctions stay fair. *(Plan: Bidding, Milestone 6, D-024, D-036)*
- AC1: Removing a bid is allowed only for an obvious error, and needs a reason (required, non-blank, at most 500 characters - D-063, `mvp-Q52`).
- AC2: A removed bid is marked removed (with reason, admin and time), never deleted. Removed bids don't count for the current price, the winner or the bid history shown to customers.
- AC3: The lot's current price goes back to the highest remaining bid, or OB if none is left (D-024).
- AC4: Any extend the removed bid caused stays. The lot's end time is never shortened (D-024).
- AC5: A bid can be removed only while its lot is `open`. After close, removal is refused. The fix is a lot cancel (US-091). Once every bid is removed, the next bid may equal OB again (D-036, D-023).
- [x] T-072.1a [backend] Bid removal fields, remove-bid workflow + `/admin` route, and the two server-side bid reads
- [x] T-072.1b [backend] `/admin` live-auction and live-lot read routes
- [x] T-072.1c [backend] Exclude removed bids from the public lot feed and lot page
- [x] T-072.2a [admin] `/lelang/langsung` monitoring list
- [x] T-072.2b [admin] Lot bid panel with remove-bid and a required reason
- [x] T-072.3 [qa] After removal: bid row still exists and is marked removed. Price = highest remaining bid or OB. End time unchanged. Removal on a closed lot refused. After removing every bid, a bid = OB is accepted
- [x] T-072.4 [backend] *(done 2026-11-20: `removed_by` + `removed_by_name` in `GET /admin/live-lots/:id`, one batched user read. `bid-removal.spec.ts` 17/17.)* Return `removed_by` from `GET /admin/live-lots/:id` (admin id plus name, batched like the bidder names). AC2's record-level marking is complete - `removed_at`/`removed_by`/`removed_reason` are all written (`packages/api/src/workflows/steps/bid.ts:331-332`) - this only surfaces the admin on screen. *(new 2026-11-20 at US-072 acceptance, a task, not an open question: nothing is undecided, the value is already stored and the route field is a plain addition)*
- [x] T-072.5 [admin] *(done 2026-11-20: `LiveLotPanel.tsx:124-126` renders `Dihapus <time> oleh <name>` with an honest fallback. Storefront-verified.)* Show the removing admin in the live-lot bid panel beside the removed time and reason, so AC2's "with reason, admin and time" is visible on screen *(new 2026-11-20, depends on T-072.4)*

**Accepted 2026-11-20** (was ready 2026-11-18). The three removed columns landed
at `modules/auction/models/bid.ts:19-21` with `Migration20261118093221.ts:6`, so
the readiness note's "bid column not built" no longer holds. D-024/D-036 decide
every rule AC1 to AC5 restate. Two follow-ups carried: T-072.4/.5 (`removed_by` in
the panel) and mvp-Q52 (reason length cap, **answered 2026-11-20, D-063: 500 characters**).

**Answers pinned:**

| Question | Answer | Source |
|---|---|---|
| Which column, where | `bid.removed_at` (dateTime, nullable), `bid.removed_by` (text, nullable, admin id), `bid.removed_reason` (text, nullable) - one migration, no new index (id lookups only) | AC2. D-024 |
| A removed top bid and the running price | always recompute `current_price = max(amount)` over **non-removed** bids of the lot, else `lot.ob` - so removing the top drops it to the next one, removing a middle bid leaves it as it was | AC3. D-024 |
| The winner | the winner is saved only at close (`getClosableLotStep`), so removal never rewrites a saved winner. The close step must pick the highest **non-removed** bid, and if none is left the lot closes `unsold` | AC2. CLAUDE.md section 8 |
| The lot's state | status stays `open`, `end_time` untouched (never shortened) | AC4. D-024 |
| When removal is refused | `status !== "open"` to 409 `lot_not_open`, even if `end_time` has passed but the close job has not run yet (AC5 says `open`, not "before the timer") | AC5. D-036 |
| Extend | no extend change. The removed bid's extend already moved the end time and stays | AC4 |
| Next bid after a full removal | `getBiddableLotStep` counts only non-removed rows, so with none left `minimum = ob` and `has_bid` is false (its `bidTooLowMessage` says OB) | AC5. D-036. `steps/bid.ts:138-171` |
| Audit trail | the row is never deleted or updated in amount/customer. It keeps every original field and gains the three removal fields. `removed_by = req.auth_context.actor_id`, `removed_at` from the server clock | AC1/AC2 |
| Customer-facing history | `bid_count` and the lot detail's bid rows exclude removed bids. The admin's monitoring panel shows them with a "Dihapus" mark | AC2 |
| Does the monitoring screen poll | no - server-rendered and a "Muat ulang" link. ACs ask to watch, not live-refresh (a poll would be an unrequested feature, US-045's helper exists if the owner later wants it) | simpl. |

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | /admin/bids/:id/remove | **no** (T-072.1a) | body `{ reason }` to 200 `{ bid: { id, lot_id, amount, customer_id, source, created_at, removed_at, removed_by, removed_reason }, lot: { id, current_price, end_time } }`. 400 `"Alasan penghapusan wajib diisi."`. 404 `"Bid tidak ditemukan."`. 409 `bid_already_removed` `"Bid ini sudah dihapus."`. 409 `lot_not_open` `"Bid hanya bisa dihapus saat lot masih terbuka."` |
| GET | /admin/live-auctions | **no** (T-072.1b) | `{ auctions: [{ id, seller: { id, name }, start_at, end_at, status, lots: [{ id, title, thumbnail, ob, kb, current_price, end_time, status, bid_count, cancel_reason }] }], count, limit, offset }`. Only `status: "live"` |
| GET | /admin/live-lots/:id | **no** (T-072.1b) | `{ lot: { id, auction_id, status, ob, kb, current_price, end_time, cancel_reason }, bids: [{ id, amount, created_at, source, removed_at, removed_reason, bidder: { customer_id, name } }] }` - full name + opaque id (as US-070/US-071), no phone/email/NIK. 404 `"Lot tidak ditemukan."` |
| GET | /store/lots, /store/lots/:id | yes (US-040/US-044) | `bid_count` and the detail history exclude removed rows (T-072.1c). Shapes unchanged |

#### Briefs

```text
Story: US-072 (task T-072.1a)   Release: mvp
Agent: backend   Expected: <=45 min

## Acceptance criteria
- AC1: removal needs a reason and is the admin's recorded act.
- AC2 (server half): the bid is marked removed with reason/admin/time, never
  deleted; it does not count for the price or the winner.
- AC3: `current_price` = highest remaining bid, or OB.
- AC4: end_time unchanged.
- AC5: only while the lot is `open`; after every bid is removed, the next bid may
  equal OB.

## Decisions in force
D-024: the four rules above. D-036: open only; OB applies again after removals.
D-023: first bid may equal OB. D-055: Indonesian messages/codes.
D-058: no money. CLAUDE.md §8: lock the row, server clock, workflow.

## Endpoint inventory
| POST | /admin/bids/:id/remove | no, this task |

## Build
- models/bid.ts: add `removed_at: model.dateTime().nullable()`,
  `removed_by: model.text().nullable()`,
  `removed_reason: model.text().nullable()`. No index. Delete the
  "until then every row is a live bid" comment. Migration:
  `bun x medusa db:generate auction` (container env URL + `?sslmode=disable`).
- steps/bid.ts:
  - `getBiddableLotStep`: filter the last-bid read with `removed_at: null`
    (:138-151). `minimum` and `has_bid` then follow the remaining bids.
  - new `getRemovableBidStep({ bid_id, lot_id })` (read only, INSIDE the lock):
    `query.graph` `bid` fields `id, lot_id, removed_at`; missing or
    `bid.lot_id !== lot_id` → NOT_FOUND "Bid tidak ditemukan."; `removed_at` set
    → CONFLICT "Bid ini sudah dihapus." code `bid_already_removed`; then the lot
    (`id, ob, current_price, status`), missing → 404; `status !== "open"` →
    CONFLICT "Bid hanya bisa dihapus saat lot masih terbuka." code
    `lot_not_open`. Return `{ ob, current_price }` (the second is
    `setLotCurrentPriceStep`'s `previous_price` for compensation).
  - the route resolves `bid_id → lot_id` with one `query.graph` (a bid never
    changes lots, so it cannot go stale) and passes both into the workflow; the
    lock key is `transform(input, ({ lot_id }) => `lot:${lot_id}`)`, the exact
    `place-bid.ts:26-28` shape, and the step re-checks the pair inside the lock.
  - new `markBidRemovedStep({ bid_id, admin_id, reason })`: one `updateBids`
    setting the three columns from the server clock; compensation restores all
    three to `null`.
  - new `getHighestRemainingBidStep({ lot_id })`: `query.graph` `bid` fields
    `amount` filter `{ lot_id, removed_at: null }` order
    `{ amount: "DESC", created_at: "ASC" }` take 1; returns the amount or null.
  - reuse `setLotCurrentPriceStep({ lot_id, amount: highest ?? ob,
    previous_price: removable.current_price })` (:224-260) for AC3 and its
    compensation.
- workflows/remove-bid.ts `{ bid_id, lot_id, reason, admin_id }`:
  `getRemovableBidStep` → `markBidRemovedStep` → `getHighestRemainingBidStep` →
  `setLotCurrentPriceStep`. The lock is acquired before the guard with the
  route-supplied `lot_id` (same key as place-bid and close-lot); no extend step
  (AC4).
- Route src/api/admin/bids/[id]/remove/route.ts: admin auth is the guard; body
  from `validateAndTransformBody`; `admin_id = req.auth_context.actor_id`; one
  `query.graph` reads the bid's `lot_id` (404 if absent) and passes it into the
  workflow so the lock key exists before any guard runs; read the bid back
  (`query.graph`, fields incl. the three removal fields) and return the envelope
  with `lot.current_price`/`end_time` from the post-step read.
- validators.ts: `AdminRemoveBid = z.object({ reason }).strict()`, `reason` read
  as unknown, trimmed, non-blank with the Indonesian message (claim validator
  shape, `api/admin/claims/validators.ts:20-31`). Middlewares entry for the POST.
- steps/lot.ts `getClosableLotStep` (:79-88): filter the top-bid read with
  `removed_at: null` (AC2's winner clause). Delete its US-072 comment.
- `bun run codegen`.

## Start from
- packages/api/src/workflows/place-bid.ts:24-60 (lock + guards + price step)
- packages/api/src/workflows/steps/bid.ts:224-260 (`setLotCurrentPriceStep`)
- packages/api/src/workflows/steps/strike.ts:120-180 (marker update + compensation)
- packages/api/src/api/admin/strikes/[id]/remove/route.ts (thin route, reason body)

## Do not touch
- apps/**; the public lot reads (T-072.1c); lot cancel (US-091); the bid amount
  or customer on any row; US-043's extend.

## Spec (packages/api/integration-tests/http/admin-remove-bid.spec.ts)
Seed a live auction with an open lot (ob 100, kb 50) and bids 100/150/200 by
three customers via the place-bid workflow.
- remove 200 → `current_price` 150; remove 150 → 100; remove 100 → `current_price`
  100 (= ob), a bid of 100 accepted, 99 refused `bid_too_low`
- remove the middle bid with the top intact → `current_price` unchanged
- the removed row still exists with `removed_at`, `removed_by` (the admin id),
  `removed_reason`; `amount`/`customer_id` unchanged
- `end_time` byte-equal before and after each removal
- a `won`/`paid`/`unsold`/`cancelled` lot → 409 `lot_not_open`, no write
- unknown bid → 404; second removal → 409 `bid_already_removed`
- blank/absent reason → 400; no admin token → 401/403
- remove the top bid, then `closeLotWorkflow` → winner is the next bidder and
  `final_price` matches; remove every bid, then close → `unsold`
- forced failure after the mark (test wrapper) → the row is unmarked and
  `current_price` restored
- no `wallet_transaction` row and no balance change

## Cross-cutting checklist
- [ ] One mutation per step with compensation; all inside `lot:<id>` lock
- [ ] Removed bids excluded from pricing, `minimum`/`has_bid`, and the winner
- [ ] End time never written by this workflow
- [ ] D-055: Indonesian messages and codes on every error
- [ ] `bun run codegen`; both Koi apps' tsc clean

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list `admin.bids.$id.remove`
cd packages/api && bun run test:integration:http -- admin-remove-bid → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract + migration name + the recompute rule.
```

```text
Story: US-072 (task T-072.1b)   Release: mvp
Agent: backend   Expected: <=30 min
Starts after: T-072.1a (the columns exist).

## Acceptance criteria
- The monitoring screen's reads: live auctions, their lots, and one lot's bids
  including removed rows marked as such.
- PII: bidder names masked; US-091's note ("bidder and participant details …
  are masked") applies to this screen.

## Decisions in force
D-002: `/admin/*`. D-042: masked bidder details. D-055: Indonesian 404.
Read only.

## Endpoint inventory
| GET | /admin/live-auctions | no, this task |
| GET | /admin/live-lots/:id | no, this task |

## Build
- src/api/admin/live-auctions/validators.ts + route.ts: `query.graph` `auction`
  fields `id, seller.id, seller.name, start_at, end_at, status` filter
  `{ status: "live" }`, newest `start_at` first; then one `query.graph` `lot` for
  the page's auctions with `id, product.title, product.thumbnail, ob, kb,
  current_price, end_time, status, cancel_reason, auction_id, bids.id,
  bids.removed_at`; compute `bid_count` = non-removed rows; return the envelope
  in the story's inventory.
- src/api/admin/live-lots/[id]/route.ts: lot by id with
  `id, auction_id, status, ob, kb, current_price, end_time, cancel_reason`; its
  bids `id, amount, created_at, source, removed_at, removed_reason,
  customer_id`; one batched `customer` read (`id, first_name, last_name`) and a
  full `name` per bidder; never select phone, email, NIK or address. 404
  "Lot tidak ditemukan.".
- middlewares.ts: query validator on the list route (`limit`/`offset`).
- `bun run codegen`.

## Start from
- packages/api/src/api/admin/auctions/route.ts (auction + lots mapper)
- packages/api/src/api/admin/reports/route.ts:37-90 (batched read + name map)
- packages/api/src/api/store/lots/route.ts:205-235 (`toStoreBids` row shape)

## Do not touch
- apps/**; the store reads (T-072.1c); removal writes; US-091.

## Spec (packages/api/integration-tests/http/admin-live-auctions.spec.ts)
- only `live` auctions returned; a `scheduled` and a `closed` one absent
- each lot carries `bid_count` excluding a removed bid
- `/admin/live-lots/:id` returns removed bids with `removed_at`/`removed_reason`,
  full name and opaque id present, no phone, email, NIK or address
- unknown lot → 404; no admin token → 401/403

## Cross-cutting checklist
- [ ] Two routes, read only, one batched read per relation
- [ ] Full name + opaque id only (as US-070/US-071); no phone, email, NIK or bank
- [ ] `bun run codegen`; both Koi apps' tsc clean

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list `admin.liveAuctions`, `admin.liveLots.$id`
cd packages/api && bun run test:integration:http -- admin-live-auctions → pass (alone)
cd apps/admin-koi && bun run tsc → clean
Report: standard header + both contracts + the masking rule as built.
```

```text
Story: US-072 (task T-072.1c)   Release: mvp
Agent: backend   Expected: <=30 min
Starts after: T-072.1a.

## Acceptance criteria
- AC2: removed bids do not count for "the bid history shown to customers".

## Decisions in force
D-024/D-036 (removed rows never returned), D-050 (a cancelled lot shows no bids
anyway), D-051 (masked history on open and closed lots).

## Endpoint inventory
| GET | /store/lots | yes | `bid_count` excludes removed rows |
| GET | /store/lots/:id | yes | the shown history excludes removed rows |

## Build
- api/store/lots/route.ts: add `"bids.removed_at"` to `STORE_LOT_FIELDS` (:68-95);
  in `toStoreLot` (:130-145) count only rows with `removed_at == null`; in
  `toStoreBids` (:205-235) drop removed rows before sorting/masking. No payload
  field changes — `removed_at` is never returned.
- api/store/lots/[id]/route.ts: filter removed rows before `toStoreBids` (the
  `US-072 T-072.1` comment at :40 goes away).
- Delete the two now-stale comments naming US-072 at `steps/bid.ts:27` (if
  T-072.1a did not already) and `api/store/lots/[id]/route.ts:40`.
- `bun run codegen` is not needed (no route shape change); run it only if the
  generated types moved.

## Start from
- packages/api/src/api/store/lots/route.ts:68-145, 205-235
- packages/api/src/api/store/lots/[id]/route.ts:38-51

## Do not touch
- apps/**; the admin reads; pricing/winner logic (T-072.1a); masking format.

## Spec (append to packages/api/integration-tests/http/store-lots.spec.ts)
- open lot, 3 bids, one removed → feed `bid_count` 2; detail history 2 rows at
  the expected amounts; no `removed_at` key in the payload
- a closed lot whose winning bid was removed before close → the history shows the
  remaining bids and the top row is the actual winner's mask
- a cancelled lot still shows no bids (D-050) — unchanged

## Cross-cutting checklist
- [ ] No new public field; removal data stays server-side
- [ ] Mask order unchanged
- [ ] Both Koi apps' tsc clean

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run test:integration:http -- store-lots → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + the two changed reads + payload keys as built.
```

```text
Story: US-072 (task T-072.2a)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=40 min
Starts after: T-072.1b codegen.

## Acceptance criteria
- An admin can watch the live auctions and their lots (price, time left, bid
  count) on one screen.

## Decisions in force
D-002 only. D-042: masked bidder details (the panel is T-072.2b). D-055 copy.

## Endpoint inventory
| GET | /admin/live-auctions | no → T-072.1b, first | `{ auctions, count, limit, offset }` |

## Build (one surface: `/lelang/langsung`)
- src/const/routes.ts: `liveAuctions: '/lelang/langsung'`.
- src/const/nav.ts: an "Antrean" item "Pantau lelang", hint "Hapus bid yang salah
  dan hentikan lelang yang rusak.", `ready: true`.
- src/lib/data/live-auctions.ts: `listLiveAuctions()`, `requireAdmin(ROUTES.liveAuctions)`.
- src/app/(app)/lelang/langsung/page.tsx: `?lot=<id>` selects the panel
  (T-072.2b); an auction card per live auction with seller, window and its lot
  rows (thumbnail, title, OB/KB, current price `id-ID`, end time WIB, status,
  bid count) and a link to each lot's panel.
- A `Muat ulang` link (`router.refresh()` button or a plain link); no polling.
- Empty copy "Tidak ada lelang yang sedang berjalan."

## Start from
- apps/admin-koi/src/components/AuctionQueue.tsx:60-120 (auction + lot cards)
- apps/admin-koi/src/lib/data/auctions.ts:60-80 (guarded read + cast)
- apps/admin-koi/src/lib/helpers/auction-format.ts (date/rupiah helpers)

## Do not touch
- packages/api; the approval queue `/lelang`; the bid panel (T-072.2b).

## Cross-cutting checklist
- [ ] Guarded read; no raw fetch; no client money maths
- [ ] No bidder data on this screen
- [ ] Render check with two live auctions and an empty state

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (/lelang/langsung as admin@koi.dev, one live auction with three
lots: prices, countdown time, bid counts; empty state when none) → clean;
screenshot path reported.
Report: standard header + render check + screenshot path.
```

```text
Story: US-072 (task T-072.2b)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=45 min
Starts after: T-072.2a and T-072.1b.

## Acceptance criteria
- AC1: removing a bid needs a written reason and a confirmation.
- AC2: the panel shows removed bids marked removed, so the admin sees the audit.

## Decisions in force
D-002; D-042 (bidder name + opaque id only, no contact field); D-055 (the app
writes its own copy on 400/404/409, keys on status/code); admin-koi's
punishing-action rule.

## Endpoint inventory
| GET | /admin/live-lots/:id | no → T-072.1b | `{ lot, bids }` |
| POST | /admin/bids/:id/remove | no → T-072.1a | `{ reason }` → `{ bid, lot }` |

## Build (one surface: the lot panel at `/lelang/langsung?lot=<id>`)
- src/lib/data/live-auctions.ts: `getLiveLot(id)` and `removeBid(id, reason)`,
  both `requireAdmin(ROUTES.liveAuctions)`.
- src/components/LiveLotPanel.tsx (client): lot header (OB/KB/current price/end
  time/status) and the bid rows: bidder name, amount, time, source, and a
  "Dihapus" badge with the reason on removed rows.
- "Hapus bid" on a non-removed row while the lot is `open`: confirm dialog
  ("Bid akan ditandai dihapus, tidak dihapus permanen. Harga berjalan dihitung
  ulang.") with a required textarea (reject blank on the client) → server action
  → toast "Bid dihapus." → `router.refresh()`.
- After success the panel shows the recomputed `current_price` from the server;
  never compute it here.
- `src/lib/helpers/live-bid-format.ts` (+ test): `bidFailureInfo({status, code})`
  for 400/404/409 copy; `sourceLabel` (web/WhatsApp).

## Start from
- apps/admin-koi/src/components/StrikePanel.tsx:68-180 (confirm + required reason)
- apps/admin-koi/src/components/ClaimQueue.tsx:120-180 (badges on rows)
- apps/admin-koi/src/lib/data/strikes.ts:60-120 (guarded action result shape)

## Do not touch
- packages/api; the list page's cards; the auction cancel (US-091).

## Cross-cutting checklist
- [ ] Confirmation + written reason; blank refused on both sides
- [ ] Removed rows stay visible with their reason (audit)
- [ ] D-055: 409 copy is the app's own; no keying on message text
- [ ] Render check: one removal, one refused (lot closed)

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (/lelang/langsung?lot=<open lot> as admin@koi.dev: remove the top
bid → price drops, row marked "Dihapus"; a closed lot's panel shows no remove
button) → clean; screenshot path reported.
Report: standard header + render check + screenshot path.
```

```text
Story: US-072 (task T-072.3)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
AC1–AC5 exactly.
Decisions: D-023, D-024, D-036, D-042, D-051, D-055, D-058.
Code under test: modules/auction/models/bid.ts, workflows/remove-bid.ts,
steps/bid.ts, steps/lot.ts, api/admin/bids/[id]/remove/route.ts,
api/admin/live-*/**, api/store/lots/**.
Commands (alone): bun run test:integration:http -- admin-remove-bid; then
-- admin-live-auctions; then -- store-lots. Then bun run check in admin-koi.
Browser (render-check): /lelang/langsung and ?lot=<id> as admin@koi.dev; the lot
page and /lelang as a customer before/after a removal.
Watch for: the row deleted or its amount changed; `current_price` not reset to
the highest remaining / OB; an end time shortened; removal allowed on a
non-open lot; a removed bid still setting the winner at close; a removed bid in
`bid_count` or the public history; a bet of OB refused after every removal; a
email, phone, NIK or bank in the admin payload; any money movement.
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

**Coverage:** plan "Bidding" (removal paragraph) to T-072.1a (marking, price,
open-only), .1b (monitoring reads), .1c (customer history), .2b (reason), .3.
Plan "Fair play"'s "admin can see bid patterns" is US-071. "moderate bids" in
"Users and roles" to T-072.2a/.2b. D-024/D-036 are quoted in every AC's task.

### US-091 Admin cancels lots and live auctions - `done (evidence: packages/api/src/api/admin/lots/[id]/cancel/route.ts + packages/api/src/workflows/cancel-lot.ts + `getCancellableLotStep` in packages/api/src/workflows/steps/lot.ts, spec packages/api/integration-tests/http/admin-cancel-lot.spec.ts 8/8; packages/api/src/api/admin/auctions/[id]/cancel/route.ts + packages/api/src/workflows/cancel-live-auction.ts + packages/api/src/workflows/steps/auction-cancel.ts, `auction.cancel_reason` + packages/api/src/modules/auction/migrations/Migration20261119204605.ts, spec admin-cancel-auction.spec.ts 9/9; apps/admin-koi/src/components/CancelAction.tsx, cancel actions in LiveAuctions.tsx / LiveLotPanel.tsx, `cancelLot`/`cancelAuction` in lib/data/live-auctions.ts, `cancelFailureInfo`/`cancelAuctionToast` in lib/helpers/live-bid-format.ts (+ tests), admin-koi `bun run check` 62/62, lint clean; qa PASS, 0 bugs. Auth probes: anonymous 401, customer 401, farmer member 401, admin 200; farmer `POST /vendor/auctions/:id/cancel` on own live auction 409, no lot-cancel path in the farmer area. Refunds: 150k + 250k joins → refund rows 150k + 250k = Rp 400.000, listing fee stays −50k, no adjustment/payout, Rp0 join → no row, one batch, second cancel 409. Close job: forced-due cancelled lot → tick `lots found 1, won 0, unsold 0, skipped 1`, lot stayed `cancelled`. D-050: cancelled lot inside a live auction still on `/store/lots`, lot page 200 "Lot dibatalkan", no price, no bids. D-046: cancelled auction and its lots leave the public pages (feed `[]`, detail 404); a `won` lot keeps winner + 305000 final price. `mvp-Q50` and `mvp-Q51` build defaults hold. Not verified by qa: a cancelled lot inside a *closed* auction rendering (fixtures deleted first); US-040's own PASS covers that render)`
**Depends on:** US-092 (masking of bidder details, the full value only through the logged reveal, D-042).
As an **admin**, I want to cancel a lot that has bids, or a live auction, so that
a broken listing can be stopped. *(Plan: Cancellations, Lot lifecycle, D-022, D-034, D-035)*
- AC1: Only admin can cancel a lot: `open → cancelled`, with a saved reason and no winner (D-035).
- AC2: Once an auction is `live`, only admin can cancel it (D-022).
- AC3: An admin cancel of an auction refunds every participant's join fee as a `refund` (+), the same as a farmer cancel. The listing fee is not refunded (D-034).
**Answered `mvp-Q32` (D-050):** a cancelled lot inside a public auction stays on `/store/lots` and its lot page, labelled "Dibatalkan", with no price, final price, sold label, winner or bids. US-040 T-040.1/2a/2b already return and render it. This story only produces the cancelled lots (no change needed on the public pages).
**PII (D-039, D-042):** bidder and participant details shown on the cancel and monitoring screens are masked, as on every admin route. The full value only through the logged reveal. US-092 delivers it.
- [x] T-091.1a [backend] Cancel-lot workflow + `/admin/lots/:id/cancel` (`cancel_reason` is already on the lot model) *(ticked 2026-11-20 at US-091 acceptance)*
- [x] T-091.1b [backend] `auction.cancel_reason` column + cancel-live-auction workflow + `/admin/auctions/:id/cancel` with join-fee refunds *(ticked 2026-11-20 at US-091 acceptance)*
- [x] T-091.2 [admin] Cancel actions with a required reason on the live monitoring screen *(ticked 2026-11-20 at US-091 acceptance)*
- [x] T-091.3 [qa] A farmer can't reach either cancel. A cancelled lot has no winner and is skipped by the close job. Refunds total exactly the join fees collected. No `listing_fee` refund. Statuses follow the plan's enums only. After the cancel, the lot is still on `/lelang` and its lot page is 200 with "Dibatalkan" and no price (D-050, US-040 already renders it) *(ticked 2026-11-20 at US-091 acceptance)*

**Readiness 2026-11-18: ready (`todo`), with two ordering dependencies, not
policy blockers.**
- **T-091.1b needs US-060 T-060.1's refund read step** (`getJoinFeeRefundsStep`,
  pinned in US-060's brief). US-060 is `todo`. Dispatch T-060.1 first, or in the
  same window before T-091.1b. If its final name differs, adapt only the import.
- **T-091.2 needs US-072's monitoring screen** (T-072.2a/.2b) - AC's task text
  puts both cancels there.
- **One new question, non-blocking (`mvp-Q50`) with the build default pinned:**
  an admin cancel of a `live` auction sets `auction.cancelled`, but the plan
  never says what happens to its lots. The plan's own guardrails leave only one
  coherent answer: `open` lots are cancelled with the same reason (they cannot
  stay open under a cancelled auction - `getClosableLotStep` requires a `live`
  auction, so they would otherwise hang forever), and lots already closed
  (`won`/`unsold`) keep their saved results. The auction being `cancelled` takes
  it and its lots off the public pages (D-046's "cancelled auctions never
  public"), while D-050's "a cancelled lot stays visible" applies only to lots
  cancelled inside a still-public auction. `mvp-Q50` asks whether a closed lot
  should also be hidden or the auction kept visible. Option (a) = what is built.
- **`mvp-Q51`, non-blocking:** the admin can cancel only a `live` auction
  (literal AC2/plan). `draft`/`pending_approval`/`scheduled` stay the farmer's
  (US-060). If the owner wants an admin stop before the start, it is one more
  allowed status in the same guard. Default built: `live` only.
- No earlier release rule changes: D-035's lot enum and D-050's public rendering
  are used as-is. The farmer-cancel path (US-060) is untouched.

**Answers pinned:**

| Question | Answer | Source |
|---|---|---|
| Which lots can be cancelled | any lot with `status = "open"` (with or without bids, any auction status, the API, D-035). `won/paid/shipped/delivered/claimed/unsold/cancelled` to 409 | AC1, D-035 |
| What is saved on the lot | `status: "cancelled"`, `cancel_reason` = the admin's reason. Winner/final price stay null (an `open` lot has none) | AC1. `models/lot.ts:43-44` |
| Is a cancelled lot reopened | never. No transition out of `cancelled`. A second cancel to 409 | AC1, plan "Lot lifecycle" |
| Does the close job touch it | no: `getClosableLotStep` requires `status === "open"`. The auction-close step counts any non-open lot as closed, so a cancelled lot lets its auction close | `steps/lot.ts:59-100`, `close-auction.ts` |
| Public rendering | already built (US-040): `cancelled: true`, no price/final price/sold/bids. D-050 | `api/store/lots/route.ts:130-145` |
| Which auctions the admin cancels | `status = "live"` only. `draft`/`pending_approval`/`scheduled` to 409 (the farmer's, US-060). `closed`/`cancelled` to 409 | AC2, D-022, `mvp-Q51` |
| What the auction cancel writes | `status: "cancelled"`, `cancel_reason` (new column, nullable, so the farmer/admin can read why). Every `open` lot cancelled with the same reason. Closed lots untouched | AC2, `mvp-Q50` |
| The refund | one `refund` (+) row per participant, equal to that customer's recorded `join_fee` (`reference = auction_id`). A Rp0 join gets no row. Never the auction's `join_fee` field, never a recomputation - exactly US-060's rule | AC3, D-034, US-060 T-060.1 |
| The listing fee | never refunded (charged at approval, D-020) | AC3 |
| Bids and participants | bid rows untouched (a cancelled lot shows no history anyway). Participant rows kept (audit). No new joins because joining needs `scheduled`/`live` (D-048) | D-048, D-050 |
| Money/loss | the refund is platform credit returning to the wallet (US-060's reading of D-058: join fees are not sale money). No payout, no lot price | D-058, US-060 |
| PII | the monitoring screen shows a bidder's name and opaque id only. Phone, email, NIK, bank and address are never selected (D-042's masked set is phone/NIK/bank/holder, names are not in it, same as the report rows) | D-042, US-091 |
| Auction cancel idempotence / lock | `auction:<id>` lock, status re-read inside. A retry to 409, no second refund batch | CLAUDE.md section 8 |

**Endpoint inventory (story)**

| Method | Path | Exists? | Shape / owner |
|---|---|---|---|
| POST | /admin/lots/:id/cancel | **no** (T-091.1a) | body `{ reason }` to 200 `{ lot: { id, status: "cancelled", cancel_reason, auction_id } }`. 400 `"Alasan pembatalan wajib diisi."`. 404 `"Lot tidak ditemukan."`. 409 `lot_not_cancellable` `"Hanya lot yang masih terbuka yang bisa dibatalkan."` |
| POST | /admin/auctions/:id/cancel | **no** (T-091.1b) | body `{ reason }` to 200 `{ auction: { id, status: "cancelled", cancel_reason }, refund: { participants, total } }`. 400 `"Alasan pembatalan wajib diisi."`. 404 `"Lelang tidak ditemukan."`. 409 `auction_not_cancellable` `"Hanya lelang yang sedang berjalan yang bisa dibatalkan admin."` |
| GET | /admin/live-auctions, /admin/live-lots/:id | no to US-072 T-072.1b | the screen's reads |
| POST | /vendor/auctions/:id/cancel | no to US-060 T-060.1 | the farmer's path. Unchanged here |
| GET | /store/lots, /store/lots/:id | yes | already render a cancelled lot (D-050) |

#### Briefs

```text
Story: US-091 (task T-091.1a)   Release: mvp
Agent: backend   Expected: <=40 min

## Acceptance criteria
- AC1: only admin; `open → cancelled`; reason saved; no winner.

## Decisions in force
D-035: the one lot transition, admin only. D-050: the public pages already
handle it. D-055: Indonesian messages. D-024: a cancelled lot never takes a bid
(its status guard already refuses). CLAUDE.md §8: lock, workflow, no skipped state.

## Endpoint inventory
| POST | /admin/lots/:id/cancel | no, this task |

## Build
- steps/lot.ts: add `"cancel_reason"` to `LotFields` (:10-22) so
  `setLotFieldsStep` can write it (its compensation already restores every key).
- steps/lot.ts: `getCancellableLotStep({ lot_id })`: `query.graph` `lot` fields
  `id, status, auction_id`; missing → NOT_FOUND "Lot tidak ditemukan.";
  `status !== "open"` → CONFLICT "Hanya lot yang masih terbuka yang bisa
  dibatalkan." code `lot_not_cancellable`. Return `{ id, auction_id, status }`.
- workflows/cancel-lot.ts `{ lot_id, reason }`: lock `lot:<id>` (same key as
  place-bid/close-lot) → guard → `setLotFieldsStep({ status: "cancelled",
  cancel_reason: reason })` → release. No bid write, no winner write.
- Route src/api/admin/lots/[id]/cancel/route.ts: admin auth is the guard;
  `{ lot }` read back with `id, status, cancel_reason, auction_id`; 200.
- validators.ts: `AdminCancelReason` read as unknown, trimmed, non-blank with
  "Alasan pembatalan wajib diisi." (claim validator shape,
  api/admin/claims/validators.ts:20-31). Middlewares entry for the POST.
- `bun run codegen`.

## Start from
- packages/api/src/workflows/mark-lot-sold-status.ts:120-166 (lock + guard + lot write)
- packages/api/src/workflows/steps/lot.ts:10-45 (`LotFields`, `setLotFieldsStep`)
- packages/api/src/api/admin/strikes/[id]/remove/route.ts (thin route with a reason)

## Do not touch
- apps/**; the auction cancel; the refund code; `end_time`; bids; D-035's enum.

## Spec (packages/api/integration-tests/http/admin-cancel-lot.spec.ts)
- an `open` lot with bids in a live auction → 200; status `cancelled`,
  `cancel_reason` saved; `winner_customer_id`/`final_price` null; bids still exist
- a close-job pass afterwards changes nothing (status not `open`)
- an `open` lot of a `scheduled` auction → 200 (API allows any open lot; say so)
- `won`/`paid`/`shipped`/`delivered`/`claimed`/`unsold`/`cancelled` → 409
  `lot_not_cancellable`, no write
- unknown id → 404; blank reason → 400; no admin token → 401/403
- forced failure after the write → status and `cancel_reason` restored (null)
- the store lot detail then returns `cancelled: true`, null price, no bids

## Cross-cutting checklist
- [ ] One mutation, compensated; the lot lock is the same key as bid/close
- [ ] No winner written; no bid touched; end time untouched
- [ ] D-055: Indonesian messages/codes
- [ ] `bun run codegen`; both Koi apps' tsc clean

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list `admin.lots.$id.cancel`
cd packages/api && bun run test:integration:http -- admin-cancel-lot → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract + the guard as built.
```

```text
Story: US-091 (task T-091.1b)   Release: mvp
Agent: backend   Expected: <=45 min
Starts after: US-060 T-060.1 (the refund read step) and T-091.1a.

## Acceptance criteria
- AC2: a `live` auction is cancelled only by admin.
- AC3: every participant's join fee is refunded; no listing fee.

## Decisions in force
D-022/D-034: live-only, refunds as the farmer cancel. D-020: listing fee never
refunded. D-035/D-050: the open lots cancelled with it (mvp-Q50 default).
D-058 (US-060 reading): a join fee is platform credit, so its refund IS a
`refund` ledger row; no sale money moves. D-055: Indonesian messages.
CLAUDE.md §8: append-only ledger, workflow with compensation.

## Endpoint inventory
| POST | /admin/auctions/:id/cancel | no, this task |

## Build
- models/auction.ts: add `cancel_reason: model.text().nullable()` (beside
  `rejection_reason`); add it to `AuctionFields` (steps/auction.ts:406-419).
  Migration: `bun x medusa db:generate auction`.
- US-060's `getJoinFeeRefundsStep` (steps/join-fee.ts, as its brief defines):
  reuse it unchanged. If US-060 left the refund insert inline, extract
  `refundJoinFeesStep({ rows })` beside it and point US-060's workflow at it —
  one write, one rule; note the touched US-060 line in the report.
- steps/auction-cancel.ts:
  - `getCancellableLiveAuctionStep({ auction_id })`: `query.graph` auction
    `id, status`; missing → 404 "Lelang tidak ditemukan."; status !== "live" →
    CONFLICT "Hanya lelang yang sedang berjalan yang bisa dibatalkan admin."
    code `auction_not_cancellable`.
  - `cancelOpenLotsStep({ auction_id, reason })`: read the auction's `open` lots
    (`id, status, cancel_reason`), ONE `updateLots` setting `cancelled` +
    `cancel_reason` for all of them; compensation restores each lot's previous
    status/reason. Single mutation.
- workflows/cancel-live-auction.ts `{ auction_id, reason }`: lock
  `auction:<id>` → guard → refunds read → cancel open lots → set auction
  `status: "cancelled"`, `cancel_reason: reason` (`setAuctionFieldsStep`) →
  `refundJoinFeesStep` (one batched insert, last, append-only, no compensation)
  → release. Return `{ auction, refund: { participants, total } }`.
- Route src/api/admin/auctions/[id]/cancel/route.ts: `{ auction }` read back
  (`id, status, cancel_reason`) + the refund envelope.
- validators.ts + middlewares entry, same reason validator as T-091.1a.
- `bun run codegen`.

## Start from
- packages/api/src/workflows/decide-auction.ts:25-100 (lock, guard, status step, last mutation)
- packages/api/src/workflows/steps/auction.ts:424-451 (`setAuctionFieldsStep`)
- packages/api/src/workflows/steps/join-fee.ts (US-060's refund read/write)

## Do not touch
- apps/**; the farmer's cancel route; the listing-fee charge; US-072's removal;
  lot statuses other than `open`; the close job.

## Spec (packages/api/integration-tests/http/admin-cancel-auction.spec.ts)
Seed a `live` auction, 2 participants each with a real join fee, 3 open lots and
1 `won` lot, a listing fee charged.
- cancel → 200, auction `cancelled` with the reason; `refund.participants` 2;
  two `refund` (+) rows equal to each customer's `join_fee`; balances rise
  exactly; no `listing_fee` refund row
- the 3 open lots are `cancelled` with the same reason; the `won` lot is
  untouched (status, winner, final price)
- a participant with a Rp0 join gets no refund row
- `draft`/`pending_approval`/`scheduled`/`closed`/`cancelled` → 409, no write
- unknown id → 404; blank reason → 400; no admin token → 401/403
- forced failure inside the refund step → auction back to `live`, lots back to
  `open`, zero refund rows
- no `adjustment` row; no payout; no bid change
- a second cancel → 409 `auction_not_cancellable`, one refund batch only

## Cross-cutting checklist
- [ ] Refund mirrors the charge exactly; one batched insert; never edited
- [ ] Listing fee never refunded; no sale money
- [ ] One mutation per step with compensation; the insert is last
- [ ] D-055: Indonesian messages and codes
- [ ] `bun run codegen`; both Koi apps' tsc clean

## Definition of done
cd packages/api && bun x tsc --noEmit -p . → clean
cd packages/api && bun run codegen → run; list `admin.auctions.$id.cancel`
cd packages/api && bun run test:integration:http -- admin-cancel-auction → pass (alone)
cd apps/storefront-koi && bun run tsc; cd apps/admin-koi && bun run tsc → clean
Report: standard header + API contract + migration name + the refund and
lot-cancel rules as built.
```

```text
Story: US-091 (task T-091.2)   Release: mvp
Agent: frontend (admin-koi)   Expected: <=45 min
Starts after: T-091.1a, T-091.1b and US-072 T-072.2a/.2b (the screen).

## Acceptance criteria
- AC1/AC2 on screen: both cancels need a written reason and a confirmation.
- AC3's copy: join fees come back; the listing fee does not; a cancelled lot
  cannot be reopened.

## Decisions in force
D-035: a cancelled lot is final. D-034: the refund copy. D-050: the public label
"Dibatalkan". D-055: the app writes its own copy on 400/404/409.

## Endpoint inventory
| POST | /admin/lots/:id/cancel | no → T-091.1a | `{ reason }` → `{ lot }` |
| POST | /admin/auctions/:id/cancel | no → T-091.1b | `{ reason }` → `{ auction, refund }` |
| GET | /admin/live-auctions, /admin/live-lots/:id | no → US-072 T-072.1b | the list and panel |

## Build (two actions on the existing monitoring screen)
- src/lib/data/live-auctions.ts: `cancelLot(id, reason)` and
  `cancelAuction(id, reason)`, each `requireAdmin(ROUTES.liveAuctions)`, same
  result shape as `removeBid`.
- Auction card: "Batalkan lelang" (live only) with a confirm dialog and a
  required reason. Copy: "Semua biaya ikut lelang dikembalikan ke saldo peserta.
  Biaya pasang lelang tidak dikembalikan. Semua lot yang masih terbuka ikut
  dibatalkan."
- Lot row/panel: "Batalkan lot" on `open` lots, confirm + required reason. Copy:
  "Lot tidak bisa dibuka lagi. Peserta yang sudah ikut tidak otomatis
  dikembalikan kecuali lelangnya dibatalkan."
- On success: toast (with `refund.participants` and `total` for the auction),
  `router.refresh()`; the row reads "Dibatalkan" and the buttons disappear.
- Helpers: extend `live-bid-format.ts` with `cancelFailureInfo({status, code})`.

## Start from
- apps/admin-koi/src/components/AuctionQueue.tsx:250-330 (confirm + reason forms)
- apps/admin-koi/src/components/StrikePanel.tsx:68-180 (dialog + required reason)
- apps/admin-koi/src/lib/data/strikes.ts (guarded action result)

## Do not touch
- packages/api; the farmer's cancel UI; the remove-bid action.

## Cross-cutting checklist
- [ ] Confirmation + written reason on both actions; blank refused on both sides
- [ ] No client money maths; the server returns the refund total
- [ ] Destructive copy names both money facts and the finality
- [ ] Render check: cancel a lot, cancel a live auction (refund toast), a closed
      auction shows no cancel

## Definition of done
cd apps/admin-koi && bun run check → pass
render check (/lelang/langsung as admin@koi.dev: cancel one lot → "Dibatalkan",
button gone; cancel a live auction → toast with participants/total; the auction
reads "Dibatalkan") → clean; screenshot path reported.
Report: standard header + render check + screenshot path.
```

```text
Story: US-091 (task T-091.3)   Release: mvp
Agent: qa   Expected: <=30 min
Starts when: no backend agent and no other Jest run is active.

## Acceptance criteria
AC1–AC3, plus D-050 on the public pages.
Decisions: D-020, D-022, D-034, D-035, D-046, D-048, D-050, D-055, D-058,
and the US-060 refund reading.
Code under test: workflows/cancel-lot.ts, cancel-live-auction.ts,
steps/auction-cancel.ts, api/admin/lots/[id]/cancel, api/admin/auctions/[id]/cancel,
components on /lelang/langsung.
Commands (alone): bun run test:integration:http -- admin-cancel-lot; then
-- admin-cancel-auction. Then bun run check in admin-koi.
Browser (render-check): /lelang/langsung as admin@koi.dev; /lelang and the lot
page as a customer for the cancelled lot.
Watch for: a refund larger or smaller than the charge; a `listing_fee` refund; a
refund for a Rp0 join; an already-closed lot changed; open lots left `open`
under a cancelled auction; a cancelled lot reopened or rewritten by the close
job; a farmer able to reach either route; refunds written twice; the public lot
page showing a price/bids/winner for a cancelled lot; a bidder's phone, email or
NIK in the admin payload; any money other than the join-fee refunds.
Do not change app code. Report PASS/FAIL per AC with file:line and command
output; bugs with repro and expected/actual.
```

**Coverage:** plan "Cancellations (MVP)" (both admin bullets) and "Lot
lifecycle" (the `open → cancelled` arrow) to T-091.1a, .1b, .2, .3. Plan "Refunds
in the MVP" (admin cancel refunds join fees, never the listing fee) to T-091.1b,
.3. D-050's public rendering is US-040's and is re-asserted here. `mvp-Q50` and
`mvp-Q51` are the two open, non-blocking shape questions raised by this section.

### US-092 Personal data is encrypted and masked - `done (evidence: packages/api/integration-tests/http/pii-address-snapshots.spec.ts 6/6 (:160 cart phone ciphertext + plaintext to owner, :182 cart→order verbatim ciphertext copy, :226 stock location ciphertext + admin mask, :247 stock-location update stays encrypted, :267 order completes with NULL cart-address phone, :305 legacy plaintext row readable unchanged); pii-encryption.spec.ts 4/4; pii-leaks.spec.ts 7/7; vendor-seller-scope.spec.ts 3/3 (Mercur scopes `/vendor/sellers*` by `x-seller-id` → 404/400, path-based self-view skip safe); packages/api/src/utils/pii-crypto.ts (AES-256-GCM, `enc:v1:` envelope) + src/api/utils/pii-encryption.ts + 12+ write matchers in src/api/middlewares.ts (snapshots at :383-400); src/scripts/encrypt-pii.ts:43-46 (four D-062 snapshot tables) via `bun run encrypt:pii`, dry-run "0 plaintext value(s) in scope"; src/api/utils/mask-response.ts:150-151 `payout_account.data` free-form mask, `professional_details` unmasked (T-092.9, AC7); src/workflows/reveal-farm-ktp.ts:66-79 KTP photo reveal writes one `pii_reveal_audit` row (`record_type: "seller"`, `field: "ktp_photo"`); src/modules/smtp-notification/service.ts:20-23 guard comment (T-092.13); apps/storefront-koi/src/components/sections/AccountPage/components/Farm.tsx:170-199 own bank self-view + lib/data/farm.ts masked others; apps/admin-koi/src/components/AccountPhone.tsx:17-22 masked + reveal; `/akun/alamat` already correct (T-092.12, no code change); DB direct read cart_address 1 ciphertext / 0 plaintext, order_address 1/0, stock_location_address 3/0; `bun x tsc --noEmit -p .` clean; admin-koi `bun run check` 62/62 + lint clean, storefront-koi 234/234; AC6 `.env.template:30` `PII_ENCRYPTION_KEY=` placeholder, key only in `.env.test`; qa PASS 2026-11-20 on AC2–AC7 and T-092.7/.8, D-062 gap closed 2026-11-20 by the spec above. Not verified: `fulfillment_address.phone` has no spec case of its own — covered by encrypt-pii.ts:45 and the `/admin/fulfillments` matcher, but no direct DB read was taken)`

**Accepted 2026-11-20.** AC1 to AC7 checked line by line against qa's 2026-11-20
run plus the D-062 spec run. AC1: ciphertext on disk for the Koi PII columns and
the four snapshot tables (direct DB read + `encrypt:pii` dry-run clean). AC2: the
one-off script covers wallet and top-up tables and leaves no plaintext. AC3/AC4:
masked everywhere including `/admin`, self-view only (KTP reveal logged, address
phone decrypted then masked). AC5: reveal required and logged, one audit row. AC6:
key from env, placeholder committed, real key only in `.env.test`. AC7:
`payout_account.data` masked, `professional_details` untouched. The 2026-11-15
"not built" status note is superseded by this acceptance.
As a **customer**, I want my personal data encrypted at rest and hidden behind
masks everywhere it is shown, so that a leak or a stolen screenshot exposes
little of it. *(Plan: Personal data protection, D-039, D-040, D-042, D-043, D-045)*
- AC1: NIK, bank account number and account-holder name, and phone are encrypted at **column level**, on top of the database's disk encryption. A direct database read shows ciphertext, not the value (D-043). The phone in Medusa's address snapshots (`cart_address`, `order_address`, `fulfillment_address`, `stock_location_address`) is included (D-062, added 2026-11-20).
- AC2: The existing wallet and top-up tables are covered in the same story. Their plain values are migrated by a one-off script that encrypts in place, verifies, and leaves no plaintext copy (D-043).
- AC3: No API result returns a full PII value to any client except the owner's own record. `/admin/*` included, admins get the mask. Each returns a masked form (a short prefix/suffix or last-4, the rest hidden) or nothing. The KTP photo is only ever a private file, never a URL. Self-view is the only unmasked path and is limited to the owner's own phone and own bank details on `/store/customers/me` and the farmer's own `/vendor/sellers*` record (D-045). A phone read from an address snapshot is decrypted and then masked unless it belongs to the caller (D-062).
- AC4: Every screen in `apps/storefront-koi` and `apps/admin-koi` renders the masked value only, except the owner's own full value on their own account and farm-registration screens (D-045). No page source or client payload holds another person's full value. Admins are not exempt (D-042).
- AC5: A full value of someone else's PII is reachable only through an explicit reveal route. It is **required**, not optional, and records who, when, which record and which field in an append-only audit table (D-042). Its only callers are an admin reveal and a winner's reveal of their own won lot's bank account (D-044, US-051). *(Changed 2026-11-16: the farmer's reveal of the winner's phone is dropped, D-052.)*
- AC6: Encryption keys come from the environment, not the database or the repo. `.env.template` gets a placeholder (root `CLAUDE.md` section 11).
- AC7: `/admin/sellers*` responses do not return unmasked `payout_account.data`, because that free-form JSON can hold a bank number or a phone. It is masked like the other PII fields. `professional_details` (`corporate_name`, `registration_number`, `tax_id`) stays unmasked deliberately - out of scope unless the owner says otherwise.
**Status note (2026-11-20): accepted, all three gaps closed.** Masking, column
encryption (T-092.1/T-092.6) and `payout_account.data` masking (T-092.9) are all
built and verified. D-062's snapshot phone (T-092.10 to T-092.14) closes the last
one. Evidence line above.
- [x] T-092.1 [backend] Column-level encryption for the PII fields - NIK, bank account number and account-holder name, phone - on the seller/custom-field, wallet and top-up tables. Encrypt on write, decrypt only inside the server (D-043) - `src/utils/pii-crypto.ts`, `src/api/utils/pii-encryption.ts`, matchers `middlewares.ts`
- [x] T-092.2 [backend] Masking in every API result that carries PII: `/store/*`, `/vendor/*`, `/admin/*`. Admins get the mask too (D-042). Owner's own record is the only unmasked result (D-045) - `src/api/utils/mask-response.ts`, `pii-leaks.spec.ts` 7/7
- [x] T-092.3 [admin] Masked rendering on every admin-koi screen that shows PII (`/kebun`, `/pengguna`, `/saldo/*`, live monitoring, cancel), plus the reveal button wired to the audit-logged route - `AccountPhone.tsx:17-22`, admin-koi `check` 62/62
- [x] T-092.4 [storefront] Account screen (`/store/customers/me`) and farm-registration screen show the owner's own full phone and own bank details (self-view, D-045). Any PII about someone else shown on storefront screens stays masked, e.g. the won-lot screens in US-051 - `Farm.tsx:170-199`, `lib/data/farm.ts`, `vendor-seller-scope.spec.ts` 3/3, storefront `check` 234/234
- [x] T-092.5 [backend] Reveal route (`/admin/*` and the farmer's own-lot address reveal, D-056) writing an append-only audit entry (who, when, record, field) (D-042, the winner's bank reveal, D-044, is on hold) - `pii-reveal.spec.ts`, `reveal-farm-ktp.ts:66-79` (`field: "ktp_photo"`, one row per view)
- [x] T-092.6 [backend] One-off migration script that encrypts the existing plain PII values in the wallet and top-up tables in place, verifies, and leaves no plaintext copy (D-043) - `src/scripts/encrypt-pii.ts:43-46`, `bun run encrypt:pii` dry-run "0 plaintext value(s) in scope"
- [x] T-092.7 [qa] A direct DB read shows ciphertext. Every PII-bearing API response shows only the mask, admin routes included, except the owner's own record. The key is not committed. The KTP photo is still only a private file key (D-040) - qa PASS 2026-11-20
- [x] T-092.8 [qa] Every admin-koi and storefront screen that shows PII renders only the mask, except the owner's own full value on their own account and farm-registration screens. A reveal writes exactly one audit row with who, when, record and field. The migration leaves no plaintext - qa PASS 2026-11-20
- [x] T-092.9 [backend] Mask `payout_account.data` on every `/admin/sellers*` response (free-form JSON can hold a bank number or phone). Leave `professional_details` unmasked (AC7) - `mask-response.ts:150-151`

**D-062 (2026-11-20): the phone in Medusa's address snapshots is encrypted too.**
Answers the scope question raised during T-092.1. The snapshot tables are
`cart_address`, `order_address`, `fulfillment_address` and
`stock_location_address`. Their `phone` column is written by Medusa's own cart,
order, fulfillment and stock-location workflows, so `encryptPiiBody` on the Koi
write routes never sees it. The write side is one middleware. The read side is
real work, because once the column is ciphertext every reader that shows a phone
shows the envelope until it decrypts.

Read-path inventory (2026-11-20, `packages/api/src` and the two Koi apps):
- `packages/api/src/workflows/steps/sold-lot.ts:86-101` - the farmer's logged
  reveal of the winner's address. Selects no `phone` (D-052), so it is unaffected
  today, but it is the one place a snapshot address is printed in full.
- `packages/api/src/api/store/won-lots/route.ts:309-325` - reads
  `addresses.is_default_shipping` only, never `phone`. Unaffected.
- `apps/storefront-koi/src/lib/data/session.ts:39` - `*addresses` on
  `/store/customers/me`. `addresses.phone` reaches the client through
  `toShippingAddresses`.
- `apps/storefront-koi/src/lib/adapters/shipping.ts:65-78` - maps each saved
  address, `phone` included, to the `ShippingAddress` the address list and
  `/pengiriman` render.
  `apps/storefront-koi/src/components/sections/AccountPage/components/Addresses.tsx:35,117`
  shows `address.phone` on `/akun/alamat`.
- `apps/storefront-koi/src/lib/data/cart.ts:371-387` - `setAddresses` writes the
  cart's own `shipping_address.phone` (and copies it to `billing_address`).
- `apps/storefront-koi/src/lib/data/fulfillment.ts:27` - selects
  `*service_zone.fulfillment_set.location.address` (the stock location's
  address) for the shipping options on `/pengiriman`. Fetched but never mapped
  or rendered (`adapters/shipping.ts` and `types/shipping.ts` carry no
  `location`), so it is a payload exposure rather than a screen bug today.
- `packages/api/src/api/middlewares.ts:362-382` - Koi's own encrypting matchers
  cover `POST /store/customers/me/addresses[/:id]` and the admin customer
  address routes, i.e. the `customer_address` table. The snapshots are not
  covered by these.
- Medusa's own order-placed email (`order.placed` to notification module): Koi
  registers no `order.placed` subscriber and the SMTP provider
  (`packages/api/src/modules/smtp-notification/service.ts:20`) takes ready
  content, no template with an address. Only the password-reset subscriber sends
  mail today, so the email path is *latent*: it becomes a read path the moment
  someone adds an order email.
- No Koi admin screen reads an order address: `apps/admin-koi` has no order
  routes, and its only address is the farm's own
  (`apps/admin-koi/src/lib/data/farms.ts:41`, rendered
  `apps/admin-koi/src/components/FarmQueue.tsx:130-132`), which has no `phone`.

So the read surface is smaller than feared: **one** storefront screen shows a
snapshot phone (`/akun/alamat`), plus two payload exposures that are fetched but
never rendered (the cart's `shipping_address`, the shipping options' location
address). The write side is the cart, order and stock-location workflows.
Medusa core does not render an address to a client anywhere Koi uses it, and no
Koi admin screen reads one.

**Not verified:** the address model and the cart/order workflows live in
`node_modules/@medusajs*`, which is not installed in this working tree (the
`node_modules` directory is empty), so this file cannot confirm which step or
hook to use for the write side. That is T-092.10's first job.
- [x] T-092.10 [backend] Encrypt `phone` on Medusa's address snapshots at write
  time (D-062, AC1). Mercur's cart, order, fulfillment and stock-location
  workflows write these rows, so a `req.body` middleware is not enough. Start by
  reading the address model and the create-address step in
  `node_modules/@medusajs/medusa` to find the write point, then run the existing
  `encryptPii` there (an address-step override or a workflow hook). Covers
  `POST /store/carts*` bodies from `cart.ts:371`, the order address copies Medusa
  makes at completion, and the stock-location address. Idempotent, like
  `encryptPii`. **If the only write point is Medusa-internal**, stop and ask the
  owner: the fallback is a subscriber that rewrites the row, which is a write
  outside a workflow and needs an exception (root `CLAUDE.md` section 8).
- [x] T-092.11 [backend] Decrypt snapshot `phone` on the response side (D-062,
  AC3). Extend the existing `decryptPiiResponse` on `/store` to also decrypt
  `phone` inside `shipping_address`/`billing_address`/`addresses` - the existing
  `PII_FIELDS` walk (pii-crypto.ts:106-113) already matches a nested `phone`, so
  this is mostly verifying it runs on cart and customer reads, plus the mask
  still applying afterwards (the mask wrapper is the outer one).
- [x] T-092.12 [storefront] `/akun/alamat` (list, edit form and the create/update
  actions in `lib/data/customer.ts:156-234`) must show and submit a plain phone,
  never the `enc:v1:` envelope, and fall back to a blank when the value is
  missing (D-062, AC3). Small: `/store` responses are already decrypted by
  T-092.11. Check the round-trip re-encrypts on save through the existing
  `POST /store/customers/me/addresses` matcher.
- [x] T-092.13 [backend] Decide and cover the email path: today nothing sends an
  address by email (verified above), so add a one-line guard/comment at the
  notification caller site naming D-062, so the first order email added must
  decrypt before it renders. No template work in the MVP. *(If the owner wants a
  real order email in the MVP, this becomes a decrypt-and-template task.)*
  (D-062, AC3.)
- [x] T-092.14 [qa] A direct DB read of `cart_address.phone`, `order_address.phone`
  and `stock_location_address.phone` shows ciphertext. The `/akun/alamat` and
  `/pengiriman` screens show the plain number for the owner. A cart with no phone
  still completes an order. No API response (store, admin, vendor) contains an
  `enc:v1:` string. (D-062, AC1/AC3.)


### US-093 Orphan KTP uploads are cleaned up - `done (evidence: packages/api/src/workflows/steps/orphan-ktp.ts:16,18-26 (30-day default, `ORPHAN_KTP_RETENTION_DAYS` override/fallback), :39,105 (delete step re-filters on `^private-\d+-ktp\.(jpg|jpeg|png|webp)$`); packages/api/src/jobs/delete-orphan-ktp.ts:35-38 (`schedule: "0 4 * * *"`, batched loop, stops on a 0-delete pass); packages/api/src/workflows/delete-orphan-ktp.ts (one batch per run, result `{ deleted }`); integration-tests/http/orphan-ktp-cleanup.spec.ts 6/6 (:139 AC1, :149 AC3, :159 AC3 public/other private, :172 AC1 fresh, :181 AC2 idempotent, :200 AC2 batch); integration-tests/http/qa-orphan-ktp-independent.spec.ts 9/9 (:119 AC1, :129 AC3 seller-referenced, :174 AC3 public farm photo, :182 AC3 claim video/top-up, :226 AC1 + idempotent, :248 AC2 batch loop with batch=2, :263 job registration, :276/:285 retention config); `bun run test:integration:http -- orphan-ktp` → 2 suites, 15/15 passed; `bun x tsc --noEmit -p .` exit 0; `bun run test:unit` exit 0; `bun run build` success; qa PASS 2026-11-21. Not verified: full HTTP shard suite not rerun, seller paging past 500 rows not exercised at runtime, live cron firing not observed, S3 providers out of scope (local provider only, stated at steps/orphan-ktp.ts:31-32))`
As the **platform**, I want KTP photos never attached to a seller deleted after a
while, so that stray uploads don't pile up forever. *(Plan: Personal data
protection. Owner follow-up 2026-11-15. **In MVP scope by the owner's 2026-11-20
call. Accepted 2026-11-21.**)*
**Note (satisfied):** the old `ponytail:` comment in `packages/api/src/api/store/farm-uploads/route.ts` is gone. The remaining `ponytail:` in `packages/api/src/workflows/steps/orphan-ktp.ts:31-32` is the intentional local-provider note.
- AC1: A private `ktp` file with no seller reference and older than a set age is deleted. Nothing that is referenced is touched.
- AC2: The job runs on a schedule, is idempotent and batches large sets.
- AC3: A KTP attached to a seller, or a public farm photo, is never deleted.
- [x] T-093.1 [backend] Scheduled cleanup job over `private-uploads/` KTP files with no seller reference (idempotent, batched) *(steps/orphan-ktp.ts:68-97,105, jobs/delete-orphan-ktp.ts:35-38, workflows/delete-orphan-ktp.ts, orphan-ktp-cleanup.spec.ts 6/6. `test:integration:http -- orphan-ktp` 15/15)*
- [x] T-093.2 [qa] An orphan older than the age is deleted. A referenced one and a public farm photo are not *(qa-orphan-ktp-independent.spec.ts 9/9: :119, :129, :174, :182, qa PASS 2026-11-21)*

---

## Epic 7: WhatsApp bot (Milestone 7)

> **PARKED by the owner on 2026-11-20 (`mvp-Q12`, "hold for now").** The stories
> below stay `blocked (mvp-Q12)`. No agent starts any US-080 to US-085 or any
> T-080.* - T-085.* task, including the ops ones (T-080.1/.2/.5), until the
> owner lifts the hold. A parked epic is not a queue item.

### US-080 WhatsApp number linked to an account - `blocked (mvp-Q12)`
As a **customer**, I want my WhatsApp number linked to my account so that I can
bid by WhatsApp. *(Plan: WhatsApp bot: Identity)*
- AC1: One number links to one account. The number is the phone given at registration (D-008, US-002 AC3).
- AC2: Messages from unknown numbers get a registration link.
- AC3: The webhook answers within 5 s. Slow work runs after the acknowledgement.
- AC4: Each incoming message is processed once: duplicates are dropped by message `id`.
- AC5: A bid's server time is recorded when the webhook receives it, not when it is processed.
- AC6: Non-command messages and messages in rooms assigned to an agent are ignored by the bot.
- [ ] T-080.1 [ops] Confirm the Qontak API supports incoming messages and template sends, and which plan includes it
- [ ] T-080.2 [ops] Dedicated business number + verified Meta Business account. Owner starts Meta Business verification now (up to 14 business days, D-029)
- [ ] T-080.5 [ops] Owner gets the written Qontak quote: price, Bot + User tokens, webhook access, webhook retry and signature, rate limits, utility charging inside the window, onboarding time (D-029, the bot epic waits for it)
- [ ] T-080.3 [backend] Qontak webhook route (`message_interactions`) + number-to-account lookup. Store both the Bot token (bot replies) and the User token (template sends), refresh them, and keep the API base URL in config (Qontak announced an undated move to `api.mekari.com` with HMAC auth)
- [ ] T-080.4 [qa] Webhook acknowledges within 5 s, drops a duplicate message `id`, ignores non-command and agent-assigned messages

### US-081 Bot sends lot codes on join - `blocked (mvp-Q12)`
- AC1: After joining, the user gets the auction's lots with codes and how to bid (`BID A3 5000000`).
- AC2: The message is an approved utility template, because joining happens on the website, so no 24 h window is open.
- [ ] T-081.1 [backend] Subscriber on join sends the template
- [ ] T-081.2 [ops] Submit the lot-codes utility template to Meta for review (up to 24 h, can't be edited after submission, Meta may reclassify it as marketing)

### US-082 Bid by WhatsApp - `blocked (mvp-Q12)`
- AC1: `BID <lot> <amount>` goes through the same place-bid workflow as the web, with source `whatsapp`.
- AC2: The bot replies "accepted", or "rejected" with the current price.
- [ ] T-082.1 [backend] Command parser that calls the existing workflow (no second rule set)
- [ ] T-082.2 [qa] Web and WhatsApp bids follow identical rules

### US-083 Outbid alert - `blocked (mvp-Q12)`
- AC1: When outbid, the user gets the lot, the new price and a ready-to-send `BID` command.
- AC2: Alerts respect Meta's limits: at most 1 message per user every 6 s, and 250 unique users per 24 h outside the window until business verification (then 2,000). Several outbids for one user inside that gap are coalesced into one alert with the latest price.
- [ ] T-083.1 [backend] Subscriber on the outbid event + utility template

### US-084 Status command - `blocked (mvp-Q12)`
- AC1: `STATUS <lot>` returns the current price and time left.
- [ ] T-084.1 [backend] Command handler (read only)

### US-085 Win message - `blocked (mvp-Q12)`
- AC1: The winner gets the farmer's WhatsApp and bank details and the 1x24 h deadline. *(Conflicts with D-052 and D-044, to be rewritten when `mvp-Q38` is answered. Don't build as written.)*
- [ ] T-085.1 [backend] Subscriber on lot won + utility template

The website must work without WhatsApp. The bot can launch after the web.

**Qontak research (T-080.1, 2026-11-14, official sources).**
- Capability: inbound webhook `message_interactions`. Free-form bot replies inside the 24 h window via `POST /v1/messages/whatsapp/bot` (Bot token). Template sends via `POST /v1/broadcasts/whatsapp/direct` (User token). On all plans with a WhatsApp channel.
- Price not settled: the official page shows Service Suite Plus at Rp2.000.000/month with a 5-user minimum, otherwise a quote. The plan's "about Rp599.000/month" isn't on Qontak's official pricing page.
- Per message from 2026-10-01 (Qontak, non-Lite): Service Rp356,65, Utility Rp366,65, Marketing Rp627,33. Service messages, including bot replies, are now charged, with 1,000 free per number per month. Meta says utility messages inside an open window are charged. Qontak's article says otherwise. VAT not verified.
- Webhook: answer within 5 s. No signature or retry policy documented. Dedupe on message `id`.
- Meta: 1 message per 6 s per user. 250 unique users per 24 h outside the window until business verification (then 2,000). Business verification up to 14 business days. Template review up to 24 h.
- Alternative (not chosen, D-029): Meta Cloud API direct, with the same capabilities, signed webhooks (`X-Hub-Signature-256`), retries and no platform fee. Twilio bills in USD. Fonnte and Wablas are unofficial (ruled out by D-006).

---

## Epic 8: Pilot (Milestone 8)

### US-090 Pilot with friendly farmers - `blocked (mvp-Q12)`
**Blocked 2026-11-20 by the owner's `mvp-Q12` hold.** Only AC1 (the pilot run)
needs the bot decision. T-090.2 to T-090.6 (upgrade routine, file provider,
locking provider, wallet check, CI harness) are bot-independent ops work the
owner may lift on its own - say so if he wants them run before the pilot.
- AC1: One or two farmers run real auctions end to end before public launch.
- [ ] T-090.1 [ops] Pilot checklist: register, top up, farm approval, auction, bids, close, pay, ship, deliver
- [ ] T-090.2 [ops] Upgrade routine from the plan: backup, rehearse on a copy, deploy with no live auction, compare wallet totals
- [ ] T-090.3 [ops] Private-access file provider in production for KTP photos and top-up screenshots (D-017, D-018). The local dev provider has no real access control. Choose the provider and configure it before launch
- [ ] T-090.4 [ops] Shared locking provider (e.g. redis) in production if more than one backend instance runs. Today's lock is in-memory and only serialises within one process (top-up decisions US-012, wallet creation, settings)
- [ ] T-090.5 [ops] Before launch, check for wallets whose balance went below Rp0 before D-019 (dev data only, if any). D-019 lets such a wallet receive only positive corrections, so fix or reset them before real money flows
- [ ] T-090.6 [ops] **Non-blocking** test-harness fix: the full `test:integration:http` run OOMs in a single process at ~37/49 suites (every suite passes individually or in small groups). Raise the Jest heap and/or split the run into batches so CI can run the full suite unattended. Evidence: qa's 2026-11-20 run. No product rule depends on it. Do not let it gate launch.

---

## Epic 9: UI redesign, phase 1 (owner call 2026-11-24, in the MVP, scope B)

**Source:** the owner's exported design, review page `01` (findings, severity,
tokens, component specs, "Bertentangan dengan produk saat ini") and screen boards
`02` - `15`: 02 Lelang ponsel, 03 Detail lot ponsel, 04 Ikut lelang ponsel, 05 Status
bid ponsel, 06 State lain ponsel, 07 Bid Saya/menang ponsel, 08 Top-up ponsel,
09 Lelang desktop, 10 Detail lot desktop, 11 Bid Saya desktop, 12 Saldo/top-up
desktop, 13 Panel bid desktop semua state, 14 Dialog desktop, 15 Memuat/kosong
desktop. Builders read the board named on each story for exact copy, spacing
and component behaviour. **The boards' business rules are not ACs**: where a board
states a rule, the AC below states the plan's current rule instead.

**Scope B (owner, 2026-11-24):** build only what changes no money rule, no auction
rule and no data model. Not in `plan.md` yet (the plan has no redesign note, see
the coverage matrix). Rules that apply to every story here:
- **Rejected by the owner 2026-11-24 (confirms D-058 and plan "Store credit
  wallet". No decision changes):** the design's held bid amount ("ditahan dari
  saldo", "Ditahan untuk bid", "dana kembali ke saldo") and the winner's
  automatic payment from the wallet into escrow/rekber ("dibayar otomatis dari
  saldo", "Di rekber", "Lunas dari saldo"). The design is being revised to drop
  both. **No story may build a held-balance display, a "Di rekber" amount, or an
  auto-pay-from-wallet flow.** The wallet pays platform fees only. The winner
  transfers the winning price to the company bank account within 1x24 h and an
  admin confirms it (D-068, supersedes D-058 on 2026-11-25).
- **Rules changed 2026-11-25:** the join fee is per lot (D-070, built by
  US-111) and koi fields return (D-071, US-105). The extend rule stays
  `extend_window_minutes` (D-065). US-111 replaced the once-per-auction copy
  with per-lot copy (accepted 2026-11-26). Koi rows, card subtitle and koi
  filters appear when US-105 ships. Removing the live room is D-064 (US-106).
- **Also not built:** the board's quarantine stage and "Karantina" timeline step
  (no lot status for it), "Garansi hidup 24 jam" (the plan's claim window is 4 h
  after delivered, admin-editable), "tanpa ongkir tambahan" (not a plan rule),
  "Chat farm" on a won lot (D-052), outbid notifications (the bot is held,
  `mvp-Q12`. No web notification exists), search box and notification bell
  (owner 2026-11-25: left out), "Ingatkan saya" and the watch heart (D-066), and
  the footer redesign (owner 2026-11-25: out of scope for now).
- **Winner payment details (D-068):** a won lot shows the **company** bank
  account (`GET /store/platform-bank-account`), the amount and the 1x24 h
  deadline (US-108). No screen shows the farmer's bank or payment details.
- **Components:** shadcn is not added as a dependency. The board's shadcn
  components map onto `@koi/ui` (D-005), built on `@base-ui/react` like the
  existing `sheet`, `tabs` and `dropdown-menu` primitives.
- **Every screen:** Indonesian copy. Status = icon + text, never colour only. Tap
  targets at least 44x44 px on mobile. Visible focus ring. Image `alt` text.
  Loading, empty and error states. No horizontal scroll at 390 px. User-facing
  errors from the backend shown verbatim (D-055). Money via `formatPrice()`
  (`id-ID`), times in `Asia/Jakarta` labelled `WIB`.

**Order (updated 2026-11-25):** most of US-096 to US-101, US-103, US-106 and
US-107 is built. US-103, US-106 and US-107 are now accepted (2026-11-25) as are
US-096, US-097, US-098 and US-099. First the remaining qa pass on what is built
(T-100.3), with
the small fixes T-102.6 (top-up `?amount`, done 2026-11-25), T-103.7 (brand) and T-106.3
(dead `BidTerminal`) alongside. Then the new-export tasks in this order:
T-103.5 (header) to T-097.5 to T-097.7 (`/lelang`) to T-099.6, T-099.7
(lot page, both done 2026-11-25, data-gated states in T-099.9) to T-100.2 (disconnected) to T-101.3, T-101.4 (won card, done 2026-11-25, data-gated states in T-101.6) to T-102.8 (Saldo & top-up, done 2026-11-25) to T-103.6 (account menu, last,
once the merged pages exist). Koi-dependent tasks (T-098.6, T-105.3) follow
US-105, with the US-098 follow-up T-098.8. Original order, kept for history: US-095 is done. T-096.1 and T-096.2
(backend) come next. They have no shared files and run in parallel. Then US-097 and US-098, then
US-099, US-100, US-101. US-102 is done (accepted 2026-11-25). US-103 is done (accepted 2026-11-25, its
AC5 footer is deferred to T-103.9). US-107 (shell in the layouts, loading
skeletons) is done (accepted 2026-11-25).

### US-095 Design tokens and primitives - `done (evidence: packages/ui/src/styles.css:17-60 defines every AC1 token (--primary #3730a3, --price-panel #1e1b4b, --accent #eef2ff, --foreground #090909, --muted-foreground #404040, --input #8a8a8a, --border #d4d4d4, --divider #e5e5e5, --surface #f5f5f5, --signal #d52d25, --success #15803d, --warning #b45309); :141-144 radius badge 4 / control 8 / dialog 12 / sheet 16; QA computed --primary #3730a3, --price-panel #1e1b4b, --signal #d52d25, --success #15803d and --warning #b45309 on both apps; Button.tsx:14,33-40 48 px mobile, 40 md, 32 sm, 48 lg, flat, with 44 px mobile hit areas on xs/sm/icon via after:; Badge.tsx:23-24,47,49 h-6, 12 px bold, 4 px radius, 14 px icon, required label, icon slot and signal/success/warning/neutral; Card primitives/card.tsx:14, Dialog primitives/dialog.tsx:59 and Sheet sheet.tsx:45,56 are 1 px edge, 8/12/16 px radius, no box-shadow (QA computed box-shadow: none on Card, the admin sign-in card, the storefront header and home panels); Accordion primitives/accordion.tsx:41,50 has min-h-12, a focus-visible ring, aria-expanded from Base UI and a 20 px icon; Alert primitives/alert.tsx:9-18 carries icon + title + text, 20 px icon, tone not colour-only and role passed by the caller; Dialog, Skeleton, Accordion and Alert exported at index.ts:6-7,20-27,33; Instrument Sans in storefront-koi/src/app/layout.tsx:2,13-15 and admin-koi/src/app/layout.tsx:2,6-8, Geist removed from both package.json; QA measured all text pairs >=4.5:1 in light and dark, buttons 48/40, badge 24 and bottom sheet 16; packages/ui tsc clean, storefront check 258/258, admin check 62/62, no new dependency. Not verified at runtime: Dialog/Accordion/Alert have no caller yet, so keyboard and focus behaviour is code-reviewed only (T-095.7); tabular-nums spot-checked on BidTerminal, LotPage, AuctionProductCard and Wallet, not every price/time site; icon sizes audited in badge/alert/accordion, not everywhere)`
As a **customer, farmer or admin**, I want every Koi screen to share one calm,
high-contrast look so that prices, times and status read at a glance. *(Design:
review page 01, "Sistem" and "Spesifikasi komponen". D-005.)*
- AC1: `packages/ui/src/styles.css` defines the tokens: primary `#3730a3`, price panel `#1e1b4b`, accent tint `#eef2ff`, foreground `#090909`, muted foreground `#404040`, input border `#8a8a8a`, component border `#d4d4d4`, divider `#e5e5e5`, surface `#f5f5f5`, page white, signal `#d52d25`, success `#15803d`, warning `#b45309`. Components use the tokens, never raw hex (storefront rule).
- AC2: Instrument Sans is the font in both Koi apps. Type scale 12 - 14 - 16 - 18 - 20 - 24 - 30 - 36. Body 16/24, caption 14/20, label 12 uppercase. Every price and time renders with `tabular-nums`.
- AC3: Spacing on a 4 px grid (page edge 16 mobile / 32 desktop, card padding 16, panel 20). Radius 4 for badge and inner tab, 8 for button, input, card and box, 12 for dialog, 16 for the mobile bottom sheet, full for pill and avatar. Borders 1 px. No `box-shadow` on Card, Button, Badge, Dialog or Sheet (focus rings excepted).
- AC4: Button heights: 48 px on mobile. On desktop 40 px default, 48 px large, 32 px small. Every interactive control on mobile has a hit area of at least 44x44 px.
- AC5: Badge is 24 px high, 12 px bold text, 14 px icon, with variants signal (live, outbid), success (highest, won), warning (needs action) and neutral. The variant API requires a text label. An icon is supported in every variant.
- AC6: `@koi/ui` adds the primitives this epic calls, each with at least one caller in this epic: `Dialog` (focus moves in, focus is trapped, Esc and the close button cancel, focus returns to the trigger), `Skeleton`, `Accordion` (keyboard operable, `aria-expanded`), `Alert` (icon + title + text. `role="status"` option for live announcements). `Sheet` gains a bottom side with radius 16 if it lacks one.
- AC7: Icons are `lucide-react` at stroke 2: 14 in badges, 16 in buttons and text, 20 in alerts and header buttons, 24 in the bottom nav, 32 in empty states.
- AC8: Text and token pairs meet WCAG AA (4.5:1 normal text, 3:1 large text and UI component borders). Every primitive shows a visible `:focus-visible` ring.
- AC9: No new npm dependency (fonts via `next/font/google`). `packages/ui` tsc, storefront-koi `bun run check` and admin-koi `bun run check` pass.
- [x] T-095.1 [ui] *(done 2026-11-24: `styles.css:17-60,141-144`. `Button.tsx:14,33-40`. `Badge.tsx:23-24,47,49`. QA computed no shadows, 1 px edges and >=4.5:1 text pairs.)* Tokens, font variables, radius, 1 px borders, no shadows in `styles.css`. Button sizes. Badge variants with icon slot and required label (AC1, AC3 to AC5, AC7, AC8)
- [x] T-095.2 [ui] *(done 2026-11-24: `primitives/dialog.tsx:59`, `skeleton.tsx`, `accordion.tsx:41,50`, `alert.tsx:9-18`, `sheet.tsx:45,56`. Exported `index.ts:6-7,20-27,33`. Base UI modal focus trap and Esc in code, runtime check T-095.7.)* `Dialog`, `Skeleton`, `Accordion`, `Alert` primitives on `@base-ui/react`, bottom `Sheet` side, exports (AC6, AC8)
- [x] T-095.3 [storefront] *(done 2026-11-24: `app/layout.tsx:2,13-15`. Theme mapped to tokens in `globals.css`. Geist gone from `package.json`. QA computed no shadow on the header and home panels.)* Load Instrument Sans in the root layout, map the app theme (`globals.css`) onto the new tokens, remove conflicting shadows and raw colours on shared surfaces (AC2, AC3, AC9)
- [x] T-095.4 [admin] *(done 2026-11-24: `app/layout.tsx:2,6-8`. Theme mapped. QA computed no shadow on the sign-in card. Admin check 62/62.)* Same font and theme mapping in admin-koi. Admin pages keep working (AC2, AC9)
- [x] T-095.5 [qa] *(done 2026-11-24: qa PASS AC1 to AC9, contrast every text pair >=4.5:1 light and dark, render-check `/`, `/lelang` and the admin home. Storefront 258/258, admin 62/62, `packages/ui` tsc clean. Dialog keyboard behaviour not runnable without a caller, split to T-095.7.)* Contrast check of every token pair used for text and borders, focus ring on each primitive, Dialog keyboard behaviour, no shadows, both apps' `bun run check`, render-check `/`, `/lelang` and the admin home (AC1 to AC9)
- [ ] T-095.6 [storefront] Replace the four remaining `rounded-md` (6 px) boxes with the 8 px control radius: `Farm.tsx:134,183,518` and `CreateAuction.tsx:211` (AC3) *(new 2026-11-24 at US-095 acceptance, non-blocking, every other redesigned surface is 8 px)*
- [ ] T-095.7 [qa] First-caller runtime check for AC6: when US-098/US-099 wire `Dialog`, `Accordion` and `Alert`, verify in a browser that focus moves in, is trapped and returns to the trigger, Esc and the close button cancel, the accordion is keyboard operable with `aria-expanded`, and `role="status"` announces *(new 2026-11-24 at US-095 acceptance, the primitives have no caller yet, so only the code path was reviewed)*

### US-096 Lot numbers, extend window and the viewer's bid position in the API - `done (qa PASS 2026-11-25 on AC1–AC6; per-AC evidence below)`
As a **customer**, I want a short lot number and to see where my bid stands so
that I never read an internal id and always know if I am winning. *(Design: review
findings "ID internal lot_01M7..." and "Status bid". Boards 03, 05, 10, 13.)*
- AC1: `GET /store/lots` and `GET /store/lots/:id` return `lot_number`: the 1-based position of the lot within its auction, ordered by `created_at`, then `id`. **No new column**: lots are added or removed only while the auction is `draft` (`packages/api/src/api/vendor/auctions/[id]/lots/route.ts`, `[lot_id]/route.ts`, D-032), and public pages show only `scheduled`, `live` and `closed` auctions (D-046), so the position is fixed before anyone sees it.
- AC2: The storefront displays it as `Lot #` plus two digits (`Lot #07`, `Lot #12`). The internal `lot_…` id is never rendered as text on any storefront page (breadcrumb, badge, title, card). URLs may still carry it.
- AC3: Both store lot routes also return the auction's `extend_window_minutes` (existing column, US-015 AC2), so every extend line on the storefront uses the window in force for that auction, never a hard-coded number.
- AC4: New customer-only `GET /store/my-bids` (optional `lot_id` filter, several allowed) returns, for each lot where the customer has a non-removed bid: `lot_id`, the customer's highest non-removed bid, the customer's own non-removed bids (amount, time) so the history can label them "Anda", and `position`: `highest` (lot `open`, the customer holds the top non-removed bid), `outbid` (lot `open`, someone else does), `won` (the lot's saved `winner_customer_id` is the customer), `lost` (the lot closed with another winner) or `cancelled` (lot `cancelled`). `won`/`lost` read the saved result on the lot, never recompute from bids. Identity from the token. 401 without one. No other customer's name or id in the body.
- AC5: Reads only (`query.graph`), no workflow, no migration. `bun run codegen` run so the storefront client is typed.
- AC6: Storefront helpers (each with a `*.test.ts`): lot label (`Lot #07`). Absolute end time `Sel 24 Nov, 20.00 WIB` (short) and `Selasa, 24 Nov 2026, 20.00 WIB` (long), always `Asia/Jakarta`. Relative time `38 menit lagi`, `1 hari 15 jam lagi`, `3 hari lagi`. Bid count `1 bid` / `3 bid` (never `bids`).
- [x] T-096.1 [backend] `lot_number` and `extend_window_minutes` on both store lot routes + spec cases (ordering, stable across calls, cancelled lot keeps its number) (AC1, AC3, AC5) *(qa PASS 2026-11-25. `1008b7c`, `store/lots/route.ts:200-233`, `store-lots.spec.ts:660,742`)*
- [x] T-096.2 [backend] `GET /store/my-bids` route + spec: each `position`, removed bids ignored, 401 anonymous, no other bidder's identity, `lot_id` filter (AC4, AC5) *(qa PASS 2026-11-25. `1008b7c`, `store/my-bids/route.ts`, `my-bids.spec.ts:236-328`)*
- [x] T-096.3 [storefront] Fetchers and adapters for the new fields and route. Lot label, WIB end-time, relative-time and bid-count helpers with tests (AC2, AC6) *(qa PASS 2026-11-25. `c8b31ff`, `lib/helpers/wib.ts`, `lot-card.ts`, `adapters/my-bids.ts` with tests)*
- [x] T-096.4 [qa] Verify AC1 to AC6, including a grep for rendered `lot_` ids on `/lelang` and a lot page *(qa PASS 2026-11-25, no bugs, 400/400 storefront tests, signed-in `/akun/bid` and lot page checked in the browser. No rendered `lot_` id found)*

**Accepted 2026-11-25.** qa PASS on AC1 to AC6, no bugs. Evidence:
- AC1: `lotNumbers` derives the 1-based position from every sibling lot, cancelled included, sorted `created_at` then `id`, and never sorts by status (`packages/api/src/api/store/lots/route.ts:200-233`). Both the feed and `GET /store/lots/:id` map through `toStoreLots` to `toStoreLot` (`route.ts:111,135,176`, `[id]/route.ts:8,22`). Spec covers `1..N` per auction, stability across calls and pages, and a cancelled lot keeping its number (`packages/api/integration-tests/http/store-lots.spec.ts:660`).
- AC2: `formatLotNumber` pads to two digits (`apps/storefront-koi/src/lib/helpers/lot-card.ts:6`), asserted in `lot-card.test.ts:18`. Grep across `apps/storefront-koi/src` for `lot_` as rendered text returns none. The only `lot` text is the legitimate `{auction.lot_count} lot` (`FarmHomePage.tsx:277`). qa checked `/lelang`, a lot page, `/` and `/akun/bid` in the browser.
- AC3: `extend_window_minutes` is read from `auction.extend_window_minutes` on both routes (`route.ts:47,95,163`). Spec proves both routes (`store-lots.spec.ts:742`). qa drove the extend line with auction windows of 7 and 12 minutes against a live auction's 5, so no hard-coded value.
- AC4: `GET /store/my-bids` takes identity from `req.auth_context.actor_id` (`packages/api/src/api/store/my-bids/route.ts:75`) behind customer auth (`packages/api/src/api/middlewares.ts:451-458`). `positionOf` reads saved data: `cancelled` to `won` from `winner_customer_id` to `highest`/`outbid` while `open` to `lost` (`route.ts:55-68`). Removed bids are excluded from the query, the top-bid and the history (`route.ts:43-52,79-88`). `validators.ts:8-14` accepts one or several `lot_id`. Spec covers positions with removed bids, isolation between customers, the filter, the empty list and 401 (`my-bids.spec.ts:236,278,305,322,328`). qa verified signed in on the lot page and `/akun/bid`: `Anda tertinggi` and `Bid Anda tersalip · Rp 3.750.000`.
- AC5: Both routes read only through `query.graph` (`lots/route.ts:45,82`. `my-bids/route.ts:79,109`). No workflow and no migration in `1008b7c`. Codegen updated `.mercur/routes.d.ts:707` with `myBids`, and the storefront calls the typed client at `apps/storefront-koi/src/lib/data/lots.ts:92`.
- AC6: `formatLotNumber`, `formatEndTime`, `formatTimeLeft` and `formatBidCount` live in `lib/helpers/lot-card.ts:6-26` with Jakarta parts from `lib/helpers/wib.ts`. Tests assert `Lot #07`, `Sel 24 Nov, 20.00 WIB`, `Selasa, 24 Nov 2026, 20.00 WIB`, `38 menit lagi`, `1 hari 15 jam lagi`, `2 hari lagi`/`1 hari lagi` (same path as `3 hari lagi`), and `1 bid`/`3 bid` (`lot-card.test.ts:18,24,25,31,43,71,74,76,77`). qa saw `2 hari 19 jam lagi` in the browser, `1 bid` and `3 bid`, the short and long WIB forms, 400/400 tests, no overflow, and 3:2 card images.
- Not proven: one attribute-only hydration warning appeared once during a dev-server restart and did not recur in the next 27 loads. The console diff was not captured. Not an AC and not reproducible, but run the render-check again if it recurs. qa also flagged a non-blocking `as never` + `as unknown as` cast in `lib/data/lots.ts:53-61`, recorded under Unplanned.

### US-097 Auction list and lot cards - `done (qa PASS 2026-11-25 on AC1–AC18; per-AC evidence below)`
As a **customer**, I want to scan auctions by price and time left so that I can
pick a lot quickly. *(Design: boards 02, 09, 06 state 1, 15 state 1, review findings
"Kartu lot, daftar lelang", "Kartu lot", "Beranda, kartu hero".)* Depends on US-095,
T-096.1, T-096.2, T-096.3.
- AC1: `/lelang` tabs read `Live · n`, `Akan datang · n`, `Selesai`, mapping to `live`, `scheduled` and `closed` auctions (D-046, US-040 counts).
- AC2: Each lot card is one link to the lot page (one tab stop, visible focus ring). No separate "Lihat detail" button anywhere on the card.
- AC3: Card content: status chip. Lot title. `Lot #NN`. Farm name. Label `Bid tertinggi · N bid` with the current price, or `Harga awal (OB)` with OB when there is no bid. Price in large tabular numerals on its own line, never truncated at 390 px. Relative time (`38 menit lagi`) and absolute end (`Sel 24 Nov, 20.00 WIB`). A closed lot shows `Berakhir Sel 24 Nov, 20.00 WIB` and its final price and sold/unsold state (D-046). A cancelled lot shows `Dibatalkan` with no price (D-050).
- AC4: Status chips, each icon + text: `Live` (signal), `Berakhir < 1 jam` (warning, open lot with under 60 minutes left), `Akan datang` (neutral), `Selesai` (neutral), `Dibatalkan` (neutral).
- AC5: A signed-in customer with a bid on the lot sees `Anda tertinggi` (success) or `Bid Anda tersalip · Rp X` (signal, X = their highest bid) from `GET /store/my-bids`. Guests and customers without a bid see neither. No join-fee line on the card.
- AC6: Upcoming auctions show farm, lot count, start `Sab 28 Nov, 19.00 WIB`, with a dashed-border card. No "Ingatkan saya" button (`mvp-Q59`).
- AC7: An info strip states the current rules without numbers that vary per auction: top up the balance, join an auction (one join fee per auction, paid from the balance), then bid. Late bids extend that lot. It links to the existing `/panduan` page. No per-lot fee, no 2-minute rule, no held balance, no auto-pay.
- AC8: Loading shows skeleton cards shaped like the card (photo, title, price, time) while header and tabs stay usable. An empty tab says why and links to another tab. A fetch error shows an Indonesian message with "Coba lagi".
- AC9: Card images have `alt` = the lot title.
- AC10: The home page hero features only an `open` lot. A closed, sold or cancelled lot is never shown with a "Pasang Bid" action (fixes `apps/storefront-koi/src/components/sections/HomePage/components/Home.tsx:101-113`).
- AC11: No heart or watch control (D-066). *(Changed 2026-11-25: koi filters are no longer excluded, D-071 brings them back and US-105 T-105.3 builds them.)*
- AC12 *(new export 2026-11-25, boards 01, 08)*: a grey (`--surface`) hero band with the eyebrow `KATALOG LELANG`, the page title and a signal-coloured `Lelang live` button that selects the Live tab. On desktop the tabs sit right-aligned on the title row.
- AC13 *(new export)*: at 1024 px and wider, a left sidebar holds `Urutkan` (a select. `Berakhir paling cepat` is the default) and, for a signed-in customer, the toggle `Yang saya ikuti` (lots they joined, lands with US-111 T-111.6). The lot grid has 3 columns. At 1440 px the content is 1216 px wide (112 px edges, US-103 AC9). The koi filters (`Varietas` with counts, `Ukuran (cm)` min/max, `Bersertifikat`, `Ada video`) join the sidebar with US-105.
- AC14 *(new export)*: lot card photo is 3:2. The `Live` chip has a dot plus text. The card's second line reads `{umur} · {jenis kelamin} · {farm}` once US-105 ships (farm only until then). With per-lot join (US-111) a card the viewer has not joined may show `Belum ikut · biaya ikut Rp X` (board 08), replacing AC5's "no join-fee line".
- AC15 *(new export)*: the active tab carries a signal dot plus its text (not colour only). The guide strip (AC7) uses the accent tint `--accent` with a 1 px border.
- AC16 *(new export, board 01)*: on phones a horizontally scrollable chip row `Filter` - `Varietas` - `Ukuran` - `Berakhir duluan`. `Filter` opens the bottom sheet with every sidebar control. `Varietas` and `Ukuran` appear with US-105. Chips are at least 44 px tall (hit area) and keyboard operable.
- AC17 *(new export)*: on the Live tab, a section `Akan datang` with up to 2 session cards and `Lihat semua` (opens the `Akan datang` tab): a date tile (month + day), `Sesi {farm}`, `{n} lot · {start, WIB}` and, once US-105 ships, the session's varieties. No "Ingatkan saya" (D-066).
- AC18 *(new export)*: the guide strip (AC7) states the rules in force: per-lot join fee once US-111 ships, refunded only if the auction is cancelled (D-034). A late bid extends that lot by `extend_window_minutes`. The winner transfers to the Koi Auction House account within 1x24 h (D-068). Never "2 menit", "dibayar otomatis dari saldo", "rekber" or "karantina".
- [x] T-097.1 [storefront] Redesigned lot card (`AuctionProductCard`): whole-card link, chips, price and time block, viewer position, cancelled/closed variants (AC2 to AC5, AC9)
- [x] T-097.2 [storefront] `/lelang` tabs, live/upcoming/ended grouping, info strip, skeleton/empty/error states (AC1, AC6 to AC8, AC11)
- [x] T-097.3 [storefront] Home hero shows only an open lot. No bid action on closed lots (AC10)
- [x] T-097.4 [qa] Verify AC1 to AC11 at 390 px and 1440 px, keyboard pass over the cards, render-check `/` and `/lelang`: qa PASS 2026-11-25. AC6 and parts of AC3/AC4/AC8 code and test verified only (T-097.9)
- [x] T-097.5 [storefront] Hero band, eyebrow, `Lelang live` button, right-aligned desktop tabs, active-tab dot, accent guide strip with the AC18 copy (AC12, AC15, AC18) (`AuctionsPage/components/Auctions.tsx:177-210`, `AuctionTabs.tsx`, `GuideStrip.tsx`)
- [x] T-097.6 [storefront] Desktop sidebar with `Urutkan`, 3-column grid (`atoms/FeedGrid/FeedGrid.tsx`), phone chip row with the Filter sheet (reuse the `FacetSidebar` bottom-sheet pattern from `992b1ea`) (AC13, AC16). Checked: `GET /store/lots` takes no sort, so the select shows the one order the route returns (`Berakhir paling cepat`), which is what AC13 requires. No [backend] subtask opened
- [x] T-097.7 [storefront] Card photo 3:2, `Live` chip with dot, upcoming session cards with `Lihat semua` (AC14, AC17) (`organisms/ProductCard/AuctionProductCard.tsx`, `UpcomingAuctionCard.tsx`)
- [x] T-097.8 [qa] Verify AC12 to AC18 at 390 px and 1440 px against boards 01 and 08. Keyboard pass over chips and sidebar. Render-check `/lelang`: qa PASS 2026-11-25
- [ ] T-097.9 [qa] **Follow-up after acceptance. It does not change US-097's status.** When the database holds a sold lot, a cancelled lot, a lot under 60 minutes and a scheduled session, re-verify in the browser at 390 px: AC3 (sold/unsold/cancelled card), AC4 (`Berakhir < 1 jam`), AC6 (upcoming card) and AC8 (fetch error). Today those paths are code and unit-test verified only.

**Accepted 2026-11-25.** qa PASS on AC1 to AC18. Checks: `cd apps/storefront-koi && bun run test` gives 400 pass, 0 fail. `/` and `/lelang` checked in the browser at 390, 1024 and 1440 px with zero hydration errors. AC1 to AC11:
- AC1: tabs `Live · n`, `Akan datang · n`, `Selesai` from `AUCTION_TABS`/`tabLabel`, `apps/storefront-koi/src/components/sections/AuctionsPage/components/AuctionTabs.tsx:12-52`. QA PASS.
- AC2: one link per card through the `after:absolute after:inset-0` overlay, `apps/storefront-koi/src/components/organisms/ProductCard/AuctionProductCard.tsx:86-92`. QA keyboard pass saw one tab stop and a visible focus ring.
- AC3: status chip, title, `Lot #NN`, farm, `Bid tertinggi · N bid`/`Harga awal (OB)`, price and time block, `AuctionProductCard.tsx:57-160` and `src/lib/helpers/lot-card.ts:119-134`. Closed and cancelled labels from `lotClosedLabel` (`lot-card.ts:119-122`) and `Dibatalkan` (`AuctionProductCard.tsx:143-145`). **Partly data-gated:** the sold, unsold and cancelled cards have no row to render today, so they are code and unit-test verified only (`closed-lot-label.test.ts:10-21`, `lot-card.test.ts:114-116`). See T-097.9.
- AC4: `lotStatusChip` (`lot-card.ts:89-102`) gives each chip an icon and text: `Live` (live), `Berakhir < 1 jam` (clock), `Akan datang` (calendar), `Selesai` (done), `Dibatalkan` (cancelled). The `< 1 jam` case is test-verified (`lot-card.test.ts:85`), not seen in the browser today.
- AC5: `Anda tertinggi` / `Bid Anda tersalip · Rp X` from `viewerPositionChip` (`lot-card.ts:106-113`), fed by `GET /store/my-bids` (`src/lib/adapters/my-bids.ts:4-14`) and rendered at `AuctionProductCard.tsx:113-120`. QA PASS, guests and customers without a bid see neither.
- AC6: `UpcomingAuctionCard.tsx:19-44` with dashed border, `Sesi {farm}`, `{n} lot · {start, WIB}`, no "Ingatkan saya". **Data-gated:** no scheduled session in the database, so code and unit-test verified only (T-097.9).
- AC7: `GuideStrip.tsx:9-31` links to `/panduan` and states top up, join once per auction, bid, late bid extends. No per-lot fee, no 2-minute rule, no held balance, no auto-pay. QA PASS.
- AC8: skeleton `AuctionsSkeleton.tsx`, empty tab copy with a link to another tab, error `EmptyFeed` with `Coba lagi` (`Auctions.tsx:70-80`). Loading and empty seen in the browser, the error state **data-gated** (no failing request to force it today), so code-verified (T-097.9).
- AC9: `alt={title || lotLabel}`, `AuctionProductCard.tsx:70`. QA PASS.
- AC10: `src/components/sections/HomePage/HomePage.tsx:13-17` queries `status: 'live'` and `pickHome` keeps only open lots, so no closed lot reaches a bid action. QA PASS on `/`.
- AC11: no heart or watch control in the cards, the sidebar or the tab bar. QA PASS.

AC12 to AC18:
- AC12: hero band `bg-surface` with `Eyebrow` `Katalog Lelang` (uppercased by `atoms/Eyebrow/Eyebrow.tsx:13`), signal `Lelang live` button and tabs right-aligned on desktop, `Auctions.tsx:177-210`. Browser-verified at 1024 and 1440, stacked at 390.
- AC13: sidebar `Urutkan` with `Berakhir paling cepat` as the only order and the default (`AuctionFilters.tsx:15-39`), static `Baru selesai` on Selesai (`:43-55`), 3-column grid (`Auctions.tsx:130`), 1216 px content at 1440 px (`src/const/layout.ts:4`: 1280 px box minus 2x32 px padding, centred, measured). QA PASS. `GET /store/lots` has no sort param (`packages/api/src/api/store/lots/route.ts`), so the select names the one order the API returns. AC13 only requires that default. **Partly delivered:** `Yang saya ikuti` was delivered by US-111 T-111.6 (accepted 2026-11-26). `Varietas`, `Ukuran (cm)`, `Bersertifikat` and `Ada video` wait on US-105 (T-105.3).
- AC14: 3:2 photo (`AuctionProductCard.tsx:72,75`), `Live` chip with dot, dashed upcoming card. QA measured. **Partly delivered:** the second line is farm only (`AuctionProductCard.tsx:105-110`). The `{umur} · {jenis kelamin}` part waits on US-105. `Belum ikut · biaya ikut Rp X` was delivered by US-111 (accepted 2026-11-26).
- AC15: active tab carries a dot plus its text (`AuctionTabs.tsx:48-51`). Guide strip uses `bg-accent` with a 1 px `border-accent-foreground/25` (`GuideStrip.tsx:13`). QA PASS.
- AC16: phone chips are `min-h-11` = 44 px (`AuctionFilters.tsx:25`), `Filter` opens the sheet holding every sidebar control, focus returns on close. QA PASS, no horizontal overflow at 390. **Partly delivered:** `Varietas` and `Ukuran` chips wait on US-105 (T-105.3).
- AC17: the `Akan datang` section is drawn only when `tab === 'live' && upcoming.length > 0` (`Auctions.tsx:83-105`), so it is hidden at 0 sessions. Date tile, `Sesi {farm}`, `{n} lot · {start, WIB}` and `Lihat semua` in `UpcomingAuctionCard.tsx:19-44`. The hidden case is browser-verified. The populated case is code and unit-test verified only (T-097.9). **Partly delivered:** session varieties wait on US-105.
- AC18: `GuideStrip.tsx:16-28` states the rules in force (join fee per lot, refunded only if the auction is cancelled, a late bid extends that lot, the winner transfers to the Koi Auction House account within 1x24 h). Grep for "2 menit", "dibayar otomatis", "rekber" and "karantina" in `src/components/sections/AuctionsPage` and `src/components/organisms/ProductCard` returns no hit. **Delivered:** the per-lot join-fee wording shipped with US-111 (accepted 2026-11-26).

### US-098 Lot page layout, specification, history and rules summary - `done (qa PASS 2026-11-25 on AC1–AC13; AC14 and the AC12 video half land with US-105 and do not gate this story; AC7/AC12 multi-photo and AC8 cancelled paths are code-verified only, follow-up T-098.8)`
As a **customer**, I want the lot's price, time, details and rules on one clear
page so that I know what I am bidding on and under which rules. *(Design: boards
03, 10. Review findings "Detail lot, ponsel", "Detail lot, sebelum bid pertama",
"Varietas di kartu & spesifikasi".)* Depends on US-095, T-096.1, T-096.3.
- AC1: Breadcrumb `Lelang / {farm name} / Lot #NN · {title}`. The page header shows `Lot #NN`. No internal id as text (US-096 AC2).
- AC2: Price panel (price-panel colour): `Bid tertinggi · N bid` and the current price, or `Harga awal (OB)` with OB when there is no bid. The price sits on its own line in tabular numerals and is never clipped at 390 px. `Sisa waktu` as `mm:ss` under one hour, otherwise days or hours. `Berakhir Selasa, 24 Nov 2026, 20.00 WIB` (desktop) / `Berakhir Sel 24 Nov 2026, 20.00 WIB` (mobile). Rows `Harga awal (OB)`, `Kelipatan (KB)` and `Bid berikutnya minimal` (OB with no bid, else current price + KB, D-023).
- AC3: Desktop (1440 px): two columns. Gallery and tabs (`Spesifikasi`, `Riwayat bid · N`, `Tentang farm`) on the left, the bid panel on the right, sticky while the page scrolls. Mobile (390 px): one column with a sticky bottom bar holding the price, time left and the primary action (the action itself is US-099).
- AC4: `Spesifikasi` shows only data that exists: `Kategori` (the auction's fee category, the row is labelled `Kategori`, never `Varietas`), farm (links to the farm page), delivery method (self-delivery or courier, plan "Delivery") and the lot description as `Catatan farm`. Variety, size, age, sex and certificate rows are hidden until US-105 ships (D-071, then AC14). No empty `Varietas` row (fixes `apps/storefront-koi/src/components/cells/SpecSheet/SpecSheet.tsx:59`).
- AC5: Bid history: masked bidder (D-051), amount, relative time. The top row carries a `Tertinggi` label (icon + text). A signed-in viewer's own rows read `Anda` instead of their mask (US-096 AC4). Mobile shows the latest 3 rows with `Lihat semua` opening the full history. Desktop shows it in the `Riwayat bid` tab.
- AC6: Rules summary `Aturan lot ini` beside the bid panel (desktop) / below the history (mobile), current rules only: join fee Rp X, paid once per lot from the balance (US-111, the original auction-wide wording was replaced). Not refunded when you lose or leave, refunded only if the farmer or an admin cancels the auction (plan "Store credit wallet", D-034). Next minimum and KB. A bid in the last `extend_window_minutes` minutes moves this lot's end to that many minutes after the bid, each lot on its own (plan "Extend"). Bids can't be withdrawn (plan "Bidding"). The winner transfers the winning price to the Koi Auction House bank account within 1x24 h, an admin confirms it and the farmer then ships (D-068, changed 2026-11-25 from D-058's "pays the farmer directly", copy change in T-108.5). The join-fee line changed to per lot with US-111 (accepted 2026-11-26). Link `Baca aturan lengkap` to `/panduan`. It never mentions held balance, auto-pay, rekber, a per-lot fee, a 2-minute trigger, quarantine or a 24-hour live guarantee.
- AC7: Gallery images have `alt` = `{title}, foto n dari m`. A counter `1 / 4`. Previous/next controls at least 44 px.
- AC8: Closed (D-046, D-051) and cancelled (D-050) lots keep their current rules: final price and sold state, never the winner's identity. A cancelled lot shows `Dibatalkan` with no price and no bids.
- AC9: Loading shows a skeleton of the panel and gallery. An unknown lot keeps the real 404 (US-040).
- [x] T-098.1 [storefront] Header, breadcrumb, price panel with OB/KB/next minimum, no clipping at 390 px (AC1, AC2, AC8, AC9) *qa PASS 2026-11-25*
- [x] T-098.2 [storefront] Desktop two-column layout with sticky panel and tabs. Specification rows. Bid history with `Tertinggi`/`Anda` labels and `Lihat semua` (AC3, AC4, AC5, AC7) *qa PASS 2026-11-25*
- [x] T-098.3 [storefront] Rules summary from live data (join fee, KB, extend window) and the mobile sticky bottom bar shell (AC3, AC6) *qa PASS 2026-11-25*
- AC10 *(new export 2026-11-25, board 09)*: desktop breadcrumb `Lelang / Sesi {farm}, {start}–{end} / Lot #NN · {title}` with `/` separators at 14 px (dates as `22–29 Nov`). Replaces AC1's middle crumb.
- AC11 *(new export, boards 02, 09)*: the lot header has a share button (labelled `Bagikan`) that opens the device share sheet where supported, otherwise copies the lot URL and announces `Tautan disalin` (`role="status"`). No heart (D-066).
- AC12 *(new export)*: gallery with thumbnails (current one marked, not colour only), `Perbesar` opening the photo in a Dialog (Esc closes, focus returns), previous/next arrows at least 44 px, and, when the lot has a YouTube link (US-105), a `Video` tile that plays it in the gallery through a `youtube-nocookie.com` embed. A lot without a video shows no video tile.
- AC13 *(new export, boards 09, 12)*: on desktop the bid panel is a bordered card. Status alerts render inside it. The OB and KB boxes sit outside the dark price panel on the accent tint. The `Aturan lot ini` list (AC6) sits under the card.
- AC14 *(new export, D-071, lands with US-105)*: `Spesifikasi` adds `Varietas`, `Ukuran`, `Umur`, `Jenis kelamin`, `Sertifikat`, `Asal kolam` and a `Catatan breeder` paragraph. An empty optional field shows no row. `Kategori` stays.
- [x] T-098.4 [qa] Verify AC1 to AC9 on an open, closed, cancelled and no-bid lot at 390 px and 1440 px. Grep the rendered rules text for "ditahan", "rekber", "otomatis", "2 menit". Render-check *qa PASS 2026-11-25 on open, closed sold/unsold and no-bid lots. The database holds no cancelled lot, so that case is code-verified only (T-098.8)*
- [x] T-098.5 [storefront] Breadcrumb, share button, gallery thumbnails/zoom/arrows, bordered desktop bid card with OB/KB boxes outside the price panel (AC10 to AC13) (`cells/MediaGallery/MediaGallery.tsx`, `molecules/LotIdentity/LotIdentity.tsx`, `LotDetailsPage/components/LotPage.tsx`) *qa PASS 2026-11-25*
- [x] T-098.6 [storefront] Video tile and koi specification rows, after US-105 T-105.1 (AC12 video part, AC14) (`LotDetailsPage/components/LotSpec.tsx`) *waits on US-105 (D-081). Does not gate US-098* *(built with US-105 2026-11-25: spec rows `LotSpec.tsx:56-61,76`, video tile and `youtube-nocookie` dialog `MediaGallery.tsx:230-331`. Populated render data-gated in T-098.8/T-105.5)*
- [x] T-098.7 [qa] Verify AC10 to AC13 at 390 px and 1440 px against boards 02 and 09. Dialog keyboard check for `Perbesar` (also closes T-095.7 for `Dialog`). AC14 moves to T-098.8 *qa PASS 2026-11-25*
- [ ] T-098.8 [qa] **Follow-up after acceptance. It does not change US-098's status.** When the database holds a cancelled lot, a lot with more than one photo and a lot with a YouTube link, re-verify at 390 px: AC7 arrows (44 px, keyboard), AC8 cancelled (`Dibatalkan`, no price, no bids), AC12 thumbnails with the active mark and previous/next, AC14 koi spec rows and the video tile. Today those paths are code-verified only *(added at US-098 acceptance 2026-11-25)*

**Accepted 2026-11-25.** qa PASS on AC1 to AC13. Checks: `cd apps/storefront-koi && bun run test` gives 400 pass, 0 fail. QA browser run over 35 loads at 390 and 1440 px, zero hydration errors, no console errors besides the dev HMR socket.
- AC1: `PageTrail` with `separator="/"` and `text-sm` (14 px), `apps/storefront-koi/src/components/sections/LotDetailsPage/components/LotPage.tsx:369-378`, hidden on phone (`max-lg:hidden`). The phone header shows `Lot #NN` (`:351-367`). No `lot_` id rendered as text in the lot components (grep). QA PASS.
- AC2: price panel with `Sisa waktu` (`LotPage.tsx:519`), `Harga awal (OB)` / `Kelipatan (KB)` (`:564`, `:570`) and `Bid berikutnya minimal` (`:581`). QA measured no clipping at 390 px, the `mm:ss` / day-hour split, both end-time lines and the no-bid case.
- AC3: one column on phone. `lg:grid-cols-12` desktop with the bid column `lg:sticky lg:top-20` (`LotPage.tsx:385`, `:453`). Tabs `Spesifikasi`, `Riwayat bid · N`, `Tentang farm` (`:403-422`). The phone sticky bar shell is built (`LotPriceBar.tsx`). QA PASS.
- AC4: `LotSpec.tsx:11-60` shows Farm (link), Kategori, Pengiriman and `Catatan farm` only, with no empty `Varietas` row. QA PASS.
- AC5: masked bidders and relative time, `Tertinggi` label (`components/molecules/BidHistory/BidHistory.tsx:99`), own rows read `Anda` (`:89`), phone shows the latest 3 with `Lihat semua` (`LotPage.tsx:111-142`). QA PASS.
- AC6: `lib/helpers/lot-rules.ts:19-84` builds the rules from live values: join fee once per auction with the D-034 refund-on-cancel line, KB/next minimum, extend using the auction's `extendWindowMinutes` (`LotPage.tsx:244`), no withdrawal, and the D-068 company-account payment line. `Baca aturan lengkap` links to `/panduan` (`LotRules.tsx:38-45`). QA's grep of the rendered text found none of "ditahan", "rekber", "otomatis", "2 menit".
- AC7: `alt` = `{title}, foto n dari m` (`components/cells/MediaGallery/MediaGallery.tsx:72`), counter `1 / 4` (`:138-140`), arrows `size="icon-md"` = 48 px on phone and `md:size-11` = 44 px (`:114-133`). Alt and counter qa PASS. Stepping is not exercisable while every lot has one photo (T-098.8).
- AC8: closed sold/unsold keeps the final price and sold state, never the winner (`LotPage.tsx:508`), qa PASS. A cancelled lot hides the bid panel and shows the `Dibatalkan` chip (`:456-464`, `const/stamps.ts:45`). No cancelled lot exists in the data, so that path is code-verified only (T-098.8).
- AC9: skeleton of gallery and panel (`apps/storefront-koi/src/app/(main)/lelang/[id]/loading.tsx`). An unknown lot keeps the real 404 via `notFound()` (`components/sections/LotDetailsPage/LotDetailsPage.tsx:25`). QA saw both.
- AC10: breadcrumb `Lelang / Sesi {farm}, {start}–{end} / Lot #NN · {title}` at 14 px with `/` separators (`LotPage.tsx:369-378`). QA PASS.
- AC11: `components/cells/ShareButton/ShareButton.tsx:26-91` uses `navigator.share` when available, otherwise copies the URL and announces `Tautan disalin` in a `role="status"` span. Phone header action at `LotPage.tsx:364`. No heart. QA saw the copied announcement.
- AC12: thumbnails carry `aria-current` plus an icon mark (`MediaGallery.tsx:202`, `:234`). `Perbesar` opens a Dialog (`:150-183`) that Esc closes and focus returns from (qa PASS, also closes T-095.7 for `Dialog`). Arrows per AC7. The video tile is not built: it ships with US-105 (`T-098.6`), and a lot without a link shows none today.
- AC13: on desktop the bid panel is one bordered card (`LotPage.tsx:470`), status alerts render inside it, OB/KB boxes sit outside the dark price block on the accent tint (`:591-615`), and `Aturan lot ini` renders under the card (`:669`, `:696`). QA measured the 20 px radius and the tint.
- AC14: **with US-105.** The koi rows stay hidden behind AC4 until T-105.1 ships (D-081). T-098.6 builds them and T-098.8 verifies them then.

### US-099 Join and bid from the lot page with clear status - `done (accepted 2026-11-25: qa PASS on AC1, AC3–AC5, AC8, AC11–AC15 and AC16 where reachable, browser-verified at 390 px and 1440 px; fix round 1 closed the two AC16 defects and AC2's Rp0 clause, 399 tests, no hydration errors. AC2's ready join dialog, AC6 pending, AC7 accepted, AC9 rejected, AC10 extended, AC15's desktop pending-after-confirm and AC16's fee-row label and checkbox are spec/code-only: submitting a bid charges live saldo and no seeded customer reaches the ready state. Follow-up T-099.9. The per-auction charge quoted in this note is history: US-111 (accepted 2026-11-26) replaced `workflows/join-auction.ts` with `workflows/join-lot.ts` and per-lot copy, keeping D-080's carry-over for old joins)
As a **customer**, I want to join, bid and see my position on the lot page so
that I never switch screens and never wonder whether my bid went through.
*(Design: boards 04, 05, 13 states 1-5, 14, review finding "Status bid".)*
Depends on US-095, US-096, US-098. The lot page is the only bidding surface
(D-064, `mvp-Q57`): this story builds the guest join prompt, join dialog,
balance short of the join fee, quick amount chips, confirmation sheet, the
"Mengirim bid..." pending state, the highest/outbid/rejected/extended states, and
the sticky mobile action bar. US-106 removes the separate live room.
Not built: held balance, auto-pay from the wallet, escrow/rekber, a per-lot join
fee (D-070, built by US-111), a 2-minute trigger (`mvp-Q56`). At build time the
rules were the join fee once per auction (D-058, now D-070) and
`extend_window_minutes`. **Changed 2026-11-25:** D-068 replaces D-058 (AC5's "langsung ke farm" line becomes the company-account line, T-108.5) and D-070 makes the join per lot (AC1 to AC3's "sekali per lelang" wording changes with US-111 T-111.5). qa verifies against the rule live at the time of the run.
- AC1: Guest: price and rules stay visible. One primary `Masuk untuk ikut lelang` (sign-in, returning to this lot) and a secondary `Daftar gratis`. Text "Untuk bid, Anda perlu akun dan saldo untuk biaya ikut Rp X (sekali per lelang)."
- AC2: Signed in, not joined: `Ikut lelang · Rp X` with `Saldo tersedia Rp Y` beside it and the line "Dipotong dari saldo, sekali untuk semua lot di lelang ini. Tidak dikembalikan jika kalah." It opens a Dialog (desktop) / bottom Sheet (mobile) listing the rules of US-098 AC6, `Biaya ikut Rp X`, `Saldo setelah ikut Rp Y−X`, a required checkbox "Saya paham aturan lelang ini.", primary `Bayar Rp X & ikut` and `Batal`. Confirming calls the existing join (US-041). When the auction's join fee is Rp0, no fee or balance line is shown.
- AC3: Balance below the join fee: the dialog shows "Saldo belum cukup", `Biaya ikut`, `Saldo tersedia`, `Kurang Rp Z`, the auction's end time, primary `Top-up Rp Z` (opens the top-up page with Z prefilled, US-102 AC2) and `Kembali ke lot`. No time estimate for the top-up check (`mvp-Q61`).
- AC4: Joined: three amount chips (next minimum, +1 KB, +2 KB) and a typed input "Atau ketik nominal (minimal Rp X)" with thousand separators as you type. The button reads `Pasang Bid Rp X` with the chosen amount. The server stays the judge of the minimum (D-023, US-042).
- AC5: `Pasang Bid` opens a confirmation Dialog/Sheet: title, `Lot #NN`, farm, `Nominal bid Rp X`, "Bid tidak bisa dibatalkan setelah dipasang." and "Jika menang, Anda bayar Rp X langsung ke farm dalam 1x24 jam." (D-058). Buttons `Batal` and `Pasang Bid Rp X`. No held-balance, remaining-balance or "dana kembali" line.
- AC6: Pending: on confirm, chips, input and button disable at once. The button reads `Mengirim bid…` and the panel shows "Mengirim bid Rp X...". No "Anda tertinggi" before the server answers. A double click sends one request.
- AC7: Accepted (201): an `Alert` with icon "Anda tertinggi. Bid Rp X diterima." announced to screen readers (`role="status"`). While the viewer is highest the bid controls are replaced by an `Anda tertinggi` chip. No promise of an outbid notification.
- AC8: Outbid: when polling shows the viewer is no longer highest (`GET /store/my-bids`), the panel shows "Bid Anda tersalip. Bid lagi minimal Rp X." (signal, icon) and the controls return with the new minimum.
- AC9: A rejected bid shows the backend's Indonesian message verbatim (D-055), and the controls re-enable with the new minimum.
- AC10: When a poll returns a later end time on an open lot, the panel shows "Waktu diperpanjang. Ada bid baru di {extend_window_minutes} menit terakhir. Lelang sekarang berakhir HH.MM WIB." without flashing or animation.
- AC11: Mobile: the sticky bar's primary action is the state's action (`Masuk untuk ikut lelang`, `Ikut lelang · Rp X` or `Pasang Bid`). Bid controls open in a bottom Sheet. A focused amount input is never hidden under the on-screen keyboard.
- AC12: A farmer viewing their own auction sees no join or bid controls (plan "Fair play").
- [x] T-099.1 [storefront] Guest, not-joined, join Dialog/Sheet with checkbox, join shortfall dialog with prefilled top-up link (AC1 to AC3, AC12) *built. QA 2026-11-25 browser-verified AC1, AC3 and AC12 at 390 px and 1440 px. AC2's ready join dialog and the Rp0 case are source-only (T-099.9)*
- [x] T-099.2 [storefront] Amount chips, formatted typed input, confirmation Dialog/Sheet, pending state with single submit (AC4 to AC6) *built. QA browser-verified AC4 and AC5. AC6's pending state is spec/code-only because a submit charges live saldo (T-099.9)*
- [x] T-099.3 [storefront] Accepted, outbid, rejected and extended states from the place-bid response, polling and `GET /store/my-bids` (AC7 to AC10) *built. QA browser-verified AC8 (outbid live). AC7, AC9 and AC10 are spec/code-only (T-099.9)*
- [x] T-099.4 [storefront] Mobile sticky bar actions and bottom Sheet, keyboard-safe input (AC11) *built. QA browser-verified AC11 at 390 px (bar focus and scroll, keyboard-safe input)*
- AC13 *(new export 2026-11-25, boards 02, 04)*: phone, joined: the sticky bar reads `Pilih nominal bid · Saldo tersedia Rp Y`, shows the three amount chips plus an edit control (opens the typed input), and `Pasang Bid Rp X` opens the confirmation Sheet directly. The intermediate "Pasang bid" sheet is gone (one step fewer than `LotPriceBar.tsx:42-82` to `PlaceBid.tsx:408-434` today).
- AC14 *(new export, board 03)*: phone guest: one sticky footer with the AC1 copy, `Masuk untuk ikut lelang` and `Daftar gratis`. No inline duplicate of the sign-in button and no bottom nav on the lot page (an exception to US-103 AC2, the footer reserves its height so it covers nothing).
- AC15 *(new export, boards 12, 13)*: the confirmation shows `Jika menang, Anda bayar Rp X` as a labelled row (with the D-068 company-account wording). On desktop, confirming closes the Dialog and the panel shows the pending state disabled. `Saldo tersedia Rp Y` sits under the `Anda tertinggi` chip. The extend alert's title reads `Waktu ditambah {extend_window_minutes} menit.`
- AC16 *(new export, boards 03, 13)*: the join Dialog/Sheet checkbox reads "Saya paham aturan lelang ini dan biaya ikut tidak dikembalikan jika kalah." and the fee row is labelled `Biaya ikut (tidak dikembalikan jika kalah)`. The refund-on-cancel line of US-098 AC6 stays (D-034, so never an unqualified "tidak dikembalikan"). The not-joined panel shows a `Belum ikut` row and `Saldo tersedia Rp Y`.
- [x] T-099.5 [qa] Verify AC1 to AC12: guest, not joined, short balance, joined, double click, outbid by a second customer, late bid extend, rejected bid, own-auction farmer. Esc and focus return on each dialog *(qa 2026-11-25: PASS on AC1, AC3 to AC5, AC8, AC11 and AC12 at 390 px and 1440 px, AC2, AC6, AC7, AC9 and AC10 spec/code-only. Round 1 FAILed on AC16 and AC2's Rp0 clause, both passed in the focused re-check. 399 tests, no hydration errors. The keyboard pass covered the lot page's Dialog and Sheet)*
- [x] T-099.6 [storefront] Phone sticky bar with chips and direct confirm, single guest footer, no bottom nav on the lot page (AC13, AC14) (`LotDetailsPage/components/LotPriceBar.tsx`, `PlaceBid.tsx`, `JoinAuction.tsx`) *built. QA browser-verified AC13 and AC14 at 390 px (chips, direct confirm, single guest footer, no bottom nav, reserved footer height)*
- [x] T-099.7 [storefront] Confirmation row, desktop pending behaviour, balance under the highest chip, extend title, join-sheet checkbox and labels, not-joined rows (AC15, AC16) *built. QA browser-verified the payment row, Esc/focus, `Saldo tersedia` under the highest chip, the extend title, and AC16's `Belum ikut` row and refund-on-cancel line. The join fee-row label, the longer checkbox and the desktop pending-after-confirm state are source-only (T-099.9)*
- [x] T-099.8 [qa] Verify AC13 to AC16 at 390 px and 1440 px against boards 02-04, 12, 13. Keyboard pass on the phone bar *qa 2026-11-25: PASS on AC13 to AC15 and on AC16 where reachable. The data-gated states move to T-099.9*
- [ ] T-099.9 [qa] **Follow-up after acceptance. It does not change US-099's status.** When mutation is allowed and the database holds a not-joined customer with enough saldo, an Rp0 auction, and pending, accepted, rejected and extended bid responses: re-verify AC2's ready join dialog and Rp0 gate, AC6 pending, AC7 accepted, AC9 rejected, AC10 extended, AC15's desktop pending-after-confirm and AC16's fee-row label and checkbox. Today those paths are spec and unit-test verified only, because submitting a bid charges live saldo. *(added at US-099 acceptance 2026-11-25, same pattern as T-097.9, T-098.8, T-101.6 and T-102.10)*

**Rule in force vs code (recorded at US-099 acceptance 2026-11-25, closed at US-111 acceptance 2026-11-26):** at US-099 acceptance the backend still charged the join fee once per auction while D-070 set it per lot. US-111 replaced that workflow (`workflows/join-lot.ts`, route `api/store/lots/[id]/join/route.ts`) and the once-per-auction copy, and keeps D-080's auction-wide carry-over in the join, bid and refund paths. The older note is kept for the record.

### US-100 Finished, disconnected and error states on the lot page - `done (accepted 2026-11-25: AC1–AC4 PASS. AC1 qa browser-verified at 390 px and 1440 px on budi: `Menang` chip with icon, "Anda menang dengan bid Rp 1.550.000", "Lelang selesai Minggu, 22 Nov 2026, 04.59 WIB · 1 bid" (count matches the history), the `Berikutnya:` payment line, `Lacak pesanan` → `/akun/bid?tab=menang` landing with the Menang tab active, and no farmer bank/rekber/chat/quarantine copy. AC2 PASS: `Selesai`, "Harga akhir · 3 bid" Rp 2.450.000, `Bid Anda Rp 2.100.000`, end time, "Biaya ikut Rp 100.000 tidak dikembalikan.", `Lihat lot lain yang masih dibuka` → `/lelang`, no "dana kembali ke saldo". AC3 PASS in the browser and AC4 PASS with the backend stopped: banner, stale price label, ` +/- ` countdown, last-updated line, disabled `Menunggu koneksi...`, auto-recovery; in-page "Lot tidak dapat dimuat" + `Coba lagi` and recovery. Guest view unchanged (`Terjual`, no Bid Anda). 405 tests, no hydration/console errors; "karantina" only in the pre-existing global footer (US-103 AC5 scope). The earlier gap-analysis misses (AC3 poll errors, the won panel's next-step line) are now built and verified. The `paid`/`shipped`/`delivered` `Berikutnya:` sentences are unit-test-only (`won-lot.test.ts:132-145`) because no such rows exist: follow-up T-100.5)`
As a **customer**, I want a clear final result and to know when the data might be
stale so that I never bid on an old price. *(Design: board 06 states 3-5, board 13
states 6-8.)* Depends on US-098, US-099 (T-099.3).
- AC1: Won (closed lot, viewer is the saved winner): `Menang` chip (icon + text), "Anda menang dengan bid Rp X", "Lelang selesai {long end time} - N bid", a line `Berikutnya: {next step}` (while `won`: "Transfer Rp X ke rekening Koi Auction House sebelum {deadline WIB}", D-068. Later steps from the lot status) and `Lacak pesanan` linking to the lot's card in Bid Saya to Menang (US-101 AC8). No farmer bank details, no "dibayar dari saldo", no rekber, no quarantine timeline, no chat (D-068, D-052). The existing after-sale panel (US-051 to US-055) keeps working. *(Changed 2026-11-25, new export board 05 and D-068.)*
- AC2: Lost: `Selesai` chip, `Harga akhir · N bid` with the final price, `Bid Anda Rp X`, the end time, "Biaya ikut Rp X tidak dikembalikan." (plan "Cancellations": no refund when a customer loses), and a link `Lihat lot lain yang masih dibuka` to the Live tab of `/lelang`. No "dana kembali ke saldo" line.
- AC3: Disconnected: when the latest poll failed, a banner "Koneksi terputus. Menyambung ulang..." with `Coba lagi`. The price label reads `Bid tertinggi (mungkin usang)`. Time left is shown approximately (`±37 mnt`). "Terakhir diperbarui HH.MM WIB". The bid button is disabled and reads `Menunggu koneksi…`. It re-enables only after a successful poll (uses the backoff in `apps/storefront-koi/src/lib/helpers/poll.ts`).
- AC4: A failed lot load that isn't a 404 shows an Indonesian error with `Coba lagi`.
- [x] T-100.1 [storefront] Won and lost result panels (AC1, AC2) *built: `WonLotPanel.tsx:162-198` (result, end time and bid count, next step), `LostLotPanel.tsx:31-72`. QA browser-verified AC1 and AC2 at 390 px and 1440 px 2026-11-25*
- [x] T-100.2 [storefront] Disconnected banner, stale labels, disabled bid until a fresh poll. Load error state (AC3, AC4) *built: `use-lot-poll.ts:10-19,83-123` (`disconnected`, `lastUpdated`, `retry`, offline/online), `LotPage.tsx:304-308,517-537,637-642`, `PlaceBid.tsx:319,341,500`, `poll.ts:10-26`, `error.tsx:10-36`. QA browser-verified AC3 offline and AC4 with the backend stopped 2026-11-25*
- [x] T-100.3 [qa] Verify AC1 to AC4: won and lost lots for two customers, backend stopped mid-poll then restarted, render-check *qa 2026-11-25: AC1 and AC2 PASS on budi at 390 px and 1440 px, AC3 PASS offline, AC4 PASS with the backend stopped, guest view unchanged, render checks clean, 405 tests*
- [x] T-100.4 [storefront] *(new 2026-11-25)* Won panel `Berikutnya:` line and `Lacak pesanan`, after T-108.4 (payment step) and US-101 T-101.4 (target) (AC1) *built: `wonResultNextStep` (`won-lot.ts:43-63`) rendered at `WonLotPanel.tsx:184-188`, `Lacak pesanan` at :285-291. QA browser-verified the `won` line and the link at 390 px and 1440 px. The `paid`/`shipped`/`delivered` sentences are unit-test-only (`won-lot.test.ts:132-145`. T-100.5)*
- [ ] T-100.5 [qa] **Follow-up after acceptance. It does not change US-100's status.** When the database holds won lots in `paid`, `shipped` and `delivered`, open each lot page and verify AC1's status chip and `Berikutnya:` sentence at 390 px ("Pembayaran diterima...", "Paket sedang dikirim...", "Koi sudah diterima..."). Today those sentences are unit-test verified only, because no such rows exist. *(added at US-100 acceptance 2026-11-25, same pattern as T-099.9, T-101.6 and T-102.10)*

### US-101 Bid Saya: my active, won and lost lots - `done (accepted 2026-11-25: AC1–AC5 qa browser-verified at 390 px and 1440 px; the won-state parts of AC7–AC9 verified (card, badge, next action, timeline date, `/akun/menang` redirect, dead claim action gone). AC6's error branch, the AC7 shipped/delivered/claim-window actions, AC8 shipped/delivered dates and tracking, and AC9's claim status/confirm/rating/address prompt are code and unit-test verified only: follow-up T-101.6)`
As a **customer**, I want one page with every lot I bid on so that I can follow my
position across auctions. *(Design: boards 06 state 2, 07, 11, 15 state 2.)*
Depends on US-095, T-096.2, T-096.3. The bottom-nav entry is US-103.
- AC1: New account route for Bid Saya (slug in `ROUTES`, guarded by `requireCustomer`), tabs `Aktif · n`, `Menang · n`, `Kalah`. No `Dipantau` tab (`mvp-Q59`).
- AC2: `Aktif` lists open lots with position `highest` or `outbid`: title, `Lot #NN`, farm, position chip (icon + text), the viewer's highest bid, current price, time left and absolute end. The whole card links to the lot.
- AC3: `Menang` lists won lots and links each to its existing won-lot page. Its status line uses the existing lot statuses `Menang → Dibayar → Dikirim → Diterima` (`won`, `paid`, `shipped`, `delivered`), icon + text per step. No quarantine step, no "Lunas dari saldo", no rekber amount.
- AC4: `Kalah` lists lots with position `lost`: final price, the viewer's bid, end time.
- AC5: Empty `Aktif`: 32 px icon, "Belum ada bid aktif", "Lot yang Anda ikuti muncul di sini, lengkap dengan posisi bid dan sisa waktunya.", primary `Lihat N lelang live` (or `Lihat lelang` when none is live), secondary `Cara ikut lelang` to `/panduan`.
- AC6: Loading skeleton. A fetch error shows an Indonesian message with `Coba lagi`.
- [x] T-101.1 [storefront] Bid Saya route, tabs, active/won/lost lists, empty, loading and error states (AC1 to AC6) *built in `c8b31ff`. QA browser-verified AC1 to AC5, the empty state and the loading skeleton 2026-11-25. The error branch (`BidSayaError`, `BidSayaPage.tsx:564-576`) is code-verified only (T-101.6)*
- AC7 *(new export 2026-11-25, boards 06, 10)*: each `Menang` card shows title, `Lot #NN · menang {date}`, farm, the price, a `Perlu tindakan` badge (warning, icon + text) when the winner has an action, a next-action line, and the actions that apply: while `won`, the payment instructions of US-108 AC2. While `shipped`, `Konfirmasi koi diterima` (the existing delivered action, US-053, and the arrival photo/video of US-110, built and accepted 2026-11-26). Within the claim window, `Laporkan` opening the existing claim form (US-054). No `Chat farm` (D-052), no "Lunas dari saldo", no rekber, no karantina or BBKP step, no "Garansi hidup 24 jam".
- AC8 *(new export)*: a vertical timeline `Menang` to `Dibayar` to `Dikirim` to `Diterima`, icon + text per step, each done step with its date in WIB (D-072, from US-112), the shipped step with the courier tracking number when there is one. Replaces AC3's horizontal list (`BidSayaPage.tsx:207-276`).
- AC9 *(new export)*: `/akun/menang` no longer duplicates the `Menang` tab: it redirects to Bid Saya with the `Menang` tab selected (old links keep working), and everything the old page did moves onto the card: claim status and `Konfirmasi` of a resolved claim, rating, the add-address prompt. The farmer bank reveal is not moved (removed by US-108). Fixes the dead `Ajukan klaim` `<span>` (`WonLotsPage.tsx:192`): the claim action is a real button or link.
- [x] T-101.2 [qa] Verify AC1 to AC6 with a customer who is highest on one lot, outbid on one, won one and lost one. Anonymous redirect *qa 2026-11-25 at 390 px and 1440 px on budi and dewi: AC1 guard/route/tabs, AC2 active cards (whole-card link), AC3 Menang links and four step labels, AC4 Kalah, AC5 exact empty copy and actions, masked bidders, no hydration errors, 400 tests pass. AC6's loading skeleton seen, the error branch has no failing request to force and moves to T-101.6*
- [x] T-101.3 [storefront] Won card with badge, next action, actions and vertical timeline with dates (AC7, AC8), after T-108.4 and T-112.2 *built. QA 2026-11-25 verified the `won` card at 390 px and 1440 px (title, `Lot #03 · menang 22 Nov, 05.00 WIB`, farm, price, `Perlu tindakan`, next-action line, US-108 payment block, no bank/chat/rekber/karantina copy) and the vertical timeline with the Menang date. `paid`/`shipped`/`delivered`/claim-window actions and the shipped date/tracking are data-gated (T-101.6)*
- [x] T-101.4 [storefront] Redirect `/akun/menang` to the `Menang` tab. Move claim, claim confirm, rating and address prompt onto the card. Working claim action (AC9) (`sections/AccountPage/WonLotsPage.tsx`, `BidSayaPage.tsx`) *built. QA 2026-11-25 verified `/akun/menang` redirects to the `Menang` tab and no dead `Ajukan klaim` remains. Claim status/confirm, rating and the add-address prompt are data-gated (T-101.6)*
- [ ] T-101.5 [qa] Verify AC7 to AC9 with won lots in `won`, `paid`, `shipped`, `delivered` (inside and outside the claim window) and `claimed`. Old `/akun/menang` link lands on the tab *qa FAIL 2026-11-25 for verification incompleteness, not a defect: no `paid`/`shipped`/`delivered`/`claimed` row exists and mutation is forbidden. The `won` card, timeline, redirect and removed dead claim passed. Folded into T-101.6*
- [ ] T-101.6 [qa] **Follow-up after acceptance. It does not change US-101's status.** When the database holds won lots in `paid`, `shipped` (with a tracking number) and `delivered`, a lot inside and outside the claim window and a `claimed` lot, re-verify at 390 px: AC6 error branch (force a failing request), AC7 shipped/delivered/claim-window actions and the payment block, AC8 shipped/delivered dates and tracking, AC9 claim status and `Konfirmasi`, rating and the add-address prompt (the shipped/delivered step dates also wait on T-112.2, at US-112 acceptance on 2026-11-25 also re-check the farmer's sold-lot reached-step dates, AC2, and the winner timeline's paid/shipped/delivered dates, AC3, plus AC4's paid-before-US-108 lot). Today those paths are code and unit-test verified only. *(added at US-101 acceptance 2026-11-25, T-112 fold-in added at US-112 acceptance 2026-11-25)*

### US-102 Top-up page with bank details, upload and status - `done (accepted 2026-11-25: qa re-check PASS — all three reported defects fixed, no new bugs, render checks clean at 390 px and 1440 px, 399 tests pass. AC1, AC5, AC8, AC9 and AC11 browser-verified; AC2, AC3, AC4, AC6, AC7 and AC10 verified by code and unit tests. The configured-bank Salin buttons (AC3) and a rejected request row (AC7) have no data in the shared DB: follow-up T-102.10)`
As a **customer**, I want complete transfer details and a clear upload so that my
top-up is approved without back and forth. *(Design: boards 08, 12, review findings
"Top-up, ponsel & desktop" (severity 4) and "Top-up, form".)* Depends on US-095.
- AC1: Balance card `Saldo tersedia Rp X` with "Saldo dipakai untuk biaya ikut lelang dan biaya listing farm." (plan "Store credit wallet": credit pays platform fees only). No `Ditahan untuk bid` and no `Di rekber` card.
- AC2: Step 1 `Pilih nominal`: chips (the prefilled shortfall when the page opens with one from US-099 AC3, `5 jt`, `10 jt`, `Lainnya`) and the input `Nominal top-up (Rp) *` with thousand separators as you type, whole rupiah, at least Rp1 (plan: no minimum). When prefilled, the hint reads "Diisi dari kekurangan biaya ikut {lot title}. Bisa diubah."
- AC3: Step 2 `Transfer ke rekening ini`: bank, account number and holder from `GET /store/platform-bank-account` (D-009, D-010), plus the transfer amount. `Salin` buttons on the account number and the amount, confirming `Tersalin` to screen readers. "Transfer tepat sesuai nominal agar cepat dicocokkan admin." If any of the three bank values is empty (the defaults are empty strings, `packages/api/src/modules/platform-settings/defaults.ts:8-10`), the step shows "Rekening tujuan belum diatur. Hubungi admin." and submit stays disabled.
- AC4: Step 3 `Unggah bukti transfer`: a drop area with a `Pilih file` button (no browser "Choose File" text visible), preview thumbnail with file name and size (`1,2 MB`), replace and remove. Guidance "Foto atau tangkapan layar. JPG, PNG, atau WEBP, maksimal 5 MB." A wrong type or a file over 5 MB is refused with an Indonesian message before upload (the server check in `packages/api/src/api/store/topup-requests/validators.ts:34-35` stays).
- AC5: When submit is disabled, the first unmet reason shows under the button: "Isi nominal top-up dulu.", "Unggah bukti transfer dulu untuk mengirim." or "Rekening tujuan belum diatur."
- AC6: After submit: a confirmation and "Menunggu dicek admin, biasanya kurang dari 60 menit. Saldo bertambah setelah admin mencocokkan transfer Anda." (D-073, `mvp-Q61` answered 2026-11-25). No notification promise.
- AC7: History: amount, date and time in WIB, status chip (icon + text) `Menunggu`, `Masuk ke saldo` or `Ditolak`. A rejected row shows the admin's reason (US-012) and `Kirim ulang bukti`, which opens the form prefilled with that amount (a new request, the rejected one is unchanged).
- AC8: Mobile: one column, steps 1-2-3 in order. Desktop: account menu on the left, steps 1 and 3 in one column and step 2 in the other (board 12).
- [x] T-102.1 [storefront] Balance card, nominal chips and formatted input, prefill from the shortfall link (AC1, AC2, AC8) *built. QA 2026-11-25 at 390 px and 1440 px: balance card copy (`Topup.tsx:226-233`), chips and formatted input. The prefill hint names the lot (`Topup.tsx:359`), amount and `judul` survive both redirects, validated with a fallback when `judul` is absent*
- [x] T-102.2 [storefront] Bank details with copy buttons and the empty-setting state (AC3) *built: `CopyValue` (`cells/CopyValue/CopyValue.tsx:36`, used at `Topup.tsx:667`), empty state `Topup.tsx:401`, route `packages/api/src/api/store/platform-bank-account`. QA browser-verified the empty-setting state. The configured-bank `Salin` buttons are code-only because the shared DB has no bank set (T-102.10)*
- [x] T-102.3 [storefront] Upload area with preview, type/size guidance, disabled reasons, submitted status (AC4 to AC6) *built. QA verified in the browser that remove clears preview, file name and input value (`Topup.tsx:458-490`). Type/size refusal covered by unit tests and the server validator (`topup-requests/validators.ts:34-35`). The post-submit confirmation is code-verified (`Topup.tsx:236-250`)*
- [x] T-102.4 [storefront] Top-up history rows with status chips, rejection reason and resend (AC7) *built: status chips `Topup.tsx:680-707`, reason and `Kirim ulang bukti` `Topup.tsx:582-596` to `resend` `:179`. QA browser-verified the merged table. A rejected row is code and unit-test verified only, no rejected request is seeded (T-102.10)*
- AC9 *(new export 2026-11-25, boards 07, 11)*: Saldo and top-up are **one page** `Saldo & top-up`: balance card on top, then steps 1-2-3, then one history table. `/akun/saldo` and `/akun/topup` both reach it (one redirects to the other, `?amount=` kept).
- AC10 *(new export)*: one history table `Tanggal` / `Keterangan` / `Status` / `Jumlah` merging wallet transactions and top-up requests, newest first: a join fee reads `Biaya ikut lelang · {lot title}, Lot #NN` (per lot since US-111, the auction title before), a refund names its auction, a top-up reads `Top-up via {bank}`. Amounts signed (`+ Rp` / `− Rp`). A rejected top-up shows the admin's reason and `Kirim ulang bukti` (AC7). Status icon + text.
- AC11 *(bug, gap analysis)*: the shortfall link `Top-up Rp X` (`topupHref`, `const/routes.ts:44-45`) prefills the amount: the page reads `searchParams.amount` (today `app/(account)/akun/topup/page.tsx` reads none and the form starts at `amount: ''`, `Topup.tsx:51`).
- [ ] T-102.5 [qa] Verify AC1 to AC8: empty and filled bank settings, 6 MB and PDF uploads refused, copy buttons, rejected request resend, 390 px and 1440 px *qa 2026-11-25 re-check PASS for the empty bank setting, 390/1440 render and the fixed defects. The filled-bank copy buttons and a rejected request row could not run (no data in the shared DB). Not ticked: folded into T-102.10*
- [x] T-102.6 [storefront] Read `?amount` into the form (AC2, AC11). Small. Can go first *built. `saldo-topup/page.tsx:13-21` parses `amount` and `judul` into `initialAmount`/`initialTitle`. QA confirmed the amount and lot title through both redirects, unit-tested in `topup-request.test.ts`*
- [x] T-102.7 [backend] Check what `wallet_transaction.reference` holds for `join_fee` and `refund` rows (not verified). If the lot/auction title can't be resolved, return it from the wallet history route via `query.graph` (no migration) (AC10) *built. `packages/api/src/api/store/wallet/route.ts:24-60` resolves join_fee/listing_fee/refund auction titles through `query.graph` and returns a `description` (`:138-141`). No migration. `integration-tests/http/wallet.spec.ts` updated*
- [x] T-102.8 [storefront] Merge `Wallet.tsx` and `Topup.tsx` into one page with the redirect and the merged history table (AC9, AC10) *built. `/akun/saldo` and `/akun/topup` redirect to `/akun/saldo-topup` (`next.config.ts:15-16`, query kept), `Wallet.tsx`/`WalletPage.tsx` removed, one table `Tanggal`/`Keterangan`/`Status`/`Jumlah` (`Topup.tsx:555-564`) from `mergeWalletHistory` (`wallet-history.ts:50`). The approved top-up reads `Top-up via {bank}`/`{reference}`/`Top-up saldo` (`wallet-history.ts:42,63`)*
- [x] T-102.9 [qa] Verify AC9 to AC11 at 390 px and 1440 px against boards 07 and 11 *qa 2026-11-25 PASS: one page and merged table at 390 px and 1440 px, both redirects keep the query, no render errors*
- [ ] T-102.10 [qa] **Follow-up after acceptance. It does not change US-102's status.** When an admin sets the platform bank (`platform-settings`) and the DB holds a rejected top-up request: verify at 390 px and 1440 px the transfer step's account number, holder and amount with the `Salin` buttons (`Tersalin` announced) and the no-bank state gone, and a rejected history row with the admin's reason and `Kirim ulang bukti` prefilling that amount as a new request. Today those paths are code and unit-test verified only. *(added at US-102 acceptance 2026-11-25)*

### US-103 Navigation, account layout, footer, brand and copy - `done (accepted 2026-11-25: qa re-check PASS, narrow round 2 after two fix rounds. AC1 Header.tsx:56 h-14 (56 px, 57 with border) on mobile and lg:h-16 on desktop; BrandMark.tsx:8-11 44×44 target; balance chip Header.tsx:125-138 uses formatPriceCompact and links ROUTES.saldoTopup (routes.ts:18, /akun/saldo-topup, page exists). AC2 BottomNav.tsx:11-17 five items, :39 h-16 (64 px), :48 aria-current, :56-62 non-colour top bar, :42 guest goes through signInHref (routes.ts:34-35, sessionRequired=true and redirect=). AC3 header 64 px, nav plus Bid Saya (Header.tsx:85-91) and account menu (:94-96), no search or bell. AC4 AccountFrame.tsx:80 aside hidden on mobile, :117-132 menu below content only when showMenuOnMobile (AccountHome.tsx:38); (account)/layout.tsx renders no menu. AC6 const/site.ts:2 default and both .env.template read "Koi Auction House"; grep Indokoi|Mafia Koi over both apps' src → 0; the dev runtime still shows "Indokoi" from the uncommitted dev .env, which is the owner's action below. AC7 grep Ended|bids|left|Choose File|Lihat detail under src/components → code identifiers and comments only, no user copy; cards are whole-card links. AC8 qa browser sweep: focus rings on plain links, buttons and card ::after, inset nav rings, 44 px tap targets (qa measured 99×44, 113×45, 135×48), no overflow at 390/1440, no double rings, no layout shift; Esc is handled by the Base UI Dialog primitive (packages/ui/src/primitives/dialog.tsx:4) and CONTAINER is fluid at 200%. AC9 wordmark Header.tsx:65-71, nav const/header.ts:12-17, active underline and aria-current NavLinks.tsx:44-52, CONTAINER max-w-1280 px-8 = 1216 px at 1440. AC10 menu order and labels AccountFrame.tsx:30-39, farmer "Kebun saya" or else "Daftar jadi farm" then "Keluar" after a divider :56-61 (AccountNav.tsx:74-77), "Pembeli · {city}" :92-95, h1 in the content column :106-113. AC5 is deferred by the owner 2026-11-25 → T-103.9; the footer still links /rekber through ROUTES.escrow (footer.ts:23), so AC5 is not claimed. T-103.10 covers the review/rating dialog focus once a delivered order exists)`
As a **customer**, I want to reach auctions, my bids, my balance and my account
from anywhere so that the main content starts at the top of every screen. *(Design:
boards 02, 06, 09, 11, 12. Review findings "Halaman akun, ponsel", "Footer, ponsel",
"Kartu lot, daftar lelang" (copy).)* Depends on US-095, US-101 (Bid Saya route).
- AC1: Mobile header 56 px: brand mark linking home and, for a signed-in customer, a balance chip (`Rp 3,2 jt`, `formatPriceCompact`) linking to the top-up page. Every control at least 44 px.
- AC2: Mobile bottom nav with 5 items `Beranda`, `Lelang`, `Katalog`, `Bid Saya`, `Akun`. 24 px icon + text. The current item has `aria-current="page"` and a non-colour marker. At least 44 px. A guest tapping `Bid Saya` or `Akun` goes to sign-in and returns there.
- AC3: Desktop header 64 px: the existing nav links, the balance chip, a `Bid Saya` link and the account menu. No search box and no notification bell.
- AC4: Account pages on mobile start with their content. The account menu is a list on `/akun`, not stacked above every page. On desktop the menu sits in a left column with the customer's name.
- AC5 *(deferred: footer redesign out of scope for now, owner 2026-11-25, not verified in this story)*: Footer: on mobile the link groups collapse in an `Accordion` (keyboard operable). With every group collapsed the footer is shorter than one 390x844 viewport. Links point only to pages that exist. No footer or nav link points to `/rekber`, whose copy says the platform holds the buyer's money (`apps/storefront-koi/src/const/info.ts:72-75`), contradicting D-058 (`mvp-Q62`).
- AC6: One brand name everywhere (header, footer, `<title>`, metadata), read from `NEXT_PUBLIC_SITE_NAME`, whose value and code default are **Koi Auction House** (D-073, `mvp-Q60` answered 2026-11-25). No other hard-coded brand name in storefront or admin-koi components. Today: `app/layout.tsx:21-22`, `(auth)/masuk|daftar|atur-sandi/page.tsx` metadata and `AuthPage/components/RegisterForm.tsx:54,62` say "Indokoi". `const/footer.ts:54` and `HomePage/components/Home.tsx:202` say "Mafia Koi Jogja".
- AC7: No English on customer screens touched by this epic: `Ended`, `bids`, `left`, `Choose File`, `Lihat detail` on cards are gone (`Live` stays, as on the boards). A grep for those strings in user-facing JSX under `apps/storefront-koi/src/components` returns no hit outside demo constants.
- AC8: Accessibility sweep across every Epic 9 screen: image `alt` text, tap targets at least 44 px on mobile, visible focus, no colour-only status, Esc closes every dialog, no horizontal scroll at 390 px, text readable at 200% zoom.
- [x] T-103.1 [storefront] Mobile header with balance chip and bottom nav. Desktop header with Bid Saya link (AC1 to AC3) *built: Header.tsx:56,125-138, BottomNav.tsx:11-17,39,48,56-62. QA PASS AC1 to AC3 (T-103.4)*
- [x] T-103.2 [storefront] Account layout: content first on mobile, menu list on `/akun`, left menu on desktop (AC4) *built: AccountFrame.tsx:80,117-132, AccountHome.tsx:38. QA PASS AC4 (T-103.4)*
- [ ] T-103.3 [storefront] Footer accordion and link audit, brand from `NEXT_PUBLIC_SITE_NAME`, English copy sweep (AC5 to AC7) *partial: the brand sweep (T-103.7) and the English sweep (AC7) are built and qa-verified. The footer accordion and the `/rekber` unlink are AC5, deferred by the owner 2026-11-25 to T-103.9, so this task stays open*
- AC9 *(new export 2026-11-25, boards 08-11)*: desktop header: text wordmark `Koi Auction House.` linking home. Nav `Lelang` - `Katalog` - `Perlengkapan` - `Farm` (14-15 px, the current item underlined plus `aria-current`. `Farm` goes to `/mitra`). For a signed-in customer the balance pill, `Bid Saya` and an avatar with initials that opens the account menu. Page content is 1216 px wide at 1440 px. Replaces AC3's "existing nav links" (`organisms/Header/Header.tsx`, `const/header.ts`). No search box, no bell.
- AC10 *(new export, boards 10, 11)*: account pages: a small h1 inside the content column, inline with the page's tabs, instead of the breadcrumb and full-width hero h1 (`AccountFrame.tsx:71-94`). Menu, in order: `Ringkasan`, `Bid Saya`, `Pesanan katalog`, `Saldo & top-up`, `Alamat`, `Pesan`, `Ulasan`, `Pengaturan`, then a divider, `Daftar jadi farm` (a farmer sees their farm area link instead) and `Keluar`. Under the name: `Pembeli · {city of the default address}` (just `Pembeli` with no address). Replaces the labels and order in `AccountFrame.tsx:35-51`. `Lot dimenangkan`, `Saldo` and `Top-up` go (US-101 AC9, US-102 AC9).
- [x] T-103.4 [qa] Verify AC1 to AC4 and AC6 to AC8 at 390 px and 1440 px across `/`, `/lelang`, a lot page, Bid Saya, top-up and `/akun`. Keyboard-only pass. Render-check every route *(AC5 deferred)* *qa 2026-11-25 re-check PASS: AC1 to AC4 and AC6 to AC8 verified, render checks clean at 390/1440, no defects. AC5 deferred*
- [x] T-103.5 [storefront] Desktop header: wordmark, nav labels and `Farm`, underline active, avatar menu, 1216 px container (AC9) *built: Header.tsx:65-71, const/header.ts:12-17, NavLinks.tsx:44-52, CONTAINER. QA PASS AC9 (T-103.8)*
- [x] T-103.6 [storefront] Account layout and menu (AC10), after US-101 T-101.4 and US-102 T-102.8 so no menu item points to a removed page *built: AccountFrame.tsx:30-39,56-61,92-95,106-113, AccountNav.tsx:74-77. QA PASS AC10 (T-103.8)*
- [x] T-103.7 [storefront] [admin] Brand sweep: default `NEXT_PUBLIC_SITE_NAME` to `Koi Auction House` (and `.env.template`), replace every hard-coded "Indokoi" / "Mafia Koi Jogja" in storefront-koi and admin-koi (AC6). Small. Can go first *built: const/site.ts:2 in both apps and both `.env.template`. Grep Indokoi|Mafia Koi to 0. The dev on-screen value waits on the owner's uncommitted `.env`*
- [x] T-103.8 [qa] Verify AC6, AC9, AC10 at 1440 px and 390 px against boards 08-11. Grep for "Indokoi" and "Mafia Koi" returns no hit *qa 2026-11-25 PASS: AC6 source and templates clean, AC9 and AC10 match boards 08-11 at 390/1440. The dev runtime brand value is the owner's `.env`*
- [ ] T-103.9 [storefront] **Follow-up (AC5), deferred by the owner 2026-11-25. Build when the owner asks for the footer redesign.** Mobile footer: collapsible link groups in an `Accordion` (keyboard operable), shorter than one 390x844 viewport when all are collapsed. Audit every footer and nav link, and remove the `/rekber` link (`ROUTES.escrow`, `footer.ts:23`) whose copy contradicts D-058 (`mvp-Q62`)
- [ ] T-103.10 [qa] **Follow-up after acceptance. It does not change US-103's status.** Once a delivered order exists, open the review and rating dialogs: focus moves in, Tab stays inside, Esc closes, focus returns to the trigger, and the fields are reachable at 390 px (AC8's dialog clause, data-gated)

### US-104 Watch a lot (heart, "Dipantau") - `parked (not in the MVP, D-066, 2026-11-25)`
As a **customer**, I want to watch a lot so that I can find it again. *(Design:
review finding "Kartu lot" (heart with a label), boards 06, 09, 11 `Dipantau` tab,
"Ingatkan saya".)* Not in the plan. Needs a new table. Write the ACs when `mvp-Q59`
is answered.
- [ ] T-104.1 [backend] Watch-list storage and store routes (shape per `mvp-Q59`)
- [ ] T-104.2 [storefront] Labelled heart on cards and lot page, `Dipantau` tab in Bid Saya
- [ ] T-104.3 [qa] Verify the ACs written after `mvp-Q59`

### US-105 Koi details: variety, size, age, sex, certificate, pond origin, notes, video - `done (accepted 2026-11-25; AC1–AC4 and AC6 integration/unit/browser verified, AC5 code- and unit-tested, populated paths data-gated in T-105.5)`
*(Unparked 2026-11-25 by D-071, which supersedes D-067, field formats settled by
D-081.)*
As a **customer**, I want each koi's variety, size, age, sex, certificate, pond
origin, the breeder's notes and a video so that I can compare lots. As a
**farmer**, I want to enter them when I add a lot. *(Design: boards 01, 02, 08,
09 card subtitle, spec rows, filters, gallery. D-071, D-081.)*
- AC1: A lot stores variety, size in whole cm, age, sex, certificate, pond origin, breeder notes and a YouTube video URL, in the formats D-081 sets: variety and size required. Variety a fixed list (the `/katalog` koi variety categories plus `Lainnya`). Size whole cm 1-150. Age `Tosai (1 tahun)`, `Nisai (2 tahun)`, `Sansai (3 tahun)`, `Yonsai (4 tahun)` or `Gosai+ (5 tahun atau lebih)`. Sex `Jantan`, `Betina` or `Belum diketahui`. Certificate yes/no plus an optional issuer (`Tidak ada (koi lokal)` when no). Pond origin free text (city, province). Breeder notes free text up to 1000 characters. Video one YouTube link. The backend reads `node_modules/@mercurjs/docs` on product attributes before choosing lot columns or Mercur attributes, and says which in its report.
- AC2: The video URL accepts only YouTube watch, `youtu.be` and Shorts links (the YouTube half of D-061's allow-list). Anything else is refused with an Indonesian message (D-055).
- AC3: The farmer's lot form in the Farm area (`akun/kebun/lelang/baru`, `akun/kebun/lelang/[id]`) has the fields, while the auction is `draft` (lots are editable only then, D-032), with Indonesian labels and validation messages.
- AC4: `GET /store/lots` and `GET /store/lots/:id` return the fields. `GET /store/lots` filters by variety (several), size min/max, certificate and has-video. `/vendor/*` lot reads and writes carry them.
- AC5: Storefront: card subtitle (US-097 AC14), session varieties (US-097 AC17), sidebar and chip filters with counts per variety (US-097 AC13, AC16), spec rows (US-098 AC14) and the gallery video tile (US-098 AC12).
- AC6: Lots created before this story show no empty rows and stay filterable as "no value".
- [x] T-105.1 [backend] Fields per D-081, migration (ask the owner before running it, shared database), validation, store and vendor responses, store filters + spec (AC1, AC2, AC4, AC6) *migration: owner's go-ahead first* *(done 2026-11-25: 9 nullable columns `lot.ts:74-82`, migration `Migration20261125175906.ts:6`, validators `utils/koi-lot-fields.ts`, store fields/filters `store/lots/route.ts:188-197,436-462`. 34 integration tests across `farmer-auctions.spec.ts`/`store-lots.spec.ts`, 3 unit in `koi-lot-fields.unit.spec.ts`)*
- [x] T-105.2 [storefront] Farm area lot form fields (AC3) *(done 2026-11-25: both forms, `CreateAuction.tsx:308-402` and `EditAuction.tsx:366-460`. QA browser 390/1440)*
- [x] T-105.3 [storefront] `/lelang` koi filters in the sidebar, phone chips and Filter sheet. Card subtitle. Session varieties (AC5, with US-097 T-097.6, T-097.7) *(done 2026-11-25: `AuctionFilters.tsx`, subtitle `AuctionProductCard.tsx:54-55,111+`, session varieties `auction-list.ts:125-152`/`UpcomingAuctionCard.tsx:42`. Populated render data-gated in T-105.5)*
- [x] T-105.4 [qa] Verify AC1 to AC6: farmer creates a lot with every field and with only the required ones, an invalid video URL, filters combined, an old lot with no fields *(qa PASS 2026-11-25: 34 integration + 3 unit tests, both lot forms, filters combined, legacy lots null and listed, render checks 390/1440, populated koi values data-gated - see T-105.5)*
- [ ] T-105.5 [qa] **Follow-up after acceptance. It does not change US-105's status.** Populate demo koi data (needs the owner's approval: shared database) by updating `packages/api/src/scripts/seed-lots.ts` and re-running the seed: set every koi field on 3 of the 4 live lots (`Kohaku Sansai · 48 cm`, `Sanke Yonsai · 55 cm`, `Showa Nisai · 40 cm`), leave `Hi Utsuri Gosai · 62 cm` with all fields null, include one lot with a valid YouTube link and one with no certificate, and add one scheduled auction whose two lots carry two different varieties. Then verify in the browser at 390 and 1440 px: sidebar variety counts, the combined filters, the `{umur} · {jenis kelamin} · {farm}` card subtitle, both new and legacy lot pages (koi spec rows vs no empty rows), the `Video` tile and `youtube-nocookie` dialog, and the `Akan datang` session varieties. Today these are code- and unit-test verified only. *(added at US-105 acceptance 2026-11-25, same pattern as T-099.9 and T-106.4)*

**Accepted 2026-11-25 (qa T-105.4 PASS with a data-gated caveat).** AC1: the nine
nullable koi columns are `packages/api/src/modules/auction/models/lot.ts:74-82`,
added by `Migration20261125175906.ts:6`. D-081's lists and formats are enforced by
`packages/api/src/utils/koi-lot-fields.ts` (variety, size 1-150, age, sex, the
`Tidak ada (koi lokal)` certificate label, 1000-char notes), and the store
response returns every field and defaults the no-certificate issuer
(`src/api/store/lots/route.ts:188-197`). AC2: `isYouTubeVideoUrl` and its
Indonesian refusal message are unit-tested 3/3 and browser-checked in the farmer
form. AC3: both lot forms carry the fields, the certificate toggle and the video
error (`CreateAuction.tsx:308-402`, `EditAuction.tsx:366-460`). QA rendered them
at 390 and 1440 px. AC4: `GET /store/lots` maps variety (several), size min/max,
certificate and has-video (`route.ts:436-462`). The detail and vendor reads carry
the fields. 34 integration tests pass across `farmer-auctions.spec.ts` and
`store-lots.spec.ts`. AC5: the sidebar/chip/sheet filters and counts
(`AuctionFilters.tsx`), card subtitle (`AuctionProductCard.tsx:54-55,111+`),
session varieties (`auction-list.ts:125-152`, `UpcomingAuctionCard.tsx:42`), spec
rows (`LotSpec.tsx:56-61,76`) and the gallery video tile/dialog
(`MediaGallery.tsx:230-331`) are built. The hidden/zero-count cases are
browser-verified and the populated cases are unit-tested. AC6: legacy lots return
null and stay listed, and the legacy lot page shows only Farm/Kategori/Pengiriman
with no empty rows (qa browser). Storefront `bun run check` 432/432, tsc and lint
clean. **Data-gated, not browser-verified:** populated variety counts and
filters, the `{umur} · {jenis kelamin} · {farm}` subtitle, the koi spec rows, the
YouTube dialog and the `Akan datang` session varieties - no seeded lot has a koi
field and there is no scheduled auction. T-105.5 names the exact data that closes
this. Populating it changes the shared database and needs the owner's approval.
The AC1 process clause (the backend names the Mercur doc page it read before
choosing lot columns) is not in qa's evidence. The code chose per-lot columns in
the auction module, and the functional half of AC1 is verified above.

**Order (US-105):** T-105.1 (backend, migration, owner's go-ahead, then
`bun run codegen`) to T-105.2 and T-105.3 (storefront, parallel after the API
contract lands. T-098.6 rides on T-105.1) to T-105.4 (qa).

### US-106 Remove the live room and redirect its links - `done (accepted 2026-11-25: AC1–AC2 PASS from qa; AC3 code/unit-verified and browser render data-gated. AC1: permanent redirect at `apps/storefront-koi/next.config.ts:17`; no live route directory under `src/app`; qa saw 308 with the query preserved, with a trailing slash, and 404 for an unknown id. AC2: the room page `src/app/(main)/lelang/[id]/live/page.tsx` was deleted in `c8b31ff`; no `/lelang/<lot>/live` link or nav entry remains (`Lelang live` on `/lelang` is a status filter, not a room). AC3: outbound link at `apps/storefront-koi/src/components/sections/LotDetailsPage/components/LotPage.tsx:661-681`, gated by `auction.live_stream_url && isLiveStreamUrl` (`src/lib/helpers/live-stream-url.ts`), `target="_blank"`, no iframe; `live-stream-url.test.ts` + `lot.test.ts` 17/17 and `bun run check` 401/401 pass, lint clean. Not browser-verified with a real link because no auction row has a valid URL: the seeds store markers in `live_stream_url` (Unplanned). Follow-up T-106.4. Render-check clean at 390/1440)`
As a **customer**, I want one lot page that is always live so that I never switch
screens to bid. *(Design: review finding "Detail lot + Ruang bidding", boards 03, 10,
13.)* Depends on US-099, which builds the full bid surface on the lot page. D-064
(`mvp-Q57` answered, option b) removes the separate live room. This story only
removes it and redirects its old links.
- AC1: `/lelang/<lot>/live` redirects to `/lelang/<lot>`. No live-room page is served.
- AC2: No live-room entry point remains: the lot page and `/lelang` carry no link or button to `/lelang/<lot>/live`, and the room's page and components are removed.
- AC3: The farmer's live link (D-061, `auction.live_stream_url`) renders on the lot page as an outbound link, as it did in the room. No iframe or embedded player.
- [x] T-106.1 [storefront] Redirect `/lelang/[id]/live` to `/lelang/[id]`, remove the room's page and components, remove the lot page's live-room entry link, move the farmer's live link (D-061) onto the lot page (AC1 to AC3) (ordered after US-099) *built in `c8b31ff`: redirect `next.config.ts:17`, room page deleted, no room link on the lot page or `/lelang`, live link at `LotPage.tsx:661-681`. QA PASS AC1 to AC2, AC3 code/unit-only (T-106.4)*
- [x] T-106.2 [qa] Verify AC1 to AC3: an old `/live` URL lands on the lot page, no live-room link remains on the lot page or `/lelang`, the live link renders. Render-check *qa 2026-11-25: AC1 PASS (308, query preserved, trailing slash, unknown id 404, no live route dir), AC2 PASS (room page and components gone, no references, no nav entry), AC3 not browser-verified because no seeded auction has a valid URL. Link code and 17/17 unit tests pass. 401 tests, render checks clean at 390/1440. No defects*
- [x] T-106.3 [storefront] *(new 2026-11-25, gap analysis)* Delete the dead `organisms/BidTerminal` (imported nowhere, only re-exported at `organisms/index.ts:2`. Its copy still says "dana ditahan rekber", `BidTerminal.tsx:172`). Storefront `bun run check` passes *deleted. Grep for `BidTerminal` under `apps/storefront-koi/src` to 0 matches. `bun run check` 401/401, lint clean (2026-11-25)*
- [ ] T-106.4 [qa] **Follow-up after acceptance. It does not change US-106's status.** Once an auction row holds a valid YouTube/Instagram `live_stream_url` (after the Unplanned seed fix and the owner-approved one-row update), load `/lelang/<lot>` at 390 px and 1440 px and confirm `Tonton siaran farm` renders as an outbound link that opens in a new tab, with no iframe or embedded player. Covers AC3's data gap. *(added at US-106 acceptance 2026-11-25, same pattern as T-099.9)*

### US-107 Header, footer and bottom nav in the layouts. Loading skeletons on every route - `done (accepted 2026-11-25; qa T-107.8 PASS on a freshly restarted storefront. Evidence: AC1/AC2 the shell renders only in `(main)`, `(account)` and `(auth)` layouts plus `app/not-found.tsx` (`AppShell.tsx:29-56`), no page or section renders `PageShell`/`Header`/`Footer`/`BottomNav`, and `getShell()` appears only at those four sites; AC3/AC12 19 routes × 390/1440 with exactly one header, footer, bottom nav and `main#konten` (38/38), skip link to `#konten`, 8/8 clean reloads on `/` and `/tidak-ada`; AC4/AC5/AC6 active state from `usePathname()`, lot page header and bid-bar markers at 390, trail breadcrumbs kept and account pages without one per US-103 AC10; AC7 sign-in and sign-out update the chip and menu with no document reload, no header cart count per `mvp-Q74`; AC8 chip equals `/akun/saldo-topup` at both widths, old routes 307; AC9/AC10 skeletons on client navigation and every `<Suspense>` has a fallback, `/lelang`'s page fallback accepted; AC11 CLS 0.0000/0.0316/0.0000/0.0318 and hard loads ≤0.0317, chrome does not move; AC13 `bun run check` 405 tests, tsc and lint clean. T-107.1 baseline was not taken before the build; qa compared against the boards and the pre-`8dbe711` commit. Data-gated browser checks and the open-question links: "Accepted" below)`
As a **customer or farmer**, I want the header and tab bar to stay put while a
page loads, and to see the shape of what is coming, so that the site feels fast
and never goes blank. *(Owner request 2026-11-24. Engineering and UI only: no
money, auction or data-model change, so it fits scope B. Not in `plan.md`. See
the coverage matrix.)* Depends on US-099, US-103 and US-106 being accepted: they
changed the same `PageShell`, `Header`, `BottomNav` and lot page, and building on
code still in review means rework.

Today (orchestrator's code read 2026-11-24, `apps/storefront-koi`): 15 page
components wrap themselves in `PageShell`
(`src/components/organisms/PageShell/PageShell.tsx`, which renders the skip link,
`Header`, the optional `bar`, `<main id="konten">` with the breadcrumb `trail`,
`Footer` and `BottomNav`), each calls `getShell()` (`src/lib/shell.ts`) and
passes `activeHref`. Real skeletons exist only on `/lelang`, `/lelang/[id]`
(`loading.tsx`, rendered with no header today) and `/akun/bid`. 15 pages use
`<Suspense>` with no fallback, so their content area is blank while loading.

**Mechanism for per-page variants (product-owner's call, 2026-11-24):** the page
renders a marker element and the layout's shell styles itself with CSS `:has()`
on that marker (Tailwind `has-[…]`). No client context, no parallel `@header`
route, no prop from a page to its layout. Why: it is server-rendered, so the first
paint already shows the right header (no flash, no hydration mismatch, no layout
shift), and it avoids the parallel-route catch-all needed to reset the slot on
client navigation. Rejected: a client context (the header renders before the page
sets it, so it flashes on first paint) and `@header` (extra `default.tsx` and
catch-all files for every route).

- AC1: `app/(main)/layout.tsx` and `app/(account)/layout.tsx` render the skip link, header, `<main id="konten">`, footer and bottom nav once, with the mobile tab-bar bottom padding and `env(safe-area-inset-bottom)` as today. Root `app/layout.tsx` renders none of them. No page or section component renders `PageShell`, `Header`, `Footer` or `BottomNav`: a grep under `src/components/sections` and `src/app/**/page.tsx` returns no hit.
- AC2: Shell data is read in the layout: `getShell()` is called from the layouts (and from `app/not-found.tsx`, AC3), never from a page for the header. A page may still read the session or wallet for its own content.
- AC3: Auth pages and not-found keep today's chrome (header, breadcrumb `Beranda › {title}`, footer, bottom nav. `mvp-Q64` may change auth): `app/(auth)/layout.tsx` renders the shell for `/masuk`, `/daftar`, `/lupa-sandi` and `/atur-sandi`, and `app/not-found.tsx` renders it itself. An unmatched URL (`/tidak-ada`) and a missing record (`/lelang/<unknown id>`, `/produk/<unknown handle>`, `/mitra/<unknown handle>`) show the 404 card with exactly one header, one footer and one bottom nav.
- AC4: The current nav item in the header and the bottom nav (`aria-current="page"` plus the non-colour marker, US-103 AC2) is derived from the pathname (`usePathname()`). No page passes `activeHref`. Every route marks the same item as before the change (checked against the T-107.1 baseline).
- AC5: Lot page variants keep working through the `:has()` mechanism above: below 1024 px the lot page shows the back button `Kembali ke Lelang` and the `Lot #NN` title in place of the brand row and shows no breadcrumb (board 03). At 1440 px it shows the normal header and its breadcrumb. While the mobile bid bar shows, the page reserves its extra bottom space so neither the bar nor the tab bar covers the footer. A closed or cancelled lot reserves only the tab bar. The first server-rendered HTML already has the right header (no switch after hydration).
- AC6: Every page that passed a `trail` renders the same breadcrumb itself at the top of its content: same text, links, position and spacing (compared with the pre-`8dbe711` commit at 1440 px. The T-107.1 baseline was not taken). **Account pages under `(account)` are excluded and show no breadcrumb**: US-103 AC10 (accepted 2026-11-25, boards 10-11) deliberately replaced the account breadcrumb and full-width hero with a small inline h1 in the content column (`AccountFrame.tsx:106-113`), and that accepted design stands. The `bar`, `back`, `mobileTitle`, `trail`, `account`, `cart` and `activeHref` page-to-shell props are gone (`bar` has no caller today).
- AC7: The header balance chip updates without a full page reload (no `window.location` reload) after each of these mutations: sign in (`login`, `src/lib/data/customer.ts:103`) and register (`signup`, `:51`): the account menu and balance chip appear and the cart carries over (`transferCart`, `:140`). Sign out (`signout`, `:130`, via `/keluar`): the chip and account menu go and `/keranjang` shows the guest cart. Join an auction (`joinAuction`, `src/lib/data/lots.ts:123`): the chip drops by the join fee, no change for a Rp0 fee. Add to cart (`addToCart`, `src/lib/data/cart.ts:108`), change a quantity and remove a line: the cart itself changes and `/keranjang` shows the new lines. **No cart count appears in the header**: US-103 AC9 (accepted 2026-11-25) deliberately removed the cart icon from the desktop header, the cart is reachable from the account menu (`const/header.ts:31-36`) and `/keranjang`, and the owner's placement decision is `mvp-Q74` (open, non-blocking, if it restores a header count, this clause reopens). A top-up request (`createTopupRequest`, `src/lib/data/topups.ts:58`) does not change the balance (credit is added when the admin approves, US-012), so the chip stays the same at submit. The update is made by revalidating the layout or refreshing the router after the mutation succeeds. A failed mutation changes nothing.
- AC8: The chip never disagrees with the page: after a client navigation to `/akun/saldo-topup` (the merged `Saldo & top-up` page. `/akun/saldo` and `/akun/topup` 307-redirect there, US-102 AC9) or to a lot page, the header chip shows the same amount as the page, refreshed through `useBalanceSync` (`BalanceSync.tsx:26`) when the page's own read disagrees with the chip. The lot-page clause is the `Saldo tersedia` line in the join dialog (`JoinAuction.tsx:220`, `:331`), and it is data-gated: no seeded customer can open the ready join dialog without joining (US-099, T-099.9), so it is verified by code and unit tests only. When the chip refreshes on other pages after a balance change the customer didn't make (admin approves a top-up, an admin adjustment, a cancel refund) is `mvp-Q63`.
- AC9: Every route under `(main)`, `(account)` and `(auth)` shows a content-area skeleton while it loads after a client navigation, from its own `loading.tsx`, the nearest parent segment's, or, where neither exists, the page's own `<Suspense>` fallback that renders the same content-frame skeleton. `/lelang` is the one such route: its fallback is `AuctionsLayout` plus `AuctionsSkeleton` (`(main)/lelang/page.tsx:25-34`, `AuctionsSkeleton.tsx:9-24`), which keeps the header and tabs in place, and it satisfies this AC. The header and bottom nav stay visible and don't move. The loading region has `aria-busy="true"` and an Indonesian screen-reader status (`Memuat…`. `/lelang` reads `Memuat lot`).
- AC10: Every `<Suspense>` in `apps/storefront-koi/src` has a skeleton `fallback`: a grep for `<Suspense` without `fallback=` returns no hit (today: home, katalog, toko, mitra, kategori, keranjang, akun/menang, the farm area under `akun/kebun`, masuk, daftar).
- AC11: Skeleton shapes match the content: card grids show card skeletons in the loaded page's column count at 390 and 1440 px (lots reuse `LotCardSkeleton`), lists show row skeletons, forms show label and field blocks, detail pages show their main blocks (lot page: gallery and bid panel, as `lelang/[id]/loading.tsx` does). Skeletons use `Skeleton` from `@koi/ui`, whose pulse stops under `prefers-reduced-motion`. No new skeleton primitive. When content replaces a skeleton the header, bottom nav and footer don't move, and the page's cumulative layout shift is at most 0.1 (`mvp-Q65`).
- AC12: Nothing else changes: every route looks and behaves as in the pre-`8dbe711` commit at 390 and 1440 px, loading states aside, except where US-103 AC9/AC10 (accepted 2026-11-25) changed the header and account pages, which stand. Each route has exactly one `header`, one `footer`, one bottom nav and one `main#konten`. The skip link reaches `#konten`. The browser console shows no hydration warning or error.
- AC13: Storefront `bun run check` passes. No new dependency.

**Rulings 2026-11-25 (docs-only reconciliation, product-owner, from qa T-107.8).** Three findings were US-107's AC text conflicting with work US-103 accepted later (2026-11-25), not code defects. No code change follows from any of them. The AC text above is amended instead.
1. **AC6 vs US-103 AC10 (account breadcrumbs): US-103 AC10 wins.** US-103 AC10 (accepted 2026-11-25, the owner's boards 10-11) deliberately replaced the account breadcrumb and full-width hero h1 with a small inline h1 in the content column (`AccountFrame.tsx:106-113`), and qa verified that state. AC6 was written 2026-11-24 against the pre-redesign baseline and its baseline (T-107.1) was never taken. The later accepted design stands, so AC6 now covers only pages that still show a breadcrumb and excludes account pages.
2. **AC7 vs US-103 AC9 (header cart count): US-103 AC9 wins.** US-103 AC9 (accepted 2026-11-25) deliberately removed the cart and chat icons from the desktop header. The header has no cart control today (`Header.tsx`, `const/header.ts`), and the owner has not decided where the cart should live. AC7 no longer requires a header cart count. The cart stays reachable from the account menu (`const/header.ts:31-36`) and `/keranjang`. The placement is the owner's call and is recorded as `mvp-Q74`.
3. **AC9 vs the `/lelang` real-404 fix: a page-level Suspense fallback satisfies AC9.** `/lelang` has no own or parent `loading.tsx` (removed with the real-404 fix), so it cannot meet "own or nearest parent `loading.tsx`". Its page-level `<Suspense>` fallback renders the same content-frame skeleton (`AuctionsLayout` + `AuctionsSkeleton`), keeps the header and tabs in place, carries `role="status"`, `aria-busy="true"` and the Indonesian status `Memuat lot`, and was verified at 390 and 1440 px. AC9 now accepts such a fallback.
4. **`/tidak-ada` hydration warning: stale dev chunks, not a defect.** The warning qa saw came from stale `.next` dev chunks and disappeared after restarting the storefront dev server (verified). No code fix. A stale `.next` can hide or fake a hydration result, so qa restarts the storefront before any hydration check. The T-107.8 re-run must confirm AC12's "no hydration warning" on a fresh server. **Confirmed 2026-11-25: 8/8 clean reloads on `/` and `/tidak-ada`, no hydration message.**
5. **AC8 vs US-102 AC9 (merged balance page): the merged route wins.** AC8 was written 2026-11-24, before US-102 (accepted 2026-11-25) merged saldo and top-up into one `/akun/saldo-topup` page. The old paths 307-redirect there (`apps/storefront-koi/next.config.ts:15-16`, `const/routes.ts:18`), and qa's AC8 check on the merged route read `Rp 500.000` in both the chip and the page. AC8 now names the merged route, and its lot-page join-dialog clause stays data-gated (no seeded customer reaches the ready join dialog without joining, US-099/T-099.9). **AC8's wording was reconciled with US-102 on 2026-11-25. No code change.**

**Accepted 2026-11-25 (qa T-107.8 PASS on a freshly restarted storefront).** The three code fixes that gated acceptance are verified: sign-out updates the chip and menu with no document reload (`hooks/use-sign-out.ts:15-27`. AC7). `/akun/bid` and the 2-bid lot page measure CLS 0.0316/0.0318, under the 0.1 bar, with the header, bottom nav and footer still at the skeleton to content swap (AC11). And every one of the 38 route/width combinations shows exactly one header (AC3/AC12), so `/panduan`'s double header is gone. **Trade-off recorded (AC11):** on short lists the footer sits below the fold when the skeleton swaps to content. The chrome itself never moves, so this is accepted rather than fixed. **Data-gated (recorded, not browser-verified):** (a) the lot page's `Saldo tersedia` line in the ready join dialog (AC8) cannot be opened by a seeded customer without joining (US-099, T-099.9), so it is code- and unit-test-only. (b) register, join, add-to-cart, quantity change, remove-line and top-up submit (AC7) were not exercised in the browser because they write to the shared database. Their refresh mechanism is the same `revalidatePath('/', 'layout')` / `router.refresh()` path proven by sign-in and sign-out (`lib/data/customer.ts:51,103,130`. `lib/data/cart.ts:168,195,220`. `lib/data/lots.ts:130`). Re-run both on a disposable environment or with the owner's go-ahead. **Open questions linked to US-107, all open and non-blocking:** `mvp-Q63` (balance changes the customer didn't make, the build takes option (a)), `mvp-Q64` (auth-page chrome, the build takes option (a)), `mvp-Q65` (the 0.1 CLS bar, the build tests option (a)), `mvp-Q74` (cart placement, the build keeps the cart in the account menu with no header count). None blocks the story. Picking another option reopens the named AC.

- [x] T-107.1 [qa] Baseline before any build: screenshot every route (the 33 pages under `app/`, plus `/tidak-ada` and a missing lot) at 390 and 1440 px, record each route's current nav item, breadcrumb and header/footer/nav count, and the lot page's mobile header and bottom space with and without the bid bar. Save the paths for T-107.8 (AC4, AC6, AC12) *(not taken before the build, impossible once `8dbe711` landed. T-107.8 compared against the boards and the pre-`8dbe711` commit instead, per the ruling above)*
- [x] T-107.2 [storefront] Layout shell: `(main)`, `(account)` and `(auth)` layouts render the shell once with `getShell()`. `app/not-found.tsx` renders it itself. Nav item from `usePathname()`. The shell's `has-[…]` rules for the lot page's mobile header marker and bid-bar marker. Drop the page props of AC6 (AC1 to AC5). Run T-107.3 straight after: until then pages render the shell twice
- [x] T-107.3 [storefront] Remove `PageShell` from the 15 page callers (Info, Home, Partner, AccountFrame, Categories, CartPage, Auctions, Marketplace, LotPage, Partners, AuthFrame, Catalogs, ShippingPage, ProductPage, not-found is T-107.2). Each non-account page renders its breadcrumb, and account pages keep US-103 AC10's inline h1 with no breadcrumb. The lot page renders its mobile back/title header and bid-bar marker (AC1, AC5, AC6)
- [x] T-107.4 [storefront] Freshness: after each AC7 mutation succeeds, revalidate the layout or refresh the router. The balance pages of AC8 agree with the chip (AC7, AC8)
- [x] T-107.5 [storefront] Loading for `(main)`: `loading.tsx` with matching skeletons for home, `katalog`, `kategori`, `kategori/[category]`, `toko`, `mitra`, `mitra/[handle]`, `produk/[handle]`, `keranjang`, `pengiriman`, `[slug]` (`lelang/[id]` exists. `/lelang` keeps its page-level Suspense fallback, AC9). Fallbacks for those pages' `<Suspense>` (AC9 to AC11)
- [x] T-107.6 [storefront] Loading for the customer account pages: `akun`, `alamat`, `menang`, `pengaturan`, `pesan`, `pesanan`, `pesanan/[id]`, `saldo-topup`, `ulasan` (`bid` exists). Fallbacks for their `<Suspense>` (AC9 to AC11)
- [x] T-107.7 [storefront] Loading for the farm area (`akun/kebun`, `beranda`, `lelang/[id]`, `lelang/baru`, `terjual`) and the auth pages (`masuk`, `daftar`, `lupa-sandi`, `atur-sandi`). Fallbacks for their `<Suspense>` (AC9 to AC11)
- [x] T-107.8 [qa] Verify AC1 to AC13 at 390 and 1440 px: render-check every route and the 404s against the T-107.1 baseline. Count header/footer/nav/main per route. Throttled network to see each route's skeleton with the header and tab bar in place. The AC7 mutations without a reload. AC8 pages. Reduced motion stops the pulse. Layout shift measured with a `layout-shift` PerformanceObserver. No hydration message in the console. The greps of AC1 and AC10. `bun run check`

---

## Epic 10: Money through the company account, per-lot join fee and koi details (owner 2026-11-25)

**Source:** owner's answers of 2026-11-25 to the new design export
(`ui_ux/gap-analysis.md`, "Owner answers"), recorded as D-068 to D-073, with the
follow-up answers as D-074 to D-081. Plan
sections "Closing and winners", "Fees", "Structure", "Koi details per lot",
"Strikes", "Cancellations" updated the same day. Rules for every story here:
- Money is whole rupiah, formatted `id-ID` (`formatPrice()`). Dates in WIB.
- The winning price never touches saldo: no held bid balance, no auto-pay, no
  wallet transaction for the winning price or the payout (D-068). Saldo pays
  platform fees only.
- No payment gateway (D-068). Every money movement here is a manual bank
  transfer recorded by an admin in `apps/admin-koi` (D-002), through a workflow.
- The winner never sees the farmer's bank or payment details (D-068).
- Migrations touch the shared dev/prod database: the backend asks the owner
  before running one (CLAUDE.md section 5).

**Order:** US-108 first (T-108.1, T-108.2 in parallel, then T-108.3, T-108.4,
T-108.5), then T-108.7 and T-108.7a (D-079). US-112 after T-108.1 (done 2026-11-25). US-111 done 2026-11-26 (per-lot charge and copy).
Then US-110 (US-109 done 2026-11-26). US-105 (Epic 9) has no
blocker now and can run in parallel with Epic 10 once a backend agent is free.
Backend first in every story. The migration-bearing tasks are named below and
wait for the owner's go-ahead before they run (shared dev/prod database).

### US-108 Winner pays the company account. An admin confirms the payment - `done (evidence: AC1 apps/storefront-koi/src/components/molecules/PaymentInstructions/PaymentInstructions.tsx:20-105 (amount, bank rows and holder each with Salin, Tersalin live region, overdue alert, empty-bank fallback), lib/helpers/won-payment.ts:24-51, used by WonLotPanel.tsx:159 and WonLotsPage.tsx:207; AC2 packages/api/src/api/store/won-lots/[id] has no reveal route, no payment_details at integration-tests/http/won-lots.spec.ts:382 and reveal 404/no audit at :406-419, grep RevealBank → 0; AC3 api/admin/lots/[id]/confirm-payment/route.ts:26-56, workflows/confirm-lot-payment.ts:24-88 (lock + setLotFieldsStep compensation), integration-tests/http/admin-confirm-lot-payment.spec.ts:153-247 (paid_at/admin id, second confirm 409, every other status 409, 404, 401 customer/member, compensation); AC4 no vendor sold-lots paid route, spec :584-599 404, sold-lot.ts:23 and SoldLotsPage.tsx:243 copy, grep MarkPaid → 0; AC5 apps/admin-koi/src/app/(app)/pembayaran/page.tsx + components/PaymentQueue.tsx:53-215 (deadline order, Lewat batas icon+text, overdue filter, confirm Dialog, empty state), admin-lots-payment-queue.spec.ts:160-256, browser check qa T-108.6; AC6 grep 'langsung ke farm|Tandai dibayar' → only the negative assertion lot-rules.test.ts:98-99, const/info.ts:52,86,114, lot-rules.ts:80, GuideStrip.tsx:13; storefront-koi test 369/369, admin-koi test 67/67; qa PASS T-108.6. AC7 was outside the accepted evidence; its follow-up T-108.7 is `todo` per D-079)`
As a **winner**, I want exact transfer instructions for my won lot, and as an
**admin**, I want to confirm the transfer, so that the farmer ships only paid koi
and nobody sees the farmer's bank account. *(D-068, D-072, plan "Closing and
winners". Replaces US-052's farmer "mark paid" and US-051's winner bank reveal.)*
- AC1: On a lot in `won`, the winner's won-lot views (Bid Saya to Menang card, US-101 AC7, and the lot page won panel, US-100 AC1) show "Transfer Rp {final_price} ke rekening Koi Auction House sebelum {closed_at + 24 jam, WIB}", the bank name, account number and holder from `GET /store/platform-bank-account` (D-009), and the amount, each with `Salin` (announces `Tersalin`), plus "Transfer tepat sesuai nominal." If any of the three bank values is empty: "Rekening tujuan belum diatur. Hubungi admin." Past the deadline while still `won`: "Batas pembayaran sudah lewat {time WIB}." No strike wording on the storefront.
- AC2: The winner's farmer-bank reveal is gone: the store won-lot reveal route for `bank_account` (`packages/api/src/api/store/won-lots/[id]/reveal`) no longer serves it, and store won-lot responses carry no `seller.payment_details` or any farmer bank field (masked or full). `RevealBank` is removed (`WonLotsPage.tsx:27,206`). Existing `pii_reveal_audit` rows stay (append-only).
- AC3: New admin-only route confirms a winner's payment: the lot must be `won` (otherwise 409 with an Indonesian message, D-055). One workflow saves `paid_at` (server time) and the confirming admin's id on the lot and moves it `won → paid`, with compensation. A second confirm gets the 409. Identity from `req.auth_context`.
- AC4: The farmer can no longer mark a lot paid: `POST /vendor/sold-lots/:id/paid` is removed (404), and the Farm area's `MarkPaid` control (`AccountPage/components/MarkPaid.tsx`, `lib/data/sold-lots.ts:69`) is gone. The farmer's sold lot reads `Menunggu pembayaran pemenang` while `won` and `Dibayar {paid date}` once paid. Shipping stays allowed only from `paid` (US-052), including for a suspended farm (D-054).
- AC5: admin-koi page `Pembayaran pemenang` lists lots in `won`, oldest deadline first: `Lot #NN` and title, farm, winner (masked, D-042), amount, closed at, deadline, and `Lewat batas` (icon + text) once past it. A filter for overdue only. `Konfirmasi diterima` opens a Dialog "Transfer Rp X untuk {title} sudah masuk ke rekening perusahaan?" with `Batal` and `Konfirmasi`. On success the row leaves the list. Loading, empty ("Tidak ada pembayaran yang menunggu") and error states.
- AC6: Copy: no customer or farmer screen says the winner pays the farmer directly or that the farmer marks the lot paid. The lot rules summary (US-098 AC6), the bid confirmation (US-099 AC5: "Jika menang, Anda transfer Rp X ke rekening Koi Auction House dalam 1x24 jam."), the guide strip (US-097 AC18), `/panduan` and the Farm area say the D-068 flow. A grep of `apps/storefront-koi/src` for "langsung ke farm" and "Tandai dibayar" returns no hit.
- AC7: Non-payment past 1x24 h keeps today's strike rule (admin gives it after checking, US-059). `apps/admin-koi` lists `won` lots past the deadline with no confirmed payment, the admin gives the strike from that list, and the farmer's report route and Farm area control are removed. Existing `lot_report` rows stay. D-026's second-bidder offer is unchanged (D-079, T-108.7).
- [x] T-108.1 [backend] `paid_at` and confirming-admin columns on `lot` (migration, owner OK first), confirm-payment admin route + workflow + spec: happy path, wrong status 409, double confirm, non-admin 401/403 (AC3)
- [x] T-108.2 [backend] Remove `POST /vendor/sold-lots/:id/paid` and the winner's bank reveal. Drop `seller.payment_details` from store won-lot responses. Update the US-051/US-052 specs that assert them (AC2, AC4). `bun run codegen`
- [x] T-108.3 [admin] `Pembayaran pemenang` queue with overdue filter and the confirm Dialog (AC5), on the API of T-108.1
- [x] T-108.3a [backend] `GET /admin/lots` for the queue: `status` filter (default `won`), `overdue=true`, oldest deadline first, lot number and title, farm, masked winner (D-042, no customer id), `final_price`, `closed_at`, derived `pay_by`, pagination. Spec (AC5) *(new 2026-11-25, gap found while planning T-108.3, reads only, does not select the pending T-108.1 `paid_at`/`paid_confirmed_by` columns)*
- [x] T-108.4 [storefront] Winner payment instructions with copy buttons and the empty-setting and past-deadline states. Remove `RevealBank` and `MarkPaid`. Farmer sold-lot payment status (AC1, AC2, AC4)
- [x] T-108.4a [backend] Return `paid_at` (ISO, null before payment) from `GET /vendor/sold-lots` and `GET /store/won-lots` (+ `/:id`) and assert null/after-confirm in their specs. `paid_confirmed_by` stays in the admin confirm response only (AC4, D-072) *(new 2026-11-25, gap found in T-108.4, built, awaiting qa)*
- [x] T-108.5 [storefront] Copy sweep for the D-068 flow (AC6) (`lib/helpers/lot-rules.ts`, `PlaceBid.tsx`, `GuideStrip.tsx`, `const/info.ts`, `/panduan`)
- [x] T-108.6 [qa] Verify AC1 to AC6: a won lot with filled and empty bank settings, past deadline, admin confirms (and a second confirm), farmer paid route 404, no `payment_details` in the won-lot JSON, the copy grep. Render-check the won card, the farmer sold lot and the admin queue
- [ ] T-108.7 [backend] [admin] Non-payment queue: `GET /admin/lots` overdue `won` filter (or T-108.3a's `overdue=true` reused), the strike action from the row (US-059), and removal of `POST /vendor/sold-lots/:id/report`. Spec. Keep existing `lot_report` rows readable (AC7, D-079). No migration. *Follow-up to US-108, `todo` 2026-11-25*
- [ ] T-108.7a [storefront] Remove the Farm area "Laporkan belum dibayar" control and its client helper (`lib/data/sold-lots.ts`), after T-108.7's route is gone (AC7, D-079) *new 2026-11-25: the storefront half, split from T-108.7 so one agent owns one workspace*

**Open verification (US-108, needs a mutation on the shared DB):** two
behaviours are proven only by specs, not in a browser, because the no-mutation
rule blocked them on the shared database. Run them when a disposable env or the
owner's go-ahead exists:
1. **After an admin confirms.** The admin row leaves `Pembayaran pemenang`, and
   the winner's card and the farmer's sold lot switch to paid (`Dibayar {date}`,
   `paid_at` non-null). Proven in `admin-confirm-lot-payment.spec.ts` and the
   `paid_at` specs only. The post-confirm browser state is unchecked.
2. **The confirm Dialog interaction.** Open, read the question
   "Transfer Rp X untuk {title} sudah masuk ke rekening perusahaan?", `Batal`
   closes it, `Konfirmasi` submits. Only the rendered trigger and dialog markup
   were checked headless. No click was made (qa classifier).
Also unobservable headless: the `Tersalin` live-region text after a clipboard
write (`navigator.clipboard` needs a permissioned browser).


### US-109 Winner uploads the transfer proof - `done (accepted 2026-11-26: AC1 route packages/api/src/api/store/won-lots/[id]/proof/route.ts; the multer rule (JPEG/PNG/WebP, 5 MB) at src/api/middlewares.ts:163-183,550-559; private via uploadFilesStep access "private" in workflows/submit-lot-payment-proof.ts:41-46; winner-only, won-only guard steps/lot.ts:160-194; the response src/api/store/won-lots/route.ts:154-163 carries no key. AC2 admin queue fields src/api/admin/lots/route.ts:37-38,82-85,136; admin-only stream src/api/admin/lots/[id]/payment-proof/route.ts with "private, no-store" at src/api/utils/private-image.ts:42-45; reject route and validator; the reason renders in apps/storefront-koi/src/components/molecules/PaymentProof/PaymentProof.tsx:91-140 (used at WonLotPanel.tsx:212) and the admin proof, time and reject dialog at apps/admin-koi/src/components/PaymentQueue.tsx:176,197-208,331-418. AC3 workflows/reject-lot-payment-proof.ts:19-37 writes rejected plus the reason and no strike. 30 integration tests counted across lot-payment-proof (8), admin-lots-payment-queue (6), won-lots (10), admin-confirm-lot-payment (6); qa PASS T-109.4; 77 admin and 437 storefront tests pass. Data-gated in T-109.5: the winner-side pending/rejected/confirmed renders, the admin thumbnail/time/reject dialog for a real proof, and a real upload→reject→resubmit→confirm browser round-trip, because the shared DB holds no lot with a transfer proof)`
As a **winner**, I want to send my transfer proof so that the admin can match my
payment quickly. *(D-068, D-077. The upload, the reject-with-reason step and the
no-strike-on-rejection rule are settled by D-077.)*
- AC1: On a `won` lot the winner uploads one proof image (JPG, PNG or WEBP, at most 5 MB, the top-up proof rule, US-102 AC4) as a private file (D-018, D-040). The server checks type and size.
- AC2: The admin queue (US-108 AC5) shows the proof and its upload time. The admin confirms (US-108 AC3) or rejects with a written reason. The winner sees the reason and may upload again while the lot is `won`.
- AC3: A rejected proof alone gives no strike. The strike rule stays the 1x24 h deadline (D-068, D-079), per D-077.
- [x] T-109.1 [backend] Proof upload, reject-with-reason workflow, spec (AC1 to AC3) *built: migration `modules/auction/migrations/Migration20261125203000.ts` (owner-approved before running). Routes and workflows as in the acceptance note. Specs `integration-tests/http/lot-payment-proof.spec.ts:202-418` and `admin-lots-payment-queue.spec.ts`. `bun run codegen`. QA PASS*
- [x] T-109.2 [storefront] Upload on the won card with preview and rejected state (AC1 to AC3) *built: `apps/storefront-koi/src/components/molecules/PaymentProof/PaymentProof.tsx:77-140`, rendered at `WonLotPanel.tsx:212`. Upload through `lib/data/lots.ts:299`. QA PASS*
- [x] T-109.3 [admin] Proof view and reject action in the queue (AC2) *built: `apps/admin-koi/src/components/PaymentQueue.tsx:120,176,197-208,331-418`, client `lib/data/lot-payments.ts:100`. QA PASS*
- [x] T-109.4 [qa] Verify AC1 to AC3 *qa PASS 2026-11-26: 30 integration tests (upload, 404/401/409/400, no key in responses, reject-with-reason and no strike, resubmit, confirm with and without a proof, admin queue and admin-only stream). Browser 390/1440 on a `won` lot (upload control, picker, preview, no overflow, zero hydration/console errors) and the admin queue without a pending proof. 77 admin + 437 storefront tests pass. Data-gated list recorded in T-109.5*
- [ ] T-109.5 [qa] Close the data-gated list from T-109.4 on one owner-approved dev lot: upload a real proof, confirm the winner sees pending, admin rejects with a reason, the winner sees the reason and resubmits, admin confirms. Capture the admin thumbnail, upload time and reject dialog. Needs a shared-DB mutation (create or use one `won` lot), so ask the owner first

**Order (US-109):** T-109.1 (backend, migration, owner's go-ahead) to T-109.2
and T-109.3 (storefront and admin, parallel after the route contract) to T-109.4
(qa).

### US-110 Farmer payout: arrival proof, due date, admin records the payout - `done (accepted 2026-11-26: qa PASS on AC1–AC6 after one LOW compensation bug was fixed. AC1: unique `(lot_id)` index `packages/api/src/modules/payout/models/lot-payout.ts:67`, migration `Migration20261125213000.ts`; `createLotPayoutStep` in `confirm-lot-payment.ts:107` creates the payout `pending` with gross = `final_price`, net is derived on read, and pay moves `due to paid` with the typed fee and `paid_by`; specs `lot-payout.spec.ts`, `admin-confirm-lot-payment.spec.ts`. AC2: private proof via `api/store/won-lots/[id]/arrival-proof/route.ts`, 5 MB image / 100 MB video, second upload 409. AC3: hourly job `jobs/mark-payouts-due.ts` (`0 * * * *`) runs `mark-payout-due.ts` + `applyPayoutDueStep`, 3 days after `shipped_at`, with the claim hold and a no-op second run (`lot-payout.spec.ts:444`). AC4: `/pembayaran-farm` queue due/pending/paid with farm, lot, gross, due reason, masked winner, `refund_eligible`, proof viewer and farm bank reveal; pay with fee → net and `paid_by`. AC5: farmer labels verified in the browser (`Menunggu pembayaran pemenang`, `Dana menunggu koi diterima`); helper `lib/helpers/sold-lot.ts:25,80,82`. AC6: refund one-shot, paid cannot be refunded, an approved refund claim cancels the payout, and a replacement pays only after its arrival proof (D-075); spec. LOW bug fixed: `applyPayoutDueStep` compensation now restores `status`, `due_reason` and `due_at`, spec `lot-payout.spec.ts:470`; 18 lot-payout tests pass. Reported: 53 integration tests across lot-payout/won-lots/vendor-sold-lots/admin-confirm-lot-payment, 437 storefront + 77 admin tests, tsc clean. Data-gated in T-110.8: a due row, the paid row with fee→net and the Catat transfer dialog, the arrival-proof viewer, the ArrivalProof upload UI (no shipped/delivered won lot), a recorded refund, a cancelled payout (no admin cancelled tab; only `?status=cancelled`) and a real scheduler tick. Not re-run in this acceptance pass: the reported suites were not executed; the cited files and specs were read.)`
As a **farmer**, I want to be paid once my koi arrives, and as an **admin**, I
want a list of payouts that are due, so that every farmer is paid the right
amount on time. *(D-069, D-074, D-075, D-078, plan "Closing and winners".)*
- AC1: Each paid lot has one payout record (unique per lot) with status `pending → due → paid`: `pending` when the admin confirms the winner's payment (US-108), `due` when the winner uploads the arrival photo or video (AC2) or 3 days after `shipped_at` with nothing uploaded (AC3), `paid` when an admin records the transfer (AC4). Amounts whole rupiah: gross = `final_price`, the bank transfer fee the admin types on this payout (D-078), net = gross - fee, never below 0. A recorded payout is never edited. An open claim holds the payout. An approved claim follows AC6 and D-075 (D-074).
- AC2: On a `shipped` or `delivered` lot, the winner uploads one photo or video showing the koi arrived healthy (photo: the top-up proof types and 5 MB cap, video: the claim video types and 100 MB cap, US-054), stored as a private file (D-018, D-040), with its time saved. Uploading it does not mark the lot delivered and does not end the claim right. The payout becomes due only once the 4-hour claim window has passed with no claim (D-074).
- AC3: A scheduled job moves `pending → due` 3 days after `shipped_at` (counted like D-027's 3-day auto-confirm) when no arrival proof exists and no claim on the lot is open (D-074). Idempotent. A run twice changes nothing. Batched.
- AC4: admin-koi page `Pembayaran ke farm` lists `due` payouts, oldest first: farm, `Lot #NN` and title, gross, why it is due (`Foto/video diterima` or `3 hari setelah dikirim`), due since. The arrival proof opens in a viewer. The farm's bank account comes through the existing logged admin reveal (`/admin/farms/:id/reveal`, D-042). `Catat transfer` records the transfer fee the admin types for this payout (whole rupiah, 0 or more, D-078), the bank reference and the transfer date. One workflow moves it to `paid` with the admin's id. Loading, empty and error states.
- AC5: The farmer's sold lot shows the payout state: `Menunggu pembayaran pemenang` (lot `won`), `Dana menunggu koi diterima` (`pending`), `Dana siap ditransfer admin` (`due`), `Dana ditransfer {date}: Rp gross − biaya transfer Rp fee = Rp net` (`paid`).
- AC6: Claim and never-shipped money (D-075): on an approved refund claim an admin refunds the winning price to the winner from the company account as a recorded manual transfer (amount, reference, date, admin), and the lot's payout is never paid. On an approved replacement claim the payout becomes due when the replacement arrives healthy (D-069, D-074). On a paid lot the farmer never ships, an admin refunds the winner the same way. A record is never edited. The farmer's strike rules are unchanged (US-059). Loading, empty and error states on the admin screen.
- [x] T-110.1 [backend] Payout model and status enum, created by US-108's confirm workflow (one more step with compensation), arrival-proof upload route, spec (AC1, AC2) *built: `modules/payout/models/lot-payout.ts` (unique `(lot_id)` at :67), migration `Migration20261125213000.ts`, `createLotPayoutStep` at `confirm-lot-payment.ts:107`, proof route `api/store/won-lots/[id]/arrival-proof/route.ts`. Spec `lot-payout.spec.ts`. QA PASS*
- [x] T-110.2 [backend] Due job with the claim hold and the 4-hour claim window (AC3, D-074) *built: `jobs/mark-payouts-due.ts` (`0 * * * *`), `workflows/mark-payout-due.ts`, `applyPayoutDueStep` at `workflows/steps/payout.ts:207`. Specs `lot-payout.spec.ts:444,470`. QA PASS*
- [x] T-110.3 [backend] Record-payout admin route + workflow with the typed transfer fee and reference, spec (AC1, AC4, D-078) *built: `api/admin/payouts/route.ts`, `api/admin/payouts/[id]/pay/route.ts`, `workflows/pay-lot-payout.ts`, validator `AdminPayPayout`. Spec `lot-payout.spec.ts`. QA PASS*
- [x] T-110.4 [admin] `Pembayaran ke farm` queue, proof viewer, bank reveal, record Dialog (AC4) *built: `apps/admin-koi/src/app/(app)/pembayaran-farm/page.tsx`, `components/FarmPayoutQueue.tsx`, `lib/data/farm-payouts.ts`. QA browser PASS. The data-gated rows are in T-110.8*
- [x] T-110.5 [storefront] Arrival photo/video upload on the won card (with US-101 T-101.3). Farmer payout status on the sold lot (AC2, AC5) *built: `components/molecules/ArrivalProof/ArrivalProof.tsx`, helper `lib/helpers/arrival-proof.ts`, farmer labels `lib/helpers/sold-lot.ts:25,80,82`. Tests `sold-lot.test.ts:26,105-106`. QA browser PASS. The upload UI is data-gated in T-110.8*
- [x] T-110.6 [qa] Verify AC1 to AC6: proof path, 3-day path (clock moved in a spec), job run twice, open claim holds, record payout, claim refund and replacement path, farmer view of each state *qa PASS 2026-11-26: 53 integration tests across the four payout-related specs, 437 storefront + 77 admin tests, tsc clean. One LOW compensation bug fixed and re-verified (18 lot-payout tests). Data-gated rows in T-110.8*
- [x] T-110.7 [backend] [admin] Claim and never-shipped refund records and the replacement payout trigger, spec (AC6, D-075) *built: `workflows/refund-lot-payout.ts`, `api/admin/payouts/[id]/refund/route.ts`, replacement due reason in `applyPayoutDueStep`. Spec `lot-payout.spec.ts:525-583`. QA PASS*
- [ ] T-110.8 [qa] Data-gated browser pass (AC4 to AC6) once the shared DB has the rows: a shipped lot >= 3 days old plus an arrival proof, or the 3-day path to a `due` row. Record a transfer fee 25.000 to the `paid` row with net 1.525.000 and the Catat transfer dialog. A recorded refund. The arrival-proof viewer. A cancelled payout via `?status=cancelled`. A real scheduler tick. Also check the 72rem table at 1440 and the `paid_at` semantics noted in Unplanned.

**Order (US-110):** T-110.1 (backend, migration, owner's go-ahead) to T-110.2,
T-110.3 and T-110.7 (backend, parallel once the payout table exists, T-110.7
folds its columns into T-110.1's migration when possible) to T-110.4 and T-110.5
(admin and storefront, parallel after the routes land) to T-110.6 (qa) to T-110.8
(qa, data-gated follow-up).

### US-111 Join fee per lot - `done (accepted 2026-11-26: qa PASS on AC1–AC6; its report counted seven, the story defines six, and the extra item is the non-blocking hydration watch below. AC1: unique `(lot_id, customer_id)` index `Migration20261125174559.ts:10`, `join-lot.ts` workflow with auction/lot/join/wallet locks, route `store/lots/[id]/join/route.ts`; spec `join-lot.spec.ts` proves one charge per lot, two lots cost two fees, a second join is 409, two concurrent joins give one 201 + one 409 + one charge, short balance writes nothing, Rp0 writes no transaction, override fee, own-auction and status refusals. AC2: `steps/bid.ts:94-125` requires a `lot_participant` row (403 `not_participant`, Indonesian message) and accepts a pre-US-111 `auction_participant`; spec `join-lot.spec.ts:383`. AC3: `cancel-auction.ts:37-56` + `steps/join-fee.ts` refund one row per recorded `join_fee` charge, skip lots already refunded by a lot cancel and include legacy auction-wide rows; specs `admin-cancel-auction.spec.ts:225,297,324,356` and `vendor-cancel-auction.spec.ts:236,303,360`. AC4: `cancel-lot.ts:45-69` + `getLotJoinFeeRefundsStep`; spec `admin-cancel-lot.spec.ts:294` (only that lot). AC5: D-080 carry-over in joins, bids, refunds and the list read; specs `join-lot.spec.ts:404`, `store-lots.spec.ts:1002`. AC6: copy `join-auction.ts:59,87`, `JoinAuction.tsx:183-186`, `lot-rules.ts:43-48`, `GuideStrip.tsx:16-28`; card line `lot-card.ts:99-114`; filter `AuctionFilters.tsx:143-155`, `auction-list.ts:71-81`, `data/lots.ts:102-104`, `store/lots/route.ts:465-471`; qa browser-verified desktop sidebar and phone sheet, guest suppression and dropped `joined=1`, empty state and reset. 76 http + 22 store-lots + 6 module tests, 437 storefront tests, tsc and lint clean. Spec-only: the money, refund and race behaviours have no UI surface; multi-process locks are unproven because the API runs one process; Rp0 join through the route is code-read (the Rp0-no-transaction path is spec-tested at the workflow level). Non-blocking: the new video Dialog on the lot page still emits the upstream `useId` id-name hydration warning; a separate small fix is in progress and does not gate this story)`
As a **customer**, I want to pay the join fee only for the koi I want to bid on.
*(D-070, D-076, D-080, plan "Fees", "Structure", "Cancellations". Changes US-041's join.)*
- AC1: A customer joins one lot: the lot is `open` and its auction `scheduled` or `live` (D-048 applied per lot). The balance must cover the auction's join fee (`fee_override_join_fee ?? join_fee`, D-032). One workflow records a `join_fee` transaction whose reference identifies the lot and adds the customer as that lot's participant, all or nothing. Joining the same lot twice is refused (unique in the database, friendly 409). A Rp0 fee joins without a transaction, as today. Ban check as today (US-059).
- AC2: Placing a bid requires that the bidder joined **that lot**. Otherwise the bid is refused with an Indonesian message (D-055).
- AC3: A farmer cancel before start (US-060) and an admin cancel of a live auction (US-091) refund every `join_fee` paid on the auction's lots, one `refund` per join row, read from the recorded charges (never the auction's current fee). Losing or leaving never refunds.
- AC4: A single-lot admin cancel (US-091, D-035): refund every join fee paid on that lot, one `refund` per join row, read from the recorded charges (D-076, T-111.4).
- AC5: Joins made per auction before this story: a customer who joined an auction keeps access to every lot of that auction until it closes. The per-lot rule applies to auctions approved after this story ships. No refund, no extra charge, no data conversion (D-080, T-111.1).
- AC6: Storefront: the join action, Dialog and shortfall (US-099 AC1 to AC3, AC16) say `Ikut lot ini · Rp X` and "Dipotong dari saldo untuk lot ini.". The rules summary (US-098 AC6) and guide strip (US-097 AC18) say per lot. Cards show `Belum ikut · biaya ikut Rp X` for a signed-in customer who has not joined (US-097 AC14). `/lelang` gets the `Yang saya ikuti` filter (US-097 AC13).
- [x] T-111.1 [backend] Lot participant data, the auction-wide join carry-over per D-080, migration (owner OK before running), join-lot route + workflow, spec (AC1, AC5) *built: model `modules/auction/models/lot-participant.ts`, migration `Migration20261125174559.ts:10` (unique `(lot_id, customer_id)`), workflow `workflows/join-lot.ts`, steps `workflows/steps/join-fee.ts`, route `api/store/lots/[id]/join/route.ts`. Specs `integration-tests/http/join-lot.spec.ts:151-404` and `modules/auction/__tests__/auction-participant.spec.ts:106-131`. QA PASS*
- [x] T-111.2 [backend] Bid check per lot, spec (AC2) *built: `workflows/steps/bid.ts:94-125`. Spec `join-lot.spec.ts:383`. QA PASS*
- [x] T-111.3 [backend] Auction-cancel refunds per join row, spec (AC3) *built: `workflows/cancel-auction.ts:37-56` and `getAuctionJoinFeeRefundsStep` in `steps/join-fee.ts` (recorded charges, skips lots already refunded). Specs `admin-cancel-auction.spec.ts:225,297,324,356`, `vendor-cancel-auction.spec.ts:236,303,360`. QA PASS*
- [x] T-111.4 [backend] Single-lot cancel refund per D-076, spec (AC4) *built: `workflows/cancel-lot.ts:45-69` and `getLotJoinFeeRefundsStep`. Spec `admin-cancel-lot.spec.ts:294`. QA PASS*
- [x] T-111.5 [storefront] Per-lot join flow and copy across the lot page, rules and guide strip (AC6) *built: `lib/helpers/join-auction.ts:59,87`, `LotDetailsPage/components/JoinAuction.tsx:183-186`, `lib/helpers/lot-rules.ts:43-48`, `GuideStrip.tsx:16-28`. Unit tests `join-auction.test.ts:46,89`, `lot-rules.test.ts:26-40`. QA PASS*
- [x] T-111.6 [storefront] `Belum ikut` card line and `Yang saya ikuti` filter (AC6). A [backend] read for "lots I joined" if `GET /store/lots` can't filter by it *built: backend `joined` flag and `joined=true` filter `api/store/lots/route.ts:307-377,465-471`, validator `validators.ts:34-36`. Card `lib/helpers/lot-card.ts:99-114`. Toggle `AuctionFilters.tsx:143-155` (desktop sidebar and phone sheet), `auction-list.ts:71-81` (`?joined=1`), `data/lots.ts:102-104`. Specs `store-lots.spec.ts:945-1056`, unit tests `lot-card.test.ts:118-153`, `auction-list.test.ts:158-162`, `lot.test.ts:123-128`. QA PASS*
- [x] T-111.7 [qa] Verify AC1 to AC6: join two lots of one auction (two charges), bid on an unjoined lot refused, auction cancel refunds both, single-lot cancel refunds that lot only, an auction-wide join still reaches every lot, short balance, double join *qa PASS 2026-11-26: every listed behaviour verified. Refund-exclusion in both cancel orders and the farmer-cancel variant too. 76 http + 22 store-lots + 6 module tests, 437 storefront tests, tsc and lint clean. Spec-only caveats and the video-Dialog hydration warning are recorded in the story acceptance note*

**Order (US-111):** T-111.1 (backend, migration, owner's go-ahead) to T-111.2,
T-111.3 and T-111.4 (backend, parallel) to T-111.5 and T-111.6 (storefront,
parallel. Copy and charge change together) to T-111.7 (qa).

### US-112 Step dates on won and sold lots - `done (accepted 2026-11-25: AC1 and AC4 integration-spec verified on the store list, store detail and vendor sold-lot reads; AC2 and AC3 unit-test verified with the render paths read. No paid/shipped/delivered row exists in the seed, so the reached-step dates were not browser-checked and a live /store/won-lots call was not made (no publishable key): data-gated in T-101.6)`
As a **winner or farmer**, I want to see when each step happened. *(D-072.)*
Depends on T-108.1 (`paid_at`).
- AC1: `GET /store/won-lots`, `GET /store/won-lots/:id` and the vendor sold-lot reads return `closed_at`, `paid_at`, `shipped_at` and `delivered_at` (null until reached). Reads only (`query.graph`). `bun run codegen`.
- AC2: The farmer's sold lot shows each reached step with its date in WIB (`18 Nov, 20.00 WIB`).
- AC3: The winner's timeline shows the same dates (US-101 AC8).
- AC4: A lot marked paid by the farmer before US-108 has no paid date (none was saved). Its `Dibayar` step shows without a date, never a guessed one.
- [x] T-112.1 [backend] Dates on the store won-lot and vendor sold-lot responses + spec (AC1, AC4) *built: `WON_LOT_FIELDS` and the mapper in `packages/api/src/api/store/won-lots/route.ts:97-147` (detail reuses them, `[id]/route.ts:32`). Vendor mapper `api/vendor/sold-lots/route.ts:61-65,181-194`. Specs: `integration-tests/http/won-lots.spec.ts:252-329` (paid_at null to ISO, paid before US-108, delivered), `vendor-sold-lots.spec.ts:279-354` (all four, null until reached, paid before US-108). QA T-112.3 PASS*
- [x] T-112.2 [storefront] Dates on the farmer's sold lot. Data for the winner timeline (AC2, AC3) *built: `soldLotStepDates` in `lib/helpers/sold-lot.ts:45` (tests `sold-lot.test.ts:38-78`), rendered at `SoldLotsPage.tsx:233,287-297` with `formatDeadline(...) WIB`. `wonSteps`/`stepDate` in `lib/helpers/my-bids.ts:60-105` (tests `my-bids.test.ts:86-140`), fed from `extra.closed_at/paid_at/shipped_at/delivered_at` at `BidSayaPage.tsx:305-310` and printed at `BidSayaPage.tsx:428-431`. QA T-112.3 PASS*
- [x] T-112.3 [qa] Verify AC1 to AC4 on a lot in each status and one paid before US-108 *qa PASS 2026-11-25: AC1 both store reads and the vendor list return the four fields null-until-reached. AC2 farmer step dates via helper tests. AC3 winner timeline Menang to Dibayar to Dikirim to Diterima with Menang 22 Nov, 05.00 WIB and the rest undated. AC4 `paid` without `paid_at` shows the step undated, no guessed date. 30 backend and 405 storefront tests pass, zero hydration/console errors. Not browser-verified: reached-step rows (`paid`/`shipped`/`delivered` absent from seed) and a live `/store/won-lots` call (no publishable key) - folded into T-101.6*

---

## Epic 11: v5 account revamp, Nuxt target (owner 2026-12-02; bank edit 2026-12-03)

**Source:** the owner-approved v5 revamp plan
(`~/koi-store/v5-revamp-akun/analysis/plan.md`, 2026-12-02) and the mockups in
`~/koi-store/v5-revamp-akun/html/` (the HTML is the source of truth; the PNGs are
renders of it). Two stories: the farmer's payout bank account becomes editable
(owner request 2026-12-03), and `/akun/pengaturan` uses its desktop width.

**Scope:** `apps/storefront-nuxt` only (D-082, the target the v5 plan names).
The owner uses it at `/akun/kebun`. `apps/storefront-koi` is legacy and not
shipped (D-085).

**Rules for every story here:**
- Mobile-first: build the 390 px layout first, then `md:`/`lg:`. No horizontal
  overflow at 390 px, tap targets at least 44 px, visible focus, WCAG AA.
- Use `text-*` utilities (the app's larger mobile type scale), never
  `text-[Npx]`. Reuse `app/components/**`, `app/utils/**`,
  `app/composables/**` and `@sementaraid/vue` entries. No new dependency and no
  new shared component unless the mockup genuinely needs one.
- Data only through `useSdk()`/`useVendorSdk()` and the existing composables.
  Farmer calls use the member token plus `x-seller-id` (D-003).
- The mockups are visual references, not new rules. Do not add what the v5 plan
  excludes: WhatsApp notification settings, avatar or cover upload, Google
  login, active devices, watch list, a city field, unbacked time promises and
  CSV exports. Farm name, address, description and photos stay read-only (v5
  plan). Only the bank account is editable (US-123).
- PII: the farmer sees their own full bank details (D-045). Every other caller,
  admins included, sees masked values (D-042), and the winner sees no farmer
  bank details (D-068).

### US-123 Farmer views and changes their payout bank account - `done`
As a **farmer**, I want to see and change the bank account my payouts go to, so
that a wrong or closed account does not block a payout.
*(New scope, owner 2026-12-03. Plan "Personal data protection" and "Closing and
winners". UI in `apps/storefront-nuxt` only. Mercur's
`POST /vendor/sellers/:id/payment-details` already exists; the server-side caps
are T-123.3 and T-123.4, added 2026-12-04.)*

**Correction to US-070 (2026-12-03), not a rewrite:** US-070's table row "Reset
a password / edit profile data" (`stories.md:6340`) says "no route exists for it
in the plan, Mercur or the tree". That is still true for an admin editing a
user's profile, but the "no route" sentence is incomplete for the farmer:
Mercur's `POST /vendor/sellers/:id/payment-details` exists
(`packages/api/.mercur/routes.d.ts:989`). US-070 stays as written.

**Route contract (verified 2026-12-03, use it as-is):**

| Item | Value |
|---|---|
| Route | `POST /vendor/sellers/:id/payment-details` (`:id` is the seller id) |
| Body | `{ holder_name, bank_name, account_number }`. Mercur also accepts `country_code`, `iban`, `bic`, `routing_number`, `additional_data`; do not send them |
| Headers | `Authorization: Bearer <member token>` and `x-seller-id: <seller id>` (D-003) |
| Response | `{ seller: { ..., payment_details: { holder_name, bank_name, account_number } } }` (full seller object) |
| Encryption | `encryptPiiBody` wraps this route (`packages/api/src/api/middlewares.ts:660-673`), so `holder_name` and `account_number` are encrypted at rest |
| SDK call | `sdk.vendor.sellers.$id.paymentDetails.mutate({ $id: seller.id, holder_name, bank_name, account_number, fetchOptions: { headers } })` (`node_modules/@mercurjs/docs/content/references/api/vendor/sellers/upsert-payment-details.mdx`) |
| Do not use | `POST /admin/sellers/:id/payment-details` (admin only, D-002) |

- AC1: On `/akun/kebun` for an approved (`open`) farm, the "Rekening pencairan"
  card shows Bank, Nomor rekening and Atas nama from the farmer's own
  `/vendor/sellers*` record, in full (D-045). The values are pre-filled in the
  edit form too. If the record has no bank details, the card says "Rekening
  pencairan belum diisi." and still offers the edit action.
- AC2: An "Ubah rekening" control in that card opens a form with exactly three
  inputs: Bank (select from `FARM_BANKS` in `app/utils/farm-register.ts:27`, plus
  `Lainnya` and then a free-text "Nama bank"), Atas nama (required, max 100) and
  Nomor rekening (required, digits only, max 30, `inputmode="numeric"`). The
  rules and Indonesian messages are the registration ones, not a second set. If
  they are extracted into a small helper, `validateFarmStep(1, ...)`
  (`app/utils/farm-register.ts:90-103`) calls the same helper and its behaviour
  does not change. A stored bank name that is not in `FARM_BANKS` pre-fills
  `Lainnya` and its free text, so an existing value is never lost.
- AC3: Save sends the three values to the route in the table with the member
  token and `x-seller-id`, uses the typed client (no raw `fetch`), and treats a
  2xx as saved. It does not send `additional_data`.
- AC4: Success shows "Rekening pencairan diperbarui." (a `role="status"` live
  region) and the card shows the new values without a page reload. A failure
  shows a fixed Indonesian message ("Gagal menyimpan rekening. Coba lagi." for a
  network or 5xx error; "Periksa kembali data rekening." for a 400), leaves the
  form open with the typed values, and leaves the stored values unchanged. Do
  not print the Mercur route's own error text (it is not verified to be
  Indonesian, D-055). A 401 shows "Sesi peternak berakhir. Masuk ulang." with a
  link to `ROUTES.login`; the typed values stay. While saving, Save reads
  "Menyimpan..." and is disabled; a second click does nothing.
- AC5: Changing the account touches only the farmer's own seller record. No
  store or public route returns bank details (the winner pays the company
  account, D-068), and other users and admins keep masked values (D-042). No
  mask or read route changes in this story.
- AC6: The edit, save and cancel controls are reachable by Tab and activated by
  Enter or Space, have a visible focus ring, and each input has a label. Field
  errors are linked with `aria-describedby` and announced. Tap targets are at
  least 44 px. At 390 px the form is one column with no horizontal overflow.
- AC7: After a save, `useFarm` is refreshed (`farm.refresh()`) so the profile
  card and any other consumer of that data on the page show the new values, and
  a full reload reads them from the server.
- AC8: Only an approved (`open`) farm can edit. Pending, suspended and
  terminated farms keep today's status card with no form (D-054, D-015).
- [x] T-123.1 [storefront] Add the bank view action, the three-field form, the
  save call, copy, keyboard/focus/error states and the 390 px pass; reuse the
  registration bank fields and rules; refresh `useFarm` after save (AC1-AC8)
  *built: `app/components/organisms/farm-profile-view.vue:10-20,181-216` (Ubah rekening, empty state, live region, dialog), `app/components/molecules/farm-bank-dialog.vue:43-157` (Dialog/Sheet, prefill incl. `Lainnya`, `validateFarmStep(1)`, typed `paymentDetails.mutate` at `:76-86`, 400/401 copy), `app/components/organisms/farm-register-bank.vue:14,21` (Bank error linked with `aria-describedby`), `app/pages/akun/kebun/index.vue:81` (`farm.refresh()`). vue-tsc pass; render check 390/1440. Local 3003 save needs `VENDOR_CORS` to include `http://localhost:3003` (it currently allows only `http://localhost:3001`); tested with a browser-side CORS-header injection.*
- [x] T-123.2 [qa] Verify AC1-AC8 at 390 and 1440: empty and filled account,
  prefill including a non-list bank, every validation boundary, save success, a
  400 and a 401, refresh, masking unchanged, keyboard and overflow
  *qa PASS 2026-12-04: AC1-AC8 pass at 390/1440. Real save POST /vendor/sellers/:id/payment-details with Bearer member + x-seller-id, body exactly `{holder_name,bank_name,account_number}`; live region + card update, reload persists; non-list bank prefill (`Lainnya`/Bank Jago); 400/401/network copy and typed-value retention via injected responses; pending farm renders status card with no control; vue-tsc exit 0. Evidence: `.playwright-mcp/us123-kebun-390-form.png`, `us123-kebun-1440-card.png`, `us123-kebun-1440-dialog.png`. Empty-record card and suspended/terminated states code-verified only (no seeded open farm without bank). Server accepts over-length: direct POST with 120-char holder and 40-digit account returned 200 (no server cap).*
- [x] T-123.3 [backend] Reject invalid payment-details bodies with a 400 on both
  `POST /vendor/sellers/:id/payment-details` and
  `POST /admin/sellers/:id/payment-details`, so the 100/100/30 caps hold when
  the client is bypassed (owner approved 2026-12-04; T-123.2 found a 120-char
  `holder_name` and a 40-digit `account_number` stored with 200). Add a Zod
  validator as middleware on both matchers in
  `packages/api/src/api/middlewares.ts:660-673`, **before** `encryptPiiBody` so
  it sees plaintext and encryption still applies. No Mercur code changes and no
  route path change, so no codegen. The frontend already blocks and explains
  these cases (AC2), so the server message need not be user-facing.
  AC1: `holder_name` and `bank_name` are required after trim, max 100;
  `account_number` is required, digits only, max 30. Each violation on either
  route returns 400 and stores nothing. AC2: A valid body behaves exactly as
  today: 200, `encryptPiiBody` still encrypts, same response shape. AC3:
  Mercur's other fields (`country_code`, `iban`, `bic`, `routing_number`,
  `additional_data`) do not break either route. AC4: Integration specs cover a
  valid payload and every invalid case (missing, blank, over-length, non-digit
  account) for vendor and admin; run the changed spec and the full sharded
  suite before handoff.
  *built: `packages/api/src/api/utils/seller-payment-details.ts` (shared Zod schema; passes Mercur's other fields explicitly), applied in `packages/api/src/api/middlewares.ts` before `encryptPiiBody` on both payment-details matchers. Spec `packages/api/integration-tests/http/vendor-seller-scope.spec.ts`: 8/8 pass, `bun x tsc --noEmit -p .` exit 0. Full sharded suite not completed in session (default-concurrency run killed at 137; sequential run still in progress), so AC4 is only partially verified.*
- [x] T-123.4 [qa] Verify the server-side caps against the running API with
  curl or the integration harness, not browser-only checks:
  `POST /vendor/sellers/:id/payment-details` (member token + `x-seller-id`) and
  `POST /admin/sellers/:id/payment-details` (admin token). AC1: each invalid
  case returns 400 and leaves the stored row unchanged: missing field, blank,
  101-char `holder_name`, 101-char `bank_name`, non-digit `account_number`,
  31-digit `account_number`. AC2: a valid body returns 200 with the same
  response shape, and the stored `holder_name` and `account_number` still start
  `enc:v1:`. AC3: Mercur's extra fields (`country_code`, `iban`, `bic`,
  `routing_number`, `additional_data`) pass with 200. AC4: the `/akun/kebun`
  bank flow still saves and shows the new values. Nothing is stored on a 400.
  Also complete the full sharded suite T-123.3 could not run, on free Postgres
  ports (5433 is dev, 5434 was in use) and a concurrency the host survives, or
  report the environment blocker with the exact commands and output.
  *qa PASS 2026-12-04: live curl on `POST /vendor/sellers/:id/payment-details` (member token + `x-seller-id`, `sel_01M8VAR8C8M62J7T0ZTVSKYEND`) 10/10 invalid cases → 400 with the stored row unchanged (read back after each call), valid + Mercur extras → 200, same `{seller:{payment_details}}` shape, DB row `holder_name`/`account_number` both `enc:v1:`. Admin route invalid/valid matrix (10 invalid + valid + extras + `enc:v1:`) covered by `vendor-seller-scope.spec.ts` 8/8; direct admin curl is blocked because `admin@koi.dev` / `supersecret` returns "Invalid email or password" (env override), so the harness was used as the task allows. Full sharded suite was already run and verified: 20+19+19 suites, 180+171+173 = 524 tests, `ALL_DONE EXIT:0` (`/tmp/koi-full-suite.log`, `/tmp/koi-shard-1..3.log`); changed spec 8/8 (`/tmp/qa-t1234-spec.log`). `/akun/kebun` saves and the card updates at 390 and 1440 and persists on reload; native 3003 save is blocked by `VENDOR_CORS` (allows only 3001), so the save was verified with browser-side response-header injection (same workaround as T-123.2). Values restored to BCA/1234567890/Sakura Koi Farm. `/store/sellers` and `/store/sellers/:id` with `fields=+payment_details` return no `payment_details` (checked `has("payment_details")` false). Screenshots `.playwright-mcp/page-2026-12-04T07-29-47-541Z.png`, `.playwright-mcp/page-2026-12-04T07-30-17-529Z.png`, `.playwright-mcp/page-2026-12-04T07-31-29-309Z.png`.*

**Server-side validation and acceptance (2026-12-04, `done`):** Mercur's route
did not enforce the 100/100/30 caps on the server; T-123.2 proved it stored a
120-char `holder_name` and a 40-digit `account_number` with a 200, so the
client-side rules were the only guard. T-123.3 added the validator on both
payment-details routes, middleware before `encryptPiiBody`, and its spec passes
8/8. T-123.4 verified the live caps: vendor 10/10 invalid cases return 400 with
the stored row unchanged, a valid body with Mercur's extras returns 200 with
`holder_name` and `account_number` still `enc:v1:`, the admin matrix passes
8/8 through the harness, and `/store/sellers*` returns no `payment_details`.
The full suite passed in 3 shards: 20/19/19 suites, 524 tests, `ALL_DONE EXIT:0`.

AC1-AC8: AC1-AC4, AC6 and AC7 are proven in the browser by T-123.2 (card,
prefill, typed three-field call, success/failure/401 copy, keyboard, focus,
labels, `farm.refresh()`, 390/1440). AC5 by T-123.2 and T-123.4 (only the
farmer's own record, no public route leaks bank details, admin stays masked).
AC8's pending state is browser-verified; its suspended and terminated cards, and
AC1's empty-record card, are code-verified only because the shared DB has no
such farm. Data-gated, not failing.

Caveats, non-blocking: (1) local `.env` `VENDOR_CORS` allows only
`http://localhost:3001`, so a native save on 3003 is blocked by CORS; qa used
browser-side response-header injection, and the Caddy origin is allowed. The
owner can fix it with `bun run koi env:edit --local set VENDOR_CORS ...`.
(2) `docs/process/flow.md:142` lists an admin password that no longer works, so
the admin route was verified through the integration harness, not a direct
admin curl.
The mockup's "Ajukan perubahan"
and "Perubahan rekening diverifikasi admin" copy is not built: the route saves
directly and the story makes no admin-verification claim (mvp-Q75).

### US-124 `/akun/pengaturan` uses its desktop width - `done`
As a **customer**, I want the settings page to use the space it has, so that the
form is easy to scan and the cards do not leave an empty half.
*(New scope, owner 2026-12-03. `apps/storefront-nuxt` only. T-124.1 is layout
only: no change to dirty tracking, disabled states, validation messages or the
reset-password flow. T-124.3 (owner 2026-12-04) separately fixes the
reset-password bug T-124.2 found. Mockups:
`v5-revamp-akun/html/10-pengaturan.html` (desktop) and
`33-pengaturan-mobile.html` (390).)*

- AC1: At 1440 px the profile card and the Keamanan card fill the content
  column (about 936 px: 232 px sidebar + 48 px gap in a 1216 px container). The
  profile form drops the `max-w-xl` cap. At `md` and wider the form is a grid of
  a fixed avatar column and a fields column that takes the rest: the avatar sits
  beside the fields, not above them. In the fields column, Nama depan and Nama
  belakang are two equal columns, and WhatsApp and the Email block are two equal
  columns. Each control's right edge stays within the card's inner padding.
  (The mockup caps its main column at 720 px; the owner's 2026-12-03 request is
  to use the available column instead.)
- AC2: At 390 px the page is one column: the avatar is above the fields, Nama
  depan and Nama belakang sit side by side (as in the mobile mockup), WhatsApp
  and Email stack, and the Keamanan button is full width.
  `document.documentElement.scrollWidth` is not greater than the viewport width
  (no horizontal scroll).
- AC3: At `md` and wider the Keamanan card puts its text block (heading, "Kata
  sandi", explanation) on the left and "Kirim tautan ganti sandi" on the right
  of the same row, vertically centered, with the status message below the row.
  At 390 px they stack and the button is full width.
- AC4: The action row is right-aligned at `md` and wider: "Simpan perubahan" is
  the rightmost control and "Batal" sits to its left. At 390 px both buttons are
  full width, in the current order (Save then Batal). Every button and every
  input is at least 44 px high.
- AC5: No form behaviour changes. Dirty tracking still enables Save and Batal
  only when a value changes; Save is disabled while saving; validation messages
  appear on blur and on submit as today; Cancel restores the saved values; the
  reset-password request and its success and error messages are unchanged. The
  change in `app/pages/akun/pengaturan/index.vue` is template and class only;
  the `<script setup>` logic is not rewritten.
- AC6: The rendered page matches the in-scope parts of the mockups: section
  order Profil then Keamanan, two-column name row at 390, right-aligned action
  row at desktop, full-width actions at 390, the same card radius and border,
  and readable contrast (WCAG AA). The mockup's Notifikasi WhatsApp, Ganti foto,
  Kota, Google and Perangkat aktif blocks are not added (Epic 11 rules). No new
  dependency and no new shared component.
- [x] T-124.1 [storefront] Restructure the profile card (avatar column plus
  fields, no width cap), the Keamanan row and the action row; keep the script
  logic and every state unchanged (AC1-AC6) - *built: `apps/storefront-nuxt/app/pages/akun/pengaturan/index.vue:153-270`
  (avatar + fields grid, no `max-w-xl`; Keamanan text/button row; right-aligned
  actions; `<script setup>` unchanged)*
- [x] T-124.2 [qa] Render-check `/akun/pengaturan` at 390 and 1440 against both
  mockups: widths, alignment, no horizontal scroll, 44 px targets, visible
  focus, contrast, and dirty/disabled/validation/reset behaviour (AC1-AC6) -
  *qa PASS 2026-12-04: AC1-AC6 pass. 1440: both cards 900 px in the 1180 px
  content column, no `max-w-xl`, avatar beside fields, 380/380 name and
  378/378 WhatsApp/Email columns, Save right of Batal. 390: `scrollWidth` 390 =
  viewport, single column, 157/157 names, stacked WhatsApp/Email, full-width
  actions, 44 px buttons / 48 px inputs, 4 px focus ring. Dirty/disabled,
  blur+submit validation, Cancel restore, save POST all verified. Screenshots
  `.playwright-mcp/us124-pengaturan-1440.png` and
  `.playwright-mcp/us124-pengaturan-390.png`. Pre-existing bugs, not caused by
  the layout change: reset-password 201 shown as an error, and status-message
  contrast below 4.5:1.*
- [x] T-124.3 [frontend] Treat a 201 from
  `POST /auth/customer/emailpass/reset-password` as sent. It returns 201 with
  `content-type: text/plain` and body `Created`, but
  `app/pages/akun/pengaturan/index.vue:107-118` catches and sets `resetFailed`,
  so the page shows "Gagal mengirim tautan. Coba lagi sebentar lagi." today
  (pre-existing, found by T-124.2, unchanged by T-124.1). Only this page and
  this flow; keep the sending/disabled state and the layout as they are.
  AC1: a 201 shows "Tautan ganti sandi dikirim ke <email>." and not the failure
  copy. AC2: a real 4xx, 5xx or network failure still shows "Gagal mengirim
  tautan. Coba lagi sebentar lagi." AC3: the sending/disabled state and layout
  are unchanged, no copy beyond AC1 changes, and no new dependency is added.
  AC4: use the typed client; if it cannot handle a non-JSON 201, document the
  minimal handling (status and content-type check) and use raw `fetch` only
  with that justification.
  *built: `apps/storefront-nuxt/app/pages/akun/pengaturan/index.vue:101-124`
  sends `Accept: text/plain` so the typed client returns the raw `Response`
  instead of failing to parse "Created"; `response.ok` then treats the 201 as
  sent. `bunx vue-tsc --noEmit` clean. Browser 390 + 1440: real click →
  network 201 and "Tautan ganti sandi dikirim ke budi@koi.dev."; injected
  400/500/abort → failure copy; during the request the button is disabled and
  reads "Mengirim…". Screenshots
  `.playwright-mcp/page-2026-12-04T04-18-43-744Z.png` (1440) and
  `.playwright-mcp/page-2026-12-04T04-18-34-012Z.png` (390).*
- [x] T-124.4 [qa] Verify T-124.3 at 390 and 1440: a real send shows the
  success copy with the account email, an injected 4xx, 5xx and a network
  failure each show the failure copy, and the sending state and layout are
  unchanged; regression-check dirty, disabled and validation states (AC1-AC4) -
  *qa PASS 2026-12-04: AC1-AC4 pass at 390 and 1440. Real click -> POST
  `/auth/customer/emailpass/reset-password` 201, `content-type: text/plain;
  charset=utf-8`, body `Created`, status "Tautan ganti sandi dikirim ke
  budi@koi.dev." and no failure copy; injected 400, 500 and aborted request each
  show "Gagal mengirim tautan. Coba lagi sebentar lagi." with the success copy
  absent. Sending state "Mengirim…" and disabled while in flight, then back to
  "Kirim tautan ganti sandi". Layout unchanged (1440 cards 900 px, 56/770 form
  grid, 380/380 name row, button 44 px; 390 `scrollWidth` 390 = viewport, single
  column, 157/157 names, full-width 324 px buttons) and no console/hydration
  errors or bad text beyond the injected 4xx/5xx/network errors. Dirty enables
  Save/Batal, Cancel restores and re-disables both, blur and submit validation
  messages appear, phone invalid message appears. `bunx vue-tsc --noEmit`
  exit 0. Screenshots `.playwright-mcp/page-2026-12-04T04-19-50-164Z.png` (1440)
  and `.playwright-mcp/page-2026-12-04T04-20-20-449Z.png` (390).*
- [x] T-124.5 [frontend] Darken the two status-message pairs on
  `/akun/pengaturan` only, so 14 px normal text reaches at least 4.5:1 in light
  and dark mode: `bg-success-soft text-success` (3.32:1) and
  `bg-live-soft text-live` (4.41:1) at
  `apps/storefront-nuxt/app/pages/akun/pengaturan/index.vue:213-214,265-266`.
  Use page-local classes or a page-local pair; do not change the shared
  success/live tokens globally or any other page. AC1: both messages measure at
  least 4.5:1 in light and dark mode, with the tool and the measured values in
  the handoff. AC2: success and failure stay distinguishable (a hue difference,
  not lightness alone). AC3: layout, copy and behaviour are unchanged, no new
  dependency, and 390 and 1440 still render as T-124.2 accepted.
  *built 2026-12-04: page-local `statusClass` in index.vue keeps the soft
  backgrounds and darkens only the text: `#047857` on `#d1fae5` = 4.84:1 and
  `#b91c1c` on `#fef2f2` = 5.91:1 (computed styles read with Playwright at 390
  and 1440, both messages). The app has no dark mode (no `prefers-color-scheme`,
  dark class or theme switch in app/, nuxt.config.ts or `@sementaraid/vue`), so
  light mode is the only mode. Green vs red keeps the pair distinct by hue,
  390 `scrollWidth` 390 with no overflow, no layout or copy change,
  `bunx vue-tsc --noEmit` exit 0.*
- [x] T-124.6 [qa] Re-verify contrast and the reset/save flows at 390 and 1440:
  measure both messages in light and dark mode (at least 4.5:1), confirm the
  pairs still read as success vs failure, and regression-check the
  reset-password success and failure copy, Save/Batal dirty and disabled
  states, validation and Cancel (AC6; AC5 via T-124.3)
  *qa PASS 2026-12-04: at 390 and 1440, `p[role="status"]` 14 px normal -
  success `rgb(4,120,87)` on `rgb(209,250,229)` = 4.84:1, failure
  `rgb(185,28,28)` on `rgb(254,242,242)` = 5.91:1 (hues 162.9 vs 0 deg,
  distinct by hue). No dark mode: no `prefers-color-scheme`, dark class or
  `data-theme` in app, `nuxt.config.ts` or `@sementaraid/vue` CSS; an emulated
  dark render is identical. Real reset 201 + Mailpit email and success copy;
  injected 500 on reset and on `POST /store/customers/me` shows the failure
  copies; save success, dirty/disabled, blur+submit validation and Cancel
  restore pass. 390 `scrollWidth` 390, cards 358, buttons 324x44; 1440 cards
  900, form 56/770, names 380/380. Clean loads at 390 and 1440: no console
  errors or bad text (one non-reproducible account-menu hydration warning on
  an emulated-dark reload; 10/10 later loads clean). `bunx vue-tsc --noEmit`
  exit 0; no test script in the workspace. Screenshots
  `.playwright-mcp/t124-6-390-reset-success.png`,
  `t124-6-1440-reset-success.png`, `t124-6-1440-reset-failure.png`,
  `t124-6-1440-save-success.png`, `t124-6-1440-save-failure.png`,
  `t124-6-1440-validation.png`, `t124-6-390-clean.png`.*

**Follow-up (owner 2026-12-04):** T-124.3 and T-124.4 fix the pre-existing
reset-password bug T-124.2 found. AC5's "the reset-password request and its
success and error messages are unchanged" was written about the T-124.1 layout
change and does not cover this bug. T-124.3 passes and T-124.4 re-verified it on
2026-12-04.

**Acceptance (2026-12-04, `done`):** AC1/AC3/AC4 by T-124.2, re-measured by
T-124.6: 1440 cards 900 px in a 1180 px container (the cards fill the column
left after the 232 px sidebar and 48 px gap), form 56/770, avatar beside fields,
names 380/380, WhatsApp/Email 378/378, Save rightmost with Batal left, Keamanan
text left and button right; 390 one column, names 157/157, full-width 324x44
actions, every control at least 44 px. AC2 by T-124.2/T-124.6: 390 `scrollWidth` 390, no
horizontal scroll. AC5 by T-124.4/T-124.6: dirty and disabled states, blur and
submit validation, Cancel restore, save success and failure; the only script
change is T-124.3's `Accept: text/plain` reset handling (owner 2026-12-04). AC6
by T-124.2 for the mockup match and T-124.5/T-124.6 for contrast: success
`rgb(4,120,87)` on `rgb(209,250,229)` = 4.84:1, failure `rgb(185,28,28)` on
`rgb(254,242,242)` = 5.91:1, hues 162.9 deg vs 0 deg. The app has no dark mode
(no `prefers-color-scheme`, dark class or theme switch in the app,
`nuxt.config.ts` or `@sementaraid/vue`), and an emulated dark render is
identical, so there is no dark variant to check. Only `statusClass` at
`index.vue:62-63` changed; `main.css` tokens and `packages/ui` are untouched and
no dependency was added. The Unplanned contrast entry is resolved by T-124.5.
Evidence: `.playwright-mcp/us124-pengaturan-1440.png`,
`us124-pengaturan-390.png`, `t124-6-1440-reset-success.png`,
`t124-6-1440-reset-failure.png`, `t124-6-1440-save-success.png`,
`t124-6-1440-save-failure.png`, `t124-6-1440-validation.png`,
`t124-6-390-clean.png`, `t124-6-390-reset-success.png`.

---

## Unplanned

Fixes and small changes made during this release that aren't in the plan.

**Chore (owner-approved 2026-12-02, found while verifying US-115):** four
unused symbols removed from `packages/api`: the `ContainerRegistrationKeys`
import in `src/api/store/lots/[id]/route.ts:1`, the `MedusaContainer` import in
`src/workflows/steps/strike.ts:2`, and the unused `cancellable` bindings in
`src/workflows/cancel-lot.ts:44` and `src/workflows/cancel-auction.ts:33` (the
steps still run). Checks: `cd packages/api && bun run test:unit` to 9/9 suites,
47/47 tests pass. `bunx tsc --noEmit` clean. `cd apps/vendor && bun run build`
Now passes the tsc stage but then fails on a Rollup i18next resolution error in
the Mercur vendor panel's Vite build. That panel is unused (D-004) and no
longer in the build path (env-tooling `build` uses turbo `--only`), so it is a
known limitation with no action.

**Unplanned behavior (no story, US-109 acceptance 2026-11-26, non-blocking):**
the API accepts a re-upload while a proof is still `pending`
(`getProofUploadableLotStep` in `packages/api/src/workflows/steps/lot.ts:164-194`
checks the winner and the `won` status only. The storefront hides the control at
`PaymentProof.tsx:100-117`). D-077 requires a re-upload after a rejection but
does not forbid one while pending. The new upload replaces the file and resets
`uploaded_at`. If the owner wants it refused, add a 409 in that guard and a spec
case in `lot-payment-proof.spec.ts`.

**Observations (US-110 acceptance 2026-11-26, non-blocking):** (1) the
`Pembayaran ke farm` table is `72rem` wide, so its last column needs horizontal
scroll at 1440. The page itself does not overflow. (2) `paid_at` is the server's
recording time, not an admin-typed bank date. AC4's recorded transfer date is
that timestamp. If the owner wants the bank's own date typed, that is a new rule
and needs a decision. (3) admin-koi has no cancelled/refunded tab in the payout
queue. A cancelled payout is reachable only with `?status=cancelled`. The
data-gated browser rows are in T-110.8.

**Pending (no story, US-101 acceptance 2026-11-25):** the won-lot detail fetch
uses `limit: 100` (`apps/storefront-koi/src/components/sections/AccountPage/BidSayaPage.tsx:101`)
while the `my-bids` route has no pagination, so a customer with more than 100 won
lots gets the older cards without their detail (no actions, timeline or claim
block). Only matters above 100 won lots. Add pagination or a narrower detail
request when the won list can grow.

**Pending cleanup (no story):** `apps/admin-koi/src/app/layout.tsx` has a
formatting-only diff (import order, a split `robots` object) that isn't part of
any story. Revert it when the owner approves. The classifier blocked the attempt.

**Resolved at US-111 acceptance (2026-11-26):** the once-per-auction join copy
is gone. `apps/storefront-koi/src/lib/helpers/lot-rules.ts:43-48` reads "Berlaku
untuk lot ini saja" and
`apps/storefront-koi/src/components/sections/AuctionsPage/components/GuideStrip.tsx:16-28`
says the join fee is paid per lot, matching the backend. A grep for "sekali per
lelang", "satu biaya ikut per lelang" and "Satu biaya untuk semua lot" hits only
the banned-phrase assertions in `lot-rules.test.ts:26,96`.

**Pending cleanup (revisit with US-096 follow-up, no story):** qa flagged a
double cast in `apps/storefront-koi/src/lib/data/lots.ts:53-61` (`as never` on
the `sdk.store.lots.query` argument, then `as unknown as Promise<StoreLotsPage>`
on the result). It works and is non-blocking. Replace it with the route's real
query/response types so a backend field change still surfaces as a type error.
Not needed before shipping.

**Pending backend cleanup (US-106 acceptance 2026-11-25, no story):** the seeds
store a text marker in `auction.live_stream_url` for idempotency instead of a
real URL, so no seeded auction exercises the lot page's live link:
`packages/api/src/scripts/seed-lots.ts:26,92,195` (`SEED_AUCTION_MARKER =
"Seed - Lelang Minggu Ini"`) and `packages/api/src/scripts/seed-test-auction.ts:34,82,176`
(`TEST_AUCTION_MARKER = "UJI QA · jangan dipakai"`). Code-only fix: key
idempotency on data that is not user-facing (or look the row up by title and
start time) and seed a valid YouTube/Instagram sample URL, so the helper accepts
it (`apps/storefront-koi/src/lib/helpers/live-stream-url.test.ts:33` already
asserts the current markers are rejected). Do not reseed: rows already in the
shared database keep the marker until the owner approves a one-row
`live_stream_url` update. T-106.4 waits on that update.

**Pending storefront cleanup (US-106 acceptance 2026-11-25, no story):**
`apps/storefront-koi/src/components/cells/LiveBand/LiveBand.tsx` and
`apps/storefront-koi/src/const/live.ts` are dead after the live room was
removed: `LiveBand` is only re-exported at `src/components/cells/index.ts:19`,
and `LIVE_TINT` is used only inside `LiveBand.tsx:4,25`. No page or section
imports either. Delete both files and the re-export when the next storefront
task touches `cells/index.ts`.

### US-094 Shared tab, separator and scroll-area orientation variants - `done (evidence: packages/ui/src/primitives/tabs.tsx:17,26,60,63; separator.tsx:14; scroll-area.tsx:38; grep -rn 'data-horizontal\|data-vertical' packages/ui/src apps/*/src → 0 matches; /klaim tab list 264×36 horizontal with the panel below, /saldo/topup 272×36, /katalog line underline 2 px on the selected tab, lot-sheet separator 383×1; packages/ui + storefront-koi + admin-koi tsc clean; storefront check 202/202; admin-koi check 36/36)`
Found by qa while verifying US-055: the `/klaim` tab strip rendered as a
vertical column.
- AC1: A `@koi/ui` `Tabs`, `Separator` and `ScrollArea` bar lays out per its
  `orientation` prop in both Koi apps.
- [x] T-094.1 [ui] Replace the attribute-presence variant classes with
  `data-[orientation=…]` / `group-data-[orientation=…]` so they match the DOM.

**Root cause (verified - do not re-introduce):** `@base-ui/react` 1.9.0 emits
only `data-orientation="horizontal"|"vertical"` (plus the Tailwind group variant
on the parent), never the bare `data-horizontal` / `data-vertical` attributes
that Tailwind's attribute-presence variants (`data-horizontal:`, `data-vertical:`,
`group-data-horizontal/…`) target. Those classes never matched, so the tab list
kept `flex-col` and the separator/scrollbar lost their size. Always write
`data-[orientation=horizontal]:` (and `group-data-[orientation=horizontal]/tabs:`)
in `@koi/ui`.

### US-122 Koi app type checks pass again - `todo`
Chore, outside any plan rule. Reported by the env-tooling builder on
2026-12-02 (owner, 2026-12-02: give it its own task). Not caused by
env-tooling. Not re-run by the product-owner.
- AC1: `cd apps/storefront-koi && bun run check` passes tsc, so its tests and
  lint run again.
- AC2: `cd apps/storefront-nuxt && bun run tsc` exits 0.
- [ ] T-122.1 [frontend] Fix TS2345 at
  `apps/storefront-koi/src/lib/data/sold-lots.ts(43,36)`: the
  `sdk.vendor.soldLots.query` argument is missing `status`. Check:
  `bun run check` in storefront-koi (AC1).
- [ ] T-122.2 [frontend] `apps/storefront-nuxt` `bun run tsc` fails with
  `[Vue] Resolve plugin path failed: vue-router/volar/sfc-route-blocks ...
  Cannot find module` (dependency or environment, not app code). Find the
  cause. A new or changed dependency needs the owner's approval first (CLAUDE.md
  section 10). Check: `bun run tsc` in storefront-nuxt (AC2).

**Bug fixed (US-124 qa 2026-12-04, resolved by T-124.5):** on
`/akun/pengaturan`, "Data akun diperbarui." was 3.32:1 and the failure copy
4.41:1, below WCAG AA's 4.5:1 for normal text. T-124.1 did not change these
classes: `bg-success-soft text-success` and `bg-live-soft text-live` at
`apps/storefront-nuxt/app/pages/akun/pengaturan/index.vue:213-214,265-266`.
The owner approved a page-local fix on 2026-12-04, leaving the shared tokens and
other pages as they are. T-124.5 darkens only the text via `statusClass`
(`index.vue:62-63`); T-124.6 measured 4.84:1 and 5.91:1 and US-124 was accepted
the same day.

## Coverage matrix

Every plan section maps to at least one story. The product owner keeps this
table complete.

| Plan section | Stories |
|---|---|
| Users and roles | US-002, US-020, US-021, US-070 |
| Personal data protection (column encryption on top of disk, masked everywhere incl. admin, logged reveal, self-view, no phone between winner and farmer, farmer gets the winner's saved address, D-039, D-042, D-043, D-044 (superseded by D-068: no farmer bank to the winner), D-045, D-052, D-056, D-057, D-062 (Medusa address snapshots, drafted, pending approval)) | US-092 (T-092.1 to T-092.14, D-062 adds T-092.10 to T-092.14), US-020, US-021, US-010 to US-013, US-051, US-052, US-057, US-070, US-091, US-108 (removes the winner's bank reveal) |
| Orphan upload cleanup (owner follow-up) | US-093 |
| Becoming a farmer | US-020, US-021 |
| Store credit wallet: how credit moves (4 join, 5 submit/approve, D-020, D-031 to D-033, join per lot, D-070) | US-010, US-011, US-012, US-015, US-031, US-032, US-041, US-111 |
| Transaction types (`manual_topup`, `join_fee`, `listing_fee`, `adjustment`, `refund`. `join_fee` per lot, D-070) | US-012, US-041, US-031, US-013, US-060, US-091, US-111 |
| Wallet rules (integer, append-only, closed loop) | Epic 1 rules, US-010, US-013 |
| Refunds in the MVP (farmer or admin cancel, D-034, none on rejection or lowered fee, D-020, per join row, D-070, single-lot cancel D-076, claim and never-shipped refunds D-075) | US-060, US-091, US-031, US-111, US-110 |
| Fees and fee table (recomputed at submit, override cleared on rejection, D-032, join fee per lot, D-070) | US-014, US-030, US-031, US-032, US-041, US-111 |
| Lot lifecycle and statuses (incl. `cancelled`, D-035. A cancelled lot stays public as "Dibatalkan", D-050. Bidding ends when the timer ends, US-043 AC4. `won → paid` by an admin, D-068) | US-033, US-043, US-050, US-052, US-053, US-054, US-091, US-040, US-108 |
| Auction statuses (`pending_approval`, rejection back to `draft`, D-031) | US-030, US-031, US-032, US-033, US-060 |
| Claim statuses (D-027, D-038) | US-054, US-055, US-056, US-061 |
| Structure (20 lots, 1-7 days, approval, rejection, approval refused after start D-049, join while scheduled or live D-048, public statuses D-046, cancelled lot public D-050, join per lot D-070, joins made before it D-080) | US-015, US-030, US-032, US-040, US-041, US-091, US-111 |
| Koi details per lot (D-071: variety, size, age, sex, certificate, pond origin, breeder notes, YouTube video, formats D-081, filters, photo + video gallery) | US-105 (done 2026-11-25, populated paths data-gated in T-105.5, D-081), US-097 (AC13, AC14, AC16, AC17), US-098 (AC12, AC14) |
| Pricing per lot (OB, KB, first bid = OB, D-023) | US-030, US-042 |
| Bidding (incl. bid removal and its 500-char reason cap, D-024, D-036, D-063, masked bidders and full history, D-051) | US-042, US-044, US-072 |
| Extend (anti-sniping) | US-043, US-015, US-030 |
| Fair play (incl. shill-bidding table, D-028, D-037, ban check on join and bid lands with strikes, D-047) | US-041, US-042, US-059, US-071 |
| Closing and winners (no phone either way, D-052, farmer gets the winner's saved address, D-056, winner pays the company account, admin confirms, no farmer bank to the winner, D-068 supersedes D-044, transfer proof D-077, step dates, D-072) | US-050, US-051, US-108, US-109, US-112 |
| Farmer payout (D-069: price minus bank transfer fee, due on arrival proof or 3 days after shipped, an open claim holds it D-074, claim and never-shipped money D-075, fee typed per payout D-078) | US-110 |
| Winner doesn't pay (second bidder off-platform, D-026, the admin raises it from the overdue list, D-079) | US-058, US-059, US-108 (T-108.7) |
| Strikes (incl. ban check on join and bid, D-047, suspended farm finishes sold lots, D-054) | US-059, US-052 |
| Delivery (shipping to the winner's saved address, D-056, never marked delivered to stays `shipped`, D-053. Arrival photo/video, D-069. Dates, D-072) | US-030, US-052, US-053, US-110, US-112 |
| Dead-on-arrival claims (on-site notices D-025, auto-confirm D-027, payout held while open D-074, claim money D-075) | US-054, US-055, US-056, US-061, US-110 |
| Cancellations (farmer before start, admin once live, D-022, D-031, D-034, D-035, a cancelled lot stays public as "Dibatalkan", D-050, per-lot join refunds, D-070, single-lot cancel D-076) | US-060, US-091, US-040, US-111 |
| Key flows: approve auction (D-033) | US-031, US-032 |
| Key flows: place bid | US-042, US-043 |
| Key flows: close lots (a job every minute, winner and price saved at close) | US-050 |
| Key flows: join lot, confirm winner payment, payout due, claim money (D-068 to D-070, D-074, D-075, D-078) | US-111, US-108, US-110 |
| Open questions: owner actions (Qontak quote, Meta verification, D-029) | US-080 (T-080.2, T-080.5) |
| Ratings | US-057 |
| WhatsApp bot | US-080 to US-085 |
| Technical approach: frontends, shared UI | US-001, US-003 |
| v5 account revamp, Nuxt target (owner 2026-12-02; bank edit 2026-12-03): payout bank account edit, Pengaturan layout | US-123, US-124 |
| Key flows: live updates, bidding on the lot page (D-064, the separate live room is removed) | US-045, US-099, US-106 (US-046 built the removed room) |
| Build milestones 1-8 | Epics 0-8 |
| Design rules: user-facing error messages Indonesian, from the backend (D-055) | US-042 (follow-up), US-031, US-041. Every new task via the task-brief checklist |
| UI redesign phase 1 (owner 2026-11-24, in the MVP, scope B, **not yet in `plan.md`**, design review 01 + boards 02-15. New export 2026-11-25, `ui_ux/boards/` 00-14, gaps in `ui_ux/gap-analysis.md`) | US-095 (done). US-096 (done 2026-11-25). US-097 (done 2026-11-25, AC13/AC14/AC16/AC17 partly delivered with US-105, and the per-lot fee parts of AC13/AC14/AC18 with US-111). US-098 (done 2026-11-25, AC14 and the AC12 video half with US-105, T-098.6/T-098.8). US-101 (done 2026-11-25, AC6 and the data-gated parts of AC7 to AC9 in T-101.6). US-099 (done 2026-11-25, the ready join dialog, AC6 to AC7, AC9 to AC10 and the desktop pending state in T-099.9, per-lot fee wording with US-111), US-106 (done 2026-11-25, AC3's browser render data-gated in T-106.4), US-103 (done 2026-11-25, AC5 footer deferred to T-103.9, the dev on-screen brand value pending the owner's `.env`, review-dialog focus in T-103.10), US-100 (done 2026-11-25, the `paid`/`shipped`/`delivered` next-step lines are unit-test-only in T-100.5), US-107 (done 2026-11-25, AC6/AC7/AC9 and AC12's baseline reconciled with the accepted US-103 AC9/AC10, cart placement `mvp-Q74`, data-gated browser checks in the story's acceptance note). US-102 (done 2026-11-25, configured-bank copy buttons and a rejected row in T-102.10). US-104 parked (D-066). US-105 (done 2026-11-25, populated koi data paths data-gated in T-105.5, `mvp-Q73` answered by D-081). Brand and top-up estimate D-073. Footer redesign out of scope for now (US-103 AC5 deferred) |

## Out of scope for the MVP (from the plan)

Don't build these, and reject stories that need them: online payment gateway,
refunds (except on a cancel, D-034, D-076, and the approved-claim and never-shipped cases of D-075),
fixed-price marketplace and cart checkout,
escrow released by software (the manual company-account flow of D-068/D-069 is in scope), proxy bidding, buy-it-now, live video hosting,
withdrawals or transfers of credit, paying the winning price from saldo.

## Open questions

The plan doesn't answer these. Each one needs an owner decision before its story
is built. Record the answer here, in `plan.md`, and as a decision in `docs/product/decisions.md`.

| ID | Question | Blocks |
|---|---|---|
| mvp-Q1 | **Answered 2026-11-14 (D-008):** yes, the registration phone is the WhatsApp number, and it's required. *(Was: is the registration phone the bot's WhatsApp number, and is it required?)* | none (was US-002, US-080) |
| mvp-Q2 | **Answered 2026-11-14 (D-009):** an admin setting. *(Was: env var, admin setting or constant?)* | none (was US-011) |
| mvp-Q3 | **Answered 2026-11-14 (D-010):** a settings table. *(Was: settings table, or env/config?)* | none (was US-015) |
| mvp-Q4 | **Answered 2026-11-15 (D-020):** charged when the admin approves, at the final fee. Balance checked at submission (refused if short) and again at approval (fails if short). *(Was: is the listing fee charged at creation (draft) or at submission for approval? The plan says "creating one".)* | none (was US-031) |
| mvp-Q5 | **Answered 2026-11-15 (D-020):** moot. Nothing is charged before approval, so no refund is ever needed. The refund rule doesn't change. *(Was: if admin rejects an auction, or lowers its fee at approval after the listing fee was charged, is the difference refunded?)* | none (was US-031, US-032) |
| mvp-Q6 | **Answered 2026-11-15 (D-023):** the first bid may equal OB. Every later bid >= current + KB. *(Was: can the first bid equal OB, or must it be OB + KB?)* | none (was US-042) |
| mvp-Q7 | **Answered 2026-11-15 (D-025):** on-site only (Farmer area and admin-koi queue). WhatsApp claim template is a later idea (`docs/releases/README.md`). *(Was: WhatsApp, on-site only, or both?)* | none (was US-054) |
| mvp-Q8 | **Answered 2026-11-15 (D-026):** fully off-platform. The farmer reports non-payment. The lot is never reassigned. *(Was: does the platform record the second-bidder offer at all?)* | none (was US-058) |
| mvp-Q9 | **Answered 2026-11-15 (D-022):** a farmer may cancel only before the start (`draft` or `scheduled`). Once `live`, only the admin. Join-fee refunds on farmer cancel stay. Listing fee not refunded. *(Was: can a farmer cancel after bidding has started?)* | none (was US-060) |
| mvp-Q10 | **Answered 2026-11-15 (D-028):** per-farmer bidder table (bidder, bid count, lots bid on, wins, unpaid wins). Flag at >= 50% of bids on one farmer or >= 2 unpaid wins from that farmer. No automatic action. *(Was: fields and thresholds?)* | none (was US-071, now blocked by mvp-Q22) |
| mvp-Q11 | **Answered 2026-11-15 (D-024):** bid marked removed, never deleted. Price back to highest remaining bid or OB. Extend stays. *(Was: how is the price restored, does extend still apply?)* | none (was US-072, now blocked by mvp-Q21) |
| mvp-Q12 | **On hold - deliberately parked by the owner on 2026-11-20 ("hold for now"), re-confirmed 2026-11-20.** This is an owner hold, not an unanswered question waiting on research: nothing under Epic 7 may start, and **the MVP ships web-only unless the owner reverses this**. Earlier: **answered in part 2026-11-15 (D-029)** - stays with Qontak (not Meta Cloud API direct). **Remaining if ever lifted:** the owner's written Qontak quote (price, Bot + User tokens, webhook access, webhook retry/signature, rate limits, utility charging inside the window, onboarding time), tracked as T-080.5. *(Earlier: capability confirmed by T-080.1 research, 2026-11-14.)* No agent may pick up US-080 to US-085, US-090 or T-080.* until the owner lifts the hold. | US-080 to US-085, US-090 |
| mvp-Q13 | **Answered 2026-11-15 (D-021):** option (b). Rejection returns the auction to `draft` with a written reason the farmer sees. No new status. *(Was: add `rejected`, back to `draft`, or `cancelled`?)* | none (was US-032, US-033, see mvp-Q17) |
| mvp-Q14 | **Answered 2026-11-15 (D-027):** enum approved as proposed. Closed = `confirmed` or `rejected`. New rule: auto-confirm 3 days after `resolved` by the existing scheduled job. *(Was: what are the claim statuses, and which count as closed?)* | none (was US-054, US-055, US-056, US-061) |
| mvp-Q15 | **Answered 2026-11-14, verified at runtime in US-031** (`farmer-auctions.spec.ts:496`): option (a). The member token's `app_metadata` contains `customer_id`. *(Was: how does the listing-fee charge find the farmer's **customer** wallet? Wallets link to customers (`plan.md`, Custom modules), but farmer routes use a member token plus `x-seller-id` (D-003), and D-003 forbids a custom customer-to-seller link. Options: (a) read `customer_id` from the shared auth identity's `app_metadata` (D-003 says it holds both ids, whether a member token exposes it is not verified). (b) the create-auction call also sends the farmer's customer token. (c) charge on a separate step from the storefront under the customer token.)* | none (was US-031) |
| mvp-Q16 | **Answered 2026-11-15 (D-030, supersedes D-003's re-login bullet):** proposed text approved. *(Was: D-003 says re-login "after admin approves", but the code needs it right after registration.)* | none |
| mvp-Q17 | **Answered 2026-11-15 (D-031):** add `pending_approval`: `draft → pending_approval → scheduled → live → closed \| cancelled`. Submit moves `draft → pending_approval` (with the D-020 check). Rejection moves `pending_approval → draft` with a reason. The queue filters on `pending_approval`. Farmer cancel also allowed there. Supersedes D-021. *(Was: no state for "submitted, awaiting approval".)* | none (was US-031, US-032) |
| mvp-Q18 | **Answered 2026-11-15 (D-032):** fees recomputed at every submit (category's current fee x lots). An admin override is cleared on rejection and reapplied at approval if wanted. *(Was: which fees apply on resubmission, does an override survive rejection?)* | none (was US-031, US-032) |
| mvp-Q19 | **Answered 2026-11-15 (D-034):** option (a). An admin cancel refunds every participant's join fee, like a farmer cancel. Listing fee not refunded. Refund rule and out-of-scope line widened. *(Was: what does an admin cancel refund?)* | none (was US-091) |
| mvp-Q20 | **Answered 2026-11-15 (D-035):** option (a). Lot `open → cancelled`, admin only, reason saved, no winner. *(Was: no status for a cancelled lot.)* | none (was US-091) |
| mvp-Q21 | **Answered 2026-11-15 (D-036):** (1) option (a), only while the lot is `open`. After close, the fix is a lot cancel. (2) option (a), once every bid is removed, the next may equal OB. *(Was: removal after close, OB rule after removals.)* | none (was US-072) |
| mvp-Q22 | **Answered 2026-11-15 (D-037):** option (b), a farmer's non-payment report (US-058). Counts cover all time. *(Was: what is an unpaid win, which period?)* | none (was US-071) |
| mvp-Q23 | **Answered 2026-11-15 (D-038):** farmer accept moves the claim straight to `approved`. `accepted` dropped from the enum. Admin decides only disputes. 3-day clock starts at `approved` on both paths. *(Was: does an accepted claim need admin approval, when does the clock start?)* | none (was US-055, US-056) |
| mvp-Q24 | **Answered 2026-11-15 (D-033):** option (a). The payer's `customer_id` (from the member token, mvp-Q15) is saved on the auction at submit. Approval charges that wallet. A field on the auction, not a customer-to-seller link. D-003 holds. *(Was: how the admin-token approve step finds the farmer's wallet.)* | none (was US-031) |
| mvp-Q25 | **Answered 2026-11-15 (D-042):** admins see masked PII everywhere, admin-only routes and UI included. The full value only through an explicit reveal action logged with who, when, record and field. Covers KTP/NIK, bank account and phone. *(Was: how does an admin review PII that their screens now show masked? Options were (a) admins exempt, (b) masked plus a logged reveal, (c) masking only outside admin.)* | none (was US-021 AC1, US-092 T-092.2/T-092.5, US-070, US-091) |
| mvp-Q26 | **Answered 2026-11-15 (D-043):** column-level encryption for NIK, bank account and phone, on top of whole-disk/storage encryption. The existing wallet and top-up tables are included in US-092, not a follow-up. Existing plain values are migrated by a one-off script that encrypts in place, verifies and leaves no plaintext. US-010 to US-015 stay `done`. *(Was: whole-disk, column-level, or both, do the wallet/top-up tables need it now, and do accepted stories need a follow-up?)* | none (was US-092, US-010 to US-013) |
| mvp-Q27 | **Answered 2026-11-15 (D-044):** the winner sees the farmer's full bank account, but only for the lot they won, through the same logged reveal as D-042. A narrow exception to D-039, coordinated with D-040. *(Was: full account to pay, or a masked account with another payment path?)* | none (was US-051) |
| mvp-Q28 | **Answered 2026-11-15 (D-046):** option (b). `scheduled`, `live` and `closed` are public. A closed lot shows final price and sold/unsold, never who won. The "Selesai" tab stays. *(Was: which auction statuses are public on `/lelang` and the lot pages? Options were (a) `scheduled` + `live`, (b) also `closed`, (c) (b) for N days.)* | none (was US-040) |
| mvp-Q29 | **Answered 2026-11-15 (D-047):** option (a). US-041 ships without a ban check. US-059 T-059.1 adds it to join and bid. The ban clauses of US-041 AC4 and US-042 AC1 are delivered and verified by US-059. *(Was: banned customers vs. join, before bans exist.)* | none (was US-041) |
| mvp-Q30 | **Answered 2026-11-15 (D-048):** option (a). Joinable while the auction is `scheduled` or `live`, including while a lot runs past `end_at` on extends. Any other status to 409 `auction_not_joinable`. *(Was: when does an auction "end" for joining?)* | none (was US-041) |
| mvp-Q31 | **Answered 2026-11-15 (D-049):** option (b). Approval is refused when `start_at` is now or past (400 `start_passed`, nothing charged, stays `pending_approval`). The admin rejects it so the farmer picks new dates. Follow-up US-032 T-032.6, T-032.7. *(Was: approving an auction whose start time has already passed.)* | none |
| mvp-Q32 | **Answered 2026-11-15 (D-050):** option (b). A cancelled lot inside a public auction (`scheduled`, `live` or `closed`) stays visible on `/store/lots` and the lot page, labelled "Dibatalkan", with no price, no final price, no sold label, no winner and no bids. Delivered by US-040 T-040.1/2a/2b. US-091 only produces the cancelled lots. *(Was: is a cancelled lot (D-035) in a public auction shown or hidden?)* | none (was US-091) |
| mvp-Q33 | **Answered 2026-11-16 (D-051):** (1) option (b): first 3 letters of the first name + `***` + last 2 characters of the customer id, e.g. `Bud***x7`. No phone digits. Full name and id never leave the server. Same bidder, same mask within an auction. (2) option (c): full history with masked names on closed lots too. Supersedes D-046 in part (top row shows the winner's masked name, no winner id or `winner_*` field). Unblocks US-044. US-040 unchanged. *(Was: (1) What is the masked bidder format? The plan's example `Bud***23` keeps 3 letters of the first name plus 2 trailing characters, but doesn't say what the `23` is. Options: (a) first 3 letters of the first name + `***` + last 2 digits of the phone (`Bud***23`. Ties the mask to PII, D-039). (b) first 3 letters + `***` + last 2 characters of the customer id (stable, no PII). (c) existing `maskName` format `B*** S******` (already in `src/utils/mask.ts:27`, no suffix. Two "Budi"s look alike). (d) per-auction bidder number, e.g. `Bidder #12` (no name at all). (2) On a **closed** lot, is the bid history shown? D-046 forbids naming the winner, masked included. The top row of a history is the winner. Options: (a) hide the history on closed lots, show only final price and sold/unsold. (b) show the history but without the bidder column. (c) show it in full (would override D-046).)* | US-044 |
| mvp-Q34 | **Answered 2026-11-16 (D-052):** no phone in the MVP, either way. The winner sees the farmer's bank account (full, through D-044's logged reveal) and nothing else. The farmer sees the winner's name. No `wa.me` link (it needs the full number). The farmer's reveal of the winner's phone (D-044 confirmation) is dropped (T-051.3b dropped). Unblocks US-051 and US-053 T-053.2. The holder-name part was not answered to `mvp-Q39`. *(Was: how does the winner see the farmer's WhatsApp number (US-051 AC1)? Options (a) full through the logged reveal, (b) masked with a server-side wa.me redirect, (c) none in the MVP, and does "full bank account" include the holder name?)* | none (was US-051, US-053 T-053.2) |
| mvp-Q35 | **Answered 2026-11-16 (D-053):** option (a), nothing in the MVP. The lot stays `shipped`. No job, no setting. "Auto-confirm delivery after N days" is kept in `docs/releases/README.md`, Ideas not yet planned. *(Was: does a lot the winner never marks delivered need anything?)* | none (was US-053) |
| mvp-Q36 | **Answered 2026-11-16 (D-054):** option (a), yes: a farm suspended after approval may still mark its already-sold lots paid and shipped. It can't create auctions or lots. The paid/shipped routes skip `validateSellerOpenStep` and check ownership + status not `terminated` (`SellerStatus.TERMINATED` exists in Mercur 2.3.7). *(Was: may a suspended farmer finish already-won lots?)* | none (was US-052 T-052.1) |
| mvp-Q37 | **Answered 2026-11-16 (D-056):** option (a) with a logged reveal. The farmer ships to the winner's **default shipping address** (`customer_address.is_default_shipping = true`, at most one per customer in Medusa 2.21.2). Sold-lot row shows it masked: **city + province only**. `address_1`, `address_2` and `postal_code` are not sent (the `mask.ts` helpers keep leading/trailing chars, which leaks the house number, so none is used). Full address only through the farmer's logged reveal for their own sold lot (`pii_reveal_audit`, `record_type` `lot`, `field` `shipping_address`, one row per reveal). No default address to "Alamat belum diisi", no reveal (404, no row), and the winner's won-lot page prompts to add one (`/akun/alamat`). Relaxes D-052 for the address only. **no phone either way stands** (the customer's or the address's phone is never selected). Adds T-051.5 and tasks in US-051/US-052. *(Was: how does the farmer get the winner's delivery address with no phone? Options (a) the winner's default Medusa address (masked? full? reveal?), (b) the winner types an address on the won lot, (c) off-platform only.)* | none (was US-090 pilot readiness, added T-051.5, T-051.1b, T-051.2b, T-052.2) |
| mvp-Q38 | **Open (2026-11-16, non-blocking, US-085 is already blocked by mvp-Q12).** The plan's WhatsApp **Win** message ("sends the farmer's WhatsApp and bank details", US-085 AC1) conflicts with D-052 (no farmer phone to the winner) and D-044 (the full bank account only through the logged reveal). Options: (a) the win message sends a link to `/akun/menang` and the 1x24 h deadline only. (b) it sends the full bank account, the message itself counting as a logged reveal. (c) it sends the masked account plus the link. Recommend (a). | US-085 |
| mvp-Q39 | **Answered 2026-11-16 (D-057), in force since 2026-11-17 (D-059):** option (b), one reveal records both fields - the winner's reveal returns the full `account_number` **and** full `holder_name`, with **one** `pii_reveal_audit` row (`field: "bank_account"`, not one per field). D-059 ends the D-044 hold, so the rule is live: US-051 AC3, T-051.1a, T-051.3a (body enum `"bank_account"`, response `{ account_number, holder_name }`), T-051.2a. *(Was: does the reveal include the account-holder name? Options (a) number only, (b) number and holder name.)* | none (was US-051 T-051.3a, unparked 2026-11-17) |
| mvp-Q40 | **Open (2026-11-17, non-blocking).** The masked bidder name is derived at read time from the customer's current `first_name` + id, so a customer who renames themselves re-masks their own past bids on the next read. Options: (a) accept the derived mask - what T-044.1 builds. (b) snapshot the mask onto the `bid` row at placement time (new column + migration, stable forever). Recommend (a). *(Was: does the mask have to stay stable if a customer renames themselves?)* | none (was US-044 T-044.1) |
| mvp-Q41 | **Open (2026-11-17, non-blocking).** Lot-page polling interval for US-045: 2 s (recommended, T-045.1 uses it via `LOT_POLL_MS`) or 3/5 s. No decision or plan line records one. T-045.1 defines it in one place, so a change is one line. *(Was: how many seconds between lot-page polls?)* | none (was US-045 T-045.1) |
| mvp-Q42 | **Open (2026-11-17, non-blocking, option (a) is what T-046.2 ships).** "One lot at a time" in the live room means what? Options: (a) explicit selection only - the room stages the lot of the tightest `live` auction, `?lot=` stages another, and nothing else appears when it closes until reload. (b) (a) plus a "lot berikutnya" control. (c) auto-rotate to the next open lot when the staged one closes. Build choice is (a) until the owner says otherwise. (b)/(c) are frontend-only additions. *(Was: does the live room select or rotate lots?)* | none (T-046.2 builds (a)) |
| mvp-Q43 | **Answered 2026-11-17 (D-061):** a plain nullable `auction.live_stream_url` column (not a Mercur custom field), written by the farmer through `POST /vendor/auctions/:id/live-link` and by an admin through `POST /admin/auctions/:id/live-link`, in any status except `closed`/`cancelled`. Rendered as an outbound link, no iframe, no embedded player, no host check beyond the YouTube/Instagram allow-list. admin-koi exposes the write (T-046.5). Unblocks US-046 T-046.1. *(Was: who may set the farmer's live link, in which auction status, and is it stored as a column or a custom field?)* | none (was US-046 T-046.1) |
| mvp-Q44 | **Open (2026-11-17, non-blocking).** Can a winner file a second claim on the same lot? Shipped rule for US-054: one claim per lot whatever its status - unique index on `claim.lot_id` plus a 409. Nothing in US-054 reaches `rejected` (US-055 does). Options: (a) keep one-claim-per-lot (recommended). (b) allow a new claim after a rejection (US-055 drops the index, one-line migration). US-054's ACs hold either way. *(Was: is a claim repeatable?)* | none (was US-054 T-054.1) |
| mvp-Q45 | **Answered 2026-11-17 (D-060), option (b):** a farm suspended after approval may also accept or dispute a claim on its own sold lot - the D-054 exception (ownership + not `terminated`), not `validateSellerOpenStep`. `pending_approval`, a rejected registration and `terminated` still 403. Follow-up US-055 T-055.5 (the shipped spec case that asserts 403 for suspended changes to 200). *(Was: may a suspended farm accept or dispute a claim on its own sold lot?)* | none (was US-055 T-055.1a) |
| mvp-Q46 | **Open (2026-11-17, non-blocking).** AC2 requires the admin's written reason. The plan says nothing about the farmer's dispute carrying a note. Shipped: no farmer note (the admin judges from the video and the claim facts). Options: (a) no farmer note (what T-055.2 builds). (b) an optional farmer note, one nullable column shown in the admin row. *(Was: does a dispute carry the farmer's own note?)* | US-055 T-055.2 |
| mvp-Q47 | **Open (2026-11-17, non-blocking).** US-056 AC2 says "missing the 3 days, **or refusing an approved claim**", but D-038's enum has no `refused` state, so a refusal has nowhere to be recorded. Shipped: (a) no new state - a refusal not acted on is the 3-day miss, and T-056.3 flags `approved` older than 3 days. Options: (a) keep it (recommended, no column, so copy can change without a migration). (b) add a refusal state out of `approved` (new decision + enum change + migration, touches US-055's finality). *(Was: how is a farmer's explicit refusal of an approved claim recorded?)* Re-checked 2026-11-18 at US-051/US-052 acceptance: still open, non-blocking, touches neither story. | none (was US-056 T-056.3) |
| mvp-Q48 | **Open (2026-11-18, non-blocking).** US-057 AC1 says a winner may rate "once the lot is `shipped`". Does that mean exactly `shipped`, or `shipped` or later (delivered, claimed)? And the plan says "1-5 stars and a comment" - is the comment required? Shipped: shipped|delivered|claimed, comment optional and <=300 chars. Options: (a) what is built (recommended). (b) exactly `shipped` and a required comment. No migration either way. *(Was: when exactly may a winner rate, and is the comment required?)* | US-057 T-057.1 |
| mvp-Q49 | **Open (2026-11-18, non-blocking).** US-059 AC2 reads "2 active strikes = ban", i.e. automatic. Should a ban instead be an explicit admin action so a second strike never silently blocks an account? Shipped: automatic at the second active strike, using that strike's written reason, ban derived from `active_count` (no ban table). Note: `farmer_not_shipped` has no queue row in the MVP (no shipping deadline exists), so the route accepts it directly. Options: (a) automatic (built, recommended). (b) an explicit ban action (new table/route/UI). *(Was: is a ban automatic at the second strike or an explicit admin action?)* | US-059 T-059.1a |
| mvp-Q50 | **Open (2026-11-18, non-blocking).** When an admin cancels a `live` auction, what happens to its lots? Shipped (a): the auction's `open` lots are cancelled with the same reason - they cannot stay open under a cancelled auction because the close step needs a `live` auction, so they would hang forever. Lots already `won`/`unsold` keep their saved results. Options: (a) as built (recommended). (b) also hide already-closed lots / keep the auction page visible read-only. *(Was: what happens to the lots of an admin-cancelled live auction?)* | US-091 T-091.1b |
| mvp-Q51 | **Open (2026-11-18, non-blocking).** May an admin cancel an auction before it is `live`? AC2 and the plan give the admin only the live case. `draft`/`pending_approval`/`scheduled` stay the farmer's (US-060). Options: (a) `live` only (built, recommended). (b) also the pre-start statuses (one guard line + one spec case). *(Was: can an admin cancel a not-yet-live auction?)* | US-091 T-091.1b |
| mvp-Q52 | **Answered 2026-11-20 (D-063):** a bid-removal reason is required, non-blank and at most **500 characters**, the same cap as US-059's strike reason. Backend is landing it now in `packages/api/src/api/admin/bids/validators.ts` with a 501 to 400 / exactly 500 to accepted spec case (`bid-removal.spec.ts:453`). QA verifies the boundary. *(Was: what maximum length, if any, does a bid-removal reason have?)* | none (was US-072, qa's low bug) |
| mvp-Q53 | **Owner action, non-blocking (2026-11-20).** D-062 is built and verified in US-092 but marked drafted/pending in `docs/product/decisions.md`. The owner has not signed off its wording, and D-062 is not yet listed in `docs/releases/README.md`. Only the owner edits an approved decision. Options: (a) approve as written and add the README line. (b) the owner rewords the section. No code changes either way. *(Was: does the owner approve D-062's wording as written?)* | none |
| mvp-Q54 | **Answered 2026-11-20: D-044 goes on hold again, and stays on hold.** The owner re-confirmed the hold (D-044 text), so the winner sees no farmer contact at all. US-051's built reveal stays shipped and its status is unchanged. D-059's 2026-11-17 return is superseded. Nothing further is built on D-044/D-057 until the owner lifts the hold. *(Was: is D-044 in force or still on hold?)* | none |
| mvp-Q55 | **Answered 2026-11-25 (D-065), option (a):** the join fee stays the auction category's fee, charged once per auction and refunded on cancel (D-007, D-034). The design's per-lot, never-refunded Rp100.000 fee is not adopted. *(Was: once per auction or per lot?)* | none |
| mvp-Q56 | **Answered 2026-11-25 (D-065), option (a):** one extend window, `extend_window_minutes` (default 5). The design's 2-minute trigger with a 5-minute extension is not adopted. *(Was: one window or a split trigger and length?)* | none |
| mvp-Q57 | **Answered 2026-11-24 (D-064), option (b):** the lot page (`/lelang/<lot>`) is the only bidding surface. The separate live room (`/lelang/<lot>/live`, US-046) is removed and old links redirect to `/lelang/<lot>`. D-061's live link moves to the lot page. Bid rules (D-058, join fee, extend) are unchanged. Plan "Key flows" updated. US-106 unblocked and rescoped to removal + redirect. *(Was: keep the live room or merge it into the lot page?)* | none (was US-106) |
| mvp-Q58 | **Superseded 2026-11-25 by D-071 (koi fields return, formats in D-081).** Earlier: **answered 2026-11-25 (D-067):** no new koi fields in the MVP. A lot keeps title, description and photos. The storefront hides the spec rows and the variety/size/certificate filters and labels the category `Kategori`. US-105 parked. *(Was: which koi fields, required or optional, fixed lists or free text?)* | US-105 (parked) |
| mvp-Q59 | **Answered 2026-11-25 (D-066), option (a):** no watch list in the MVP. The heart, `Dipantau` tab and "Ingatkan saya" are dropped from the design. US-104 parked. *(Was: drop it, a watch list without alerts, or with reminders?)* | US-104 (parked) |
| mvp-Q60 | **Answered 2026-11-25 (D-073): Koi Auction House**, everywhere (US-103 AC6, T-103.7). *(Was:* Which brand name? The storefront defaults to "Indokoi" (`apps/storefront-koi/src/app/layout.tsx:14-15`), the design says "Koi Auction House", the docs say "Koi Store". US-103 AC6 reads `NEXT_PUBLIC_SITE_NAME` everywhere, so only the env value changes. Options: (a) Indokoi. (b) Koi Auction House. (c) another name.)* | none |
| mvp-Q61 | **Answered 2026-11-25 (D-073):** the top-up page says "biasanya kurang dari 60 menit" (US-102 AC6). *(Was:* The design promises "Top-up dicek admin, biasanya kurang dari 1 jam", its own review lists this as an unconfirmed assumption, and no decision commits to a time. Phase 1 uses neutral wording (US-099 AC3, US-102 AC6). Options: (a) keep neutral wording, (b) the owner commits to a stated check time and hours, recorded as a decision, then the copy adds it.)* | none |
| mvp-Q62 | **Open (2026-11-24, non-blocking).** *Re-read 2026-11-25: under D-068 the company account does hold the winning price until the farmer is paid, so `/rekber`'s claim is now close to true. The owner still reviews the exact copy, and the footer that links it is out of scope for now.* The info page `/rekber` says "Uang pembeli ditahan rumah lelang sampai ikan diterima hidup" (`apps/storefront-koi/src/const/info.ts:72-75`), which contradicts D-058 (the platform holds no money). `/pembayaran`, `/garansi` and `/karantina` were not reviewed and may also state rules the plan doesn't have. Options: (a) unpublish `/rekber` until beta escrow, and the owner reviews the other three. (b) the owner supplies corrected copy. US-103 AC5 removes links to `/rekber` either way. | none (US-103 AC5 unlinks it) |
| mvp-Q63 | **Open (2026-11-24, non-blocking).** Today every page re-reads the session, wallet and cart when it renders, so the header chip is as fresh as the page. A layout is not re-rendered on client navigation, so after US-107 the chip changes only when something refreshes it. US-107 AC7 covers the customer's own mutations and AC8 the pages that show the balance. Open: a balance change the customer didn't make (admin approves a top-up, US-012, admin adjustment, US-013, cancel refund, US-060/US-091) while they browse other pages. Options: (a) shown on the next full load, the next AC7 mutation or a visit to an AC8 page (US-107 builds this unless the owner picks b). (b) re-read the shell on every navigation, as today, which costs one session, wallet and cart read per navigation, the reads the layout move saves. | none (US-107 built a and is done 2026-11-25, b adds one task) |
| mvp-Q64 | **Open (2026-11-24, non-blocking).** What chrome do the auth pages show once the shell is in the layouts? US-107 AC3 keeps today's (full header, breadcrumb, footer, bottom nav). Options: (a) keep it. (b) a brand-only header with no footer and no bottom nav, so the form stands alone. Not-found keeps the full chrome either way. | none (US-107 AC3 built a and is done 2026-11-25, b reopens AC3) |
| mvp-Q65 | **Open (2026-11-24, non-blocking).** "No layout shift on load" is tested in US-107 AC11 as: header, bottom nav and footer don't move, and the page's cumulative layout shift is at most 0.1 (the Web Vitals "good" threshold). Options: (a) that. (b) strictly zero shift on every route, which may need fixed image and text heights the content doesn't have today. | none (US-107 AC11 tested a and is done 2026-11-25, b reopens AC11) |
| - (payment model) | **Superseded 2026-11-25 by D-068 and D-069** (winner pays the company account, admin confirms and pays the farmer). Earlier: **answered 2026-11-17 (D-058):** the MVP pays off-platform - the winner pays the farmer directly within 1x24 h, the farmer marks the lot paid (`won → paid`) then ships. The platform holds and pays out no money. Xendit escrow stays the planned beta direction, out of MVP scope. Un-parks US-056, US-058, US-059's payment strike and T-052.4. Restores D-044/D-057 through D-059. *(Was: does the MVP pay in-app (Xendit escrow or wallet escrow), or off-platform?)* | none (was US-052 T-052.4, US-056, US-058, US-059) |
| mvp-Q66 | **Answered 2026-11-25 (D-074), option (a):** the farmer payout is held while a claim is open. The winner's "arrived healthy" photo makes it due only after the 4-hour claim window passes with no claim, and does not end the claim right. *(Was: payout while a claim is open, claim window vs the arrival photo.)* | none (was US-110 T-110.1, T-110.2) |
| mvp-Q67 | **Answered 2026-11-25 (D-075), option (a):** an approved refund claim is refunded by an admin from the company account and the farmer is unpaid for that lot. An approved replacement pays the farmer once the replacement arrives healthy. A paid lot the farmer never ships is refunded by an admin. All three are recorded manual transfers. *(Was: money on an approved refund or replacement claim, and on a paid lot the farmer never ships.)* | none (was US-110, US-056) |
| mvp-Q68 | **Answered 2026-11-25 (D-076), option (a):** an admin cancel of one open lot refunds every join fee paid on that lot, one `refund` per join row. *(Was: does a single-lot cancel refund that lot's join fees?)* | none (was US-111 T-111.4) |
| mvp-Q69 | **Answered 2026-11-25 (D-077), option (a):** the winner uploads one transfer proof image. The admin confirms or rejects with a written reason. A rejected proof alone gives no strike, the 1x24 h deadline still does. *(Was: does the winner upload a transfer proof?)* | none (was US-109) |
| mvp-Q70 | **Answered 2026-11-25 (D-078), option (a):** the admin types the actual bank transfer fee (whole rupiah, 0 or more) when recording each payout. No global setting. *(Was: what amount, and who enters it?)* | none (was US-110 T-110.3) |
| mvp-Q71 | **Answered 2026-11-25 (D-079), option (a):** admin-koi flags `won` lots past 1x24 h with no confirmed payment and the admin gives the strike there. The farmer's non-payment report route is removed. D-026's second-bidder offer stays. *(Was: who raises a winner's non-payment?)* | none (was US-108 T-108.7, US-058) |
| mvp-Q72 | **Answered 2026-11-25 (D-080), option (a):** customers who joined under the per-auction rule keep access to every lot of that auction until it closes. The per-lot rule applies to auctions approved after US-111 ships. No refund, no extra charge. *(Was: how are joins made per auction handled?)* | none (was US-111) |
| mvp-Q73 | **Answered 2026-11-25 (D-081), option (a):** variety (fixed list plus `Lainnya`) and size (whole cm) required. Age a fixed list Tosai to Gosai+. Sex Jantan/Betina/Belum diketahui. Certificate yes/no plus issuer. Pond origin, breeder notes and YouTube link free text. *(Was: koi field formats.)* | none (was US-105) |
| mvp-Q74 | **Open (2026-11-25, non-blocking).** Where does the cart live? US-103 AC9 (accepted 2026-11-25) deliberately removed the cart and chat icons from the desktop header. Today the cart is reachable from the account menu (`const/header.ts:31-36`) and `/keranjang`, and the header shows no cart count. US-107 AC7 now tests the balance chip only and no longer requires a header count. Options: (a) keep it there, no header count (current build, recommended). (b) restore a cart icon with count in the desktop header and a count on mobile. (c) add a cart item to the mobile bottom nav (a sixth item, or replacing one). | none (US-107 built a and is done 2026-11-25, AC7's cart-count clause reopens if the owner picks (b) or (c)) |
| mvp-Q75 | **Answered 2026-12-03 (D-084), option (a):** a farmer saves a payout bank change directly through the existing `POST /vendor/sellers/:id/payment-details`, with no admin approval and no cooling period; `encryptPiiBody` already encrypts the values. US-123 is unblocked and builds this, with AC3/AC4 as written. *(Was:* Changing the payout bank account sends future payouts to a new destination (D-069, D-078), and no decision or plan line says whether the change needs admin re-verification or a cooling period. The mockup shows "Ajukan perubahan" and "Perubahan rekening diverifikasi admin demi keamanan dana" (`v5-revamp-akun/html/15-profil-farm.html:149-153`), but Mercur only exposes a direct upsert (`POST /vendor/sellers/:id/payment-details`). Options: (a) direct save, no extra step (recommended and what US-123 builds; the owner asked for self-service). (b) an admin-approved change request: a new request model, the old account stays active until approval, and an admin-koi queue (L). (c) direct save plus a cooling period, for example the new account cannot receive a payout for N hours or days (new rule, payout guard and setting, M). US-123 AC3 and AC4 would be re-scoped before build if the owner picks (b) or (c).)* | none |
| mvp-Q76 | **Answered 2026-12-03 (D-085), option (a):** `apps/storefront-nuxt` is the shipped customer site and farmer area; `apps/storefront-koi` is legacy and not shipped. US-123 and US-124 are unblocked and build in Nuxt. *(Was:* Which app ships the customer site and farmer area? `plan.md` "Frontends" and `apps/storefront-koi/CLAUDE.md` say `apps/storefront-koi`; the owner-approved v5 revamp plan (2026-12-02) and the owner's current use put the work in `apps/storefront-nuxt` (D-082). US-123 and US-124 build in Nuxt because that is the v5 target and what the owner uses. Options: (a) Nuxt is the shipped surface and storefront-koi is legacy; update the plan and workspace guides (recommended). (b) both ship, each with its own scope. (c) storefront-koi stays the customer site and Nuxt is mobile-only.)* | none |
