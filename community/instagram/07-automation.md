# Automation & tracking — DameForma Instagram

Set up 2026-12-15 after the first managed post. Source of truth for "what's done"
is **`06-published-log.md`** — every autonomous run reads it first and picks the
next unpublished item from `02-30-day-calendar.md`. Nothing is tracked from memory.

## Active automations

| Automation | ID | Schedule (Europe/Madrid) | Next run | Job |
|---|---|---|---|---|
| DameForma Instagram publisher (Mon/Wed/Fri) | `aut_279940741001ZJKZlFHPncAycE` | Cron `30 18 * * 1,3,5` (Mon/Wed/Fri 18:30) | 2026-12-16 18:30 | Read `08-trends-log.md` latest notes + apply to hook/format within calendar topic; generate/compose assets (Gemini in DameForma profile `chrome-this-computer-2` + Pillow), upload to IG (4:5, AI label if AI, location Vigo), publish, verify live, log URL + trends applied in `06-published-log.md`, report |
| DameForma Instagram weekly review (Mon) | `aut_279864f15001uJJXeBYoPH7X3J` | Cron `0 10 * * 1` (Mon 10:00) | 2026-12-21 10:00 | Record metrics per post in the log, triage comments/DMs, reply only with safe templates from `03-engagement-and-replies.md`, escalate sensitive items to the user verbatim, recommend keep/kill/adjust |
| DameForma trend scout + engagement (Tue/Thu) | `aut_27993e8fb001Yv4hsGdIlX801V` | Cron `0 12 * * 2,4` (Tue/Thu 12:00) | 2026-12-17 12:00 | Review topics/trends (feed, explore, watchlist incl. @protofy.xyz), interact on other publications (max 10 specific comments/run, no pitching), follow selectively (max 5/run, watchlist only, all logged), append everything + "Trend notes for publisher" to `08-trends-log.md`, report top 3 trends |
| DameForma events opportunities scan (monthly) | `aut_27995d0b4001L21Om9CA1LmGyF` | Cron `0 11 1 * *` (1st, 11:00) | 2027-01-01 11:00 | Re-verify dates/deadlines in `09-events-opportunities.md` on official pages, add new verified events, flag deadlines <45 days URGENT, append content tie-ins to `08-trends-log.md`. Research only — never registers/contacts/pays |

Both target this session (`ses_d869b98f7ffeI1GeMm1Lx5GZCQ`). Status at creation: **active**, runCount 0.

## Queue (from 02-30-day-calendar.md, minus logged #1)
1. ✅ #1 Día 1 dándole forma — published 2026-12-15 (`/p/Dg98VC9p5Vb/`)
2. Next: #2 Wed carousel "5 cosas que NO sabías que podíamos fabricar" (2026-12-16 run)
3. #3 Fri "El cajón de los cables" — assets ready (`meme-cables-antes.jpg` + `meme-modular-cajon.jpg`)
4. #4–#12 follow the calendar; Reel items may be adapted to photo posts with
   Gemini scenes when no real footage exists (labelled as concept/AI).

## Guardrails built into the prompts
- DameForma Chrome profile only (`chrome-this-computer-2`); personal profile never.
  If unavailable/logged out → stop, log BLOCKED, report. Never enter passwords.
- Concepts labelled concepts; AI assets get IG AI label + caption disclosure.
  No invented client work, prices, deadlines, guarantees or testimonials.
- Publisher run: **no** DM/comment replies, follows, or outreach — publish only
  (it *consumes* trend notes from `08-trends-log.md`, paraphrased, never copied).
- Trend scout run: outward interaction is capped and logged — max 10 specific
  comments and max 5 follows per run, watchlist accounts only, no pitching,
  prices, cold DMs, bulk follow/unfollow, or emoji-only comments. When in
  doubt it observes and logs instead of interacting.
- Weekly run: replies only from safe templates; prices/deadlines/complaints/
  legal/collaborations/personal-data are escalated to the user, not answered.
- If an item needs real footage that doesn't exist, or anything is ambiguous:
  don't publish — prepare assets/draft in repo, log blocker, report what's needed.
- After #12 is logged: publish nothing, report "calendar complete — review time".

## Control
- **Pause:** tell me "pause the publisher" / "pause the trend scout" / "pause the weekly review" (automation.pause on the ID above).
- **Delete:** tell me "delete the automations" (automation.delete).
- **Change times/cadence/copy:** tell me the new schedule or wording — the prompt
  text is the automation's action; I can recreate it with edits.
- **Audit anytime:** `06-published-log.md` shows every URL, asset and metric;
  `automation.list` shows run history/next due.
