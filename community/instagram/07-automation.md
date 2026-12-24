# Automation & tracking — DameForma Instagram

Set up 2026-12-15 after the first managed post. Source of truth for "what's done"
is **`06-published-log.md`** — every manual run reads it first and picks the next
unpublished item from `02-30-day-calendar.md`. Nothing is tracked from memory.

## ⚠️ Policy (updated 2026-12-22): automatic publishing is BACK ON

On 2026-12-16 Instagram raised a "Confirma que eres una persona" checkpoint after a
rapid same-day publishing burst, and the account was flagged for automated activity.
The user has since re-authorized automation step by step:

- **Automatic publishing: ACTIVE again** (2026-12-22) — `aut_29d16f77a00188mdZfmUsMk5w0`,
  daily 18:30 with a **24 h guard** (skips if the last post is younger than 24 h, so it
  effectively posts every other day), followed by the LinkedIn twin queue.
- **⚠️ Warning kept in the prompt:** bursts are exactly what triggers IG checkpoints.
  Never publish 2+ posts within 24 h, never retry a share click, verify the grid
  count before logging.
- **Engagement automation** (2026-12-22): `aut_29d0a1f3a001hSJWos7HpEiHn6` — max 5
  likes + max 1 short comment/day, brand-relevant topics only, replies only to
  clearly positive comments, sensitive items → `13-escalations.md`.
- **LinkedIn sync**: handled by the same consolidated autopublisher below
  (IG post + LinkedIn twin in one run, since 2026-12-23). Feeds are in sync as of
  2026-12-23.
- Still forbidden: follows, DMs, stories, metrics scraping, second posts in a day.
- On any checkpoint/captcha: STOP, log BLOCKED, never retry.

## Horarios
Horas base fijas y redondas (18:00 engagement, 19:15 publisher), pero **el envío de
mensajes e interacciones espera un timer aleatorio de 1–9 min** (`Get-Random` +
`Start-Sleep`, regla del usuario 2026-12-23): la automatización prepara primero y solo
después envía, con retraso variable. Los task prompts viven en `tasks/engagement.md`
y `tasks/publisher.md`.

## Automations status (updated 2026-12-24 — paths moved)

Repo moved `C:\Users\HOMELAB\Code\3d-printer` → `C:\Users\HOMELAB\Projects\devices\3d-printer`
(dashboard: `…\Code\social-dashboard` → `…\Projects\business\social-dashboard`).
The automation directory is fixed at creation and cannot be edited, so the 7 active
automations were recreated with the new paths and the old IDs deleted (2026-12-24).
Legacy paused rows below keep their old IDs as record only.

| Automation | ID | Status | Schedule (Europe/Madrid) | Job |
|---|---|---|---|---|
| DameForma weekly prep — repo only (Mon) | `aut_2a8ff36e6001TCIwUAXQrzLjJt` | **active** | Cron `0 10 * * 1` (Mon 10:00) | Repo-only: read logs/calendar, draft captions into `11-drafts.md` + notify user, check website carousel sync + event deadlines, report. Never touches platforms. |
| DameForma daily draft nudge (9:00) | `aut_2a8ff36d40015mMxPqOBPwHBCd` | **active** | Cron `0 9 * * *` (daily 09:00) | Repo-only: next draft to publish + asset check + next LinkedIn twin. Never touches platforms. |
| DameForma TikTok trend brief (Tue/Thu) | `aut_2a8ff36d7001YM5IV63dEoDiAs` | **active** | Cron `0 12 * * 2,4` (Tue/Thu 12:00) | Repo-only web research into `community/tiktok/02-trends.md`. Never touches TikTok/accounts. |
| DameForma daily engagement (18:00, random send timer) | `aut_2a8ff36dc001v0B3dt67B31tIy` | **active** | Cron `0 18 * * *` (daily 18:00) | Runs `tasks/engagement.md`: discovery by rotating terms (#impresion3d, #diseno3d, #prototipado, #bodasvigo, #hosteleria vigo…), prepares silently, then sleeps a random 1–9 min before sending (user rule 2026-12-23). Max 5 likes, 1 outgoing comment, 3 replies; varied wording, silence for non-positive, sensitive → escalations, checkpoint → stop. |
| DameForma autopublisher IG + LinkedIn (19:15) | `aut_2a8ff36df001if64l0DqFUsI8H` | **active** | Cron `15 19 * * *` (daily 19:15, 24 h guard) | Runs `tasks/publisher.md`: generates a missing asset (generate_image or Gemini, max 7), publishes the IG draft (verify count), sleeps a random 1–9 min, then the LinkedIn twin (verify activity). Logs both. Skips if last IG post <24 h. Stops on checkpoint. |
| social-dashboard data refresh (every 12 h) | `aut_2a8ff36d9001n747iceBrsh4Ua` | **active** | Cron `0 0,12 * * *` (00:00 & 12:00) | Regenerates data.json/data.js of the private dashboard (`Projects\business\social-dashboard`) from this repo (`Projects\devices\3d-printer`) and pushes if changed. Repo-only; never touches social accounts. Stops on the first error. |
| DameForma events opportunities scan (monthly) | `aut_27995d0b4001L21Om9CA1LmGyF` → `aut_2a8ff36e30019HqvrkSCQswc8O` | **active** | Cron `0 11 1 * *` (1st, 11:00) | Re-verify event dates/deadlines in `09-events-opportunities.md` on official pages (web research only — no IG). Research only; never registers/contacts/pays. |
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