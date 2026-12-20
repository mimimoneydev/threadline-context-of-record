# Threadline — live demo video transcript

**File:** `demo/threadline-live-demo.mp4` · **Duration:** ~1 min 05 s · **Resolution:** 1920×1080 (25 fps)

**What this is:** a screen recording of the **deployed Threadline Forge app (production)**
running inside a real Jira site (`one-atlas-t3o3e.atlassian.net`) — not a mock-up.
Narration is synthesized; captions are burned into the video (and provided in
`demo/threadline-live-demo.srt`).

## Timeline

| Time | On screen | Narration |
|---|---|---|
| 0:00 – 0:06 | Title card: Threadline — Context of Record | “This is Threadline — Context of Record. A Forge app that turns an audit scramble into a two-minute check.” |
| 0:06 – 0:09 | Live Jira issue on a real Atlassian site — CLSD-3: “export question on abc” | “Inside a real Jira issue, on a live Atlassian site.” |
| 0:09 – 0:12 | Context Confidence 0/100 (grade D) · 3 blocking gaps · 6 open gaps | “Zero out of one hundred, with three blocking gaps.” |
| 0:12 – 0:14 | Six links of context: requirement, decision, implementation, verification, risk, approval | “Every score is explainable — six links.” |
| 0:14 – 0:16 | Opening Record decision of record | “Next: record the decision.” |
| 0:16 – 0:21 | Typing the decision of record — source URL, decision maker, rationale | “Record the source, the decision maker, and the rationale.” |
| 0:21 – 0:23 | Saving — the panel recomputes the score live | “Save.” |
| 0:23 – 0:28 | Score rises 0 → 14/100 · open gaps 6 → 5 · blocking gaps 3 → 2 | “The score updates instantly: fourteen out of one hundred, and one fewer gap.” |
| 0:28 – 0:30 | Reloading the page to verify persistence… | “Reload the page.” |
| 0:30 – 0:32 | After a full reload: still 14/100 — the decision persisted in Forge KVS | “Stored in Forge KVS — it survives.” |
| 0:33 – 0:35 | Opening the project page — the Threadline Evidence Board | “Now the project Evidence Board.” |
| 0:36 – 0:38 | Run drift scan — live drift events across the project | “Live stats, and a one-click drift scan.” |
| 0:38 – 0:41 | Traceability matrix — one-click CSV export | “A traceability matrix, exportable as CSV.” |
| 0:41 – 0:44 | Context drift timeline | “A drift timeline of stale context.” |
| 0:44 – 0:47 | Audit pack — timestamped JSON with disclaimer | “A timestamped audit pack, ready for review.” |
| 0:47 – 0:50 | Diagnostics — Teamwork Graph status | “Diagnostics show every source.” |
| 0:50 – 0:54 | Threadline Auditor — the Rovo agent’s conversation transcript | “And the Threadline Auditor agent explains the why.” |
| 0:54 – 0:59 | Back to the Board — one unbroken thread from requirement to approval | “One unbroken thread, from requirement to approval.” |
| 0:59 – 1:05 | End card: Threadline — built on Forge, Rovo, MCP, Teamwork Graph | “Threadline. Context Confidence is to traceability, what test coverage is to code.” |

## Scene-by-scene notes

- **0:00 – 0:06 — Intro.** Brand title card with the Threadline mark (two evidence threads converging into a verified decision of record).
- **0:06 – 0:09 — Live Jira issue.** Opens CLSD-3 “export question on abc” on the demo site; the left sidebar is collapsed for a wider view.
- **0:09 – 0:12 — Issue panel.** Clicks the **Threadline – Context of Record** launcher above Activity. Panel loads live: 0/100 (grade D), 3 blocking gaps, 6 open gaps, evidence sources “Jira REST, Forge registry”, penalty `no-goal-link −2`.
- **0:12 – 0:14 — Six links.** Scrolls the panel to show the six-link chain (Requirement, Decision of record, Implementation, Verification, Risk & impact, Approval) with per-link fix guidance.
- **0:14 – 0:20 — Record decision.** Opens **Record decision of record**, types the source URL (DEC-114), decision maker, and rationale, then saves.
- **0:20 – 0:28 — Score updates live.** Panel recomputes: 0 → **14/100**, open gaps 6 → 5, blocking gaps 3 → 2.
- **0:28 – 0:33 — Persistence check.** Reloads the page (2× speed), reopens the panel: still **14/100** — the decision is stored in Forge KVS.
- **0:33 – 0:38 — Evidence Board.** Opens the Threadline project page: 5 real Jira issues, avg confidence 11, 0/5 audit-ready, 27 open gaps, 3 drift events; clicks **Run drift scan** (live drift events).
- **0:38 – 0:54 — Tabs.** Traceability matrix (CSV export), Drift timeline, Audit pack (JSON), Diagnostics (Teamwork Graph unavailable, gracefully degraded), Threadline Auditor agent transcript.
- **0:54 – 0:59 — Back to Board**, then the outro card (0:59 – 1:05).

## Notes

- Recorded 18 Dec 2026 on the production deployment `ari:cloud:ecosystem::app/acfd8a42-75f6-412f-b948-7f95d9d06363`
  (app “Threadline”), installation on `one-atlas-t3o3e.atlassian.net` (Jira).
- The recording includes the real live edits: the decision recorded on CLSD-3 during the demo
  is now part of the demo site data.
- The original offline demo (`demo/threadline-demo.mp4`) is unchanged.
