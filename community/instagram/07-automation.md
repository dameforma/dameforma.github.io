# Automation & tracking — DameForma Instagram

Set up 2026-12-15 after the first managed post. Source of truth for "what's done"
is **`06-published-log.md`** — every manual run reads it first and picks the next
unpublished item from `02-30-day-calendar.md`. Nothing is tracked from memory.

## ⚠️ Human-usage policy (2026-12-17, updated 2026-12-22)

On 2026-12-16 Instagram raised a "Confirma que eres una persona" checkpoint after a
rapid same-day publishing burst, and the account was flagged for automated activity.
User decision (2026-12-17): **usage should be human — no automation touches
Instagram or LinkedIn** for *publishing*. User decision (2026-12-22): a **single,
narrow exception** for daily *engagement* (likes + max 1 short comment + replies to
positive comments), fully automatic but soft-volume, with hard guardrails and
escalation (see `aut_29d0a1f3a001hSJWos7HpEiHn6`). Everything else stays manual:
the user publishes content.

- No automation may post content, comment on random accounts beyond the caps,
  follow, DM or pull metrics on IG/LinkedIn.
- Publishing: the user publishes manually, max 1 post/day, ≥24h apart (or
  authorizes a one-off interactive publish).
- Engagement automation caps: **max 5 likes + max 1 comment per day**, only on
  brand-relevant topics; replies only to clearly positive comments; anything
  sensitive goes to `13-escalations.md`.
- Engagement (comments/follows) is manual: the user does the 15-min windows
  (Mon/Wed/Fri) on mobile. The agent may prep comment ideas in-session, on request.
- The paused IG automations below are kept **only as records**. Do not resume them;
  recommend the user deletes them when convenient.

## Automations status (2026-12-17)

| Automation | ID | Status | Schedule (Europe/Madrid) | Job |
|---|---|---|---|---|
| DameForma weekly prep — repo only (Mon) | `aut_28895dabd0016SgOr2fbaY3QC4` | **active** | Cron `0 10 * * 1` (Mon 10:00) | Repo-only: read logs/calendar, draft captions into `11-drafts.md` + notify user, check website carousel sync + event deadlines, report. Never touches platforms. |
| DameForma daily draft nudge (9:00) | `aut_29841be94001DbY0PRWyx2uhrS` | **active** | Cron `0 9 * * *` (daily 09:00) | Repo-only: next draft to publish + asset check + next LinkedIn twin. Never touches platforms. |
| DameForma daily engagement (auto, soft) | `aut_29d0a1f3a001hSJWos7HpEiHn6` | **active** | Cron `0 18 * * *` (daily 18:00) | Authorized exception (2026-12-22): soft engagement on IG + LinkedIn from the DameForma profile — max 5 likes + 1 short comment/day on brand-relevant posts, replies only to positive comments, sensitive items escalated to `13-escalations.md`, every action logged in `08-trends-log.md`. Stops on any checkpoint. |
| LinkedIn sync catch-up (every 12 h) | `aut_298d24784001blxoVEZk7Vw2uT` | **active** | Cron `0 10,22 * * *` (10:00 & 22:00) | User-requested 12-h catch-up (2026-12-21): publishes the next IG→LinkedIn twin, one per run, until the queue is empty, then pauses itself. Guardrails: DameForma profile only, verify before logging, no DMs/comments/follows. Exception to the no-platform-automation policy, explicitly requested by the user. |
| DameForma events opportunities scan (monthly) | `aut_27995d0b4001L21Om9CA1LmGyF` | **active** | Cron `0 11 1 * *` (1st, 11:00) | Re-verify event dates/deadlines in `09-events-opportunities.md` on official pages (web research only — no IG). Research only; never registers/contacts/pays. |
| DameForma Instagram autopublisher (Mon/Wed/Fri) | `aut_29d0f3a7d001pTTpPDEqiqb0EM` | **active** | Cron `30 18 * * 1,3,5` (Mon/Wed/Fri 18:30) | Re-authorized 2026-12-22 (user request): publishes the next pending draft from `11-drafts.md` (asset must exist), 4:5, Vigo, AI label, Compartir ONCE, verify grid count, log URL. Stops on checkpoint. Supersedes the old paused publisher `aut_279940741001ZJKZlFHPncAycE`. |
| DameForma trend scout + engagement (Tue/Thu) | `aut_27993e8fb001Yv4hsGdIlX801V` | **paused — do not resume** | (was `0 12 * * 2,4`) | Kept as record. Automated comments/follows are bot-like. |
| DameForma Instagram weekly review (Mon) | `aut_279864f15001uJJXeBYoPH7X3J` | **paused — do not resume** | (was `0 10 * * 1`) | Kept as record; replaced by the repo-only weekly prep above. |

All target this session (`ses_d869b98f7ffeI1GeMm1Lx5GZCQ`).

## Queue (from 02-30-day-calendar.md + bootstrap)

1. ✅ #1 Día 1 dándole forma — published 2026-12-15 (`/p/Dg98VC9p5Vb/`)
2. ✅ #3 El cajón de los cables — published 2026-12-16 (`/p/DhAOWfMDZS8/`)
3. ✅ #4 Materiales PLA o PETG — published 2026-12-16 (URL fetched 2026-12-17 — see `06-published-log.md`)
4. ✅ #5 De una foto a la pieza — published manually by user 2026-12-18
   (URL pending fetch — DameForma Chrome wasn't connected; add site card then)
5. Next (drafts ready in `11-drafts.md`): #7 negocio (`meme-negocio-mostrador.jpg`),
   then #10 bodas (`meme-boda-a-juego.jpg`) — user publishes, ≥24h apart.
6. #6, #8, #9, #11, #12 follow the calendar; Reel items may be adapted to photo posts with
   Gemini scenes when no real footage exists (labelled concept/AI).

## Guardrails (unchanged, now enforced manually)

- DameForma Chrome profile only (`chrome-this-computer-2`); personal profile never.
  If unavailable/logged out → stop, log BLOCKED, report. Never enter passwords.
- Concepts labelled concepts; AI assets get IG AI label + caption disclosure.
  No invented client work, prices, deadlines, guarantees or testimonials.
- Publisher run: **no** DM/comment replies, follows, or outreach.
- Engagement runs (manual): specific comments only, no pitching/prices/cold DMs,
  no bulk follow/unfollow, all logged in `08-trends-log.md`.
- Escalate to the user: prices, deadlines, complaints, legal/safety, collaborations,
  press, personal data.
- After #12 is logged: pause publishing, review time.

## Control

- **Pause/delete:** tell me (automation.pause/delete on the IDs above).
- **Change times/cadence/copy:** tell me the new schedule or wording — the prompt
  text is the automation's action; I can recreate it with edits.
- **Audit anytime:** `06-published-log.md` shows every URL, asset and metric;
  `automation.list` shows run history/next due.