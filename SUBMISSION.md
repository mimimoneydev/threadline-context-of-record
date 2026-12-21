# Devpost submission copy — Threadline

> Paste the sections below into the Codegeist 2026 Devpost submission form.
> Replace `<...>` placeholders with real values at submission time.

## Category & prizes

- **Category:** Apps for Specialized Industries
- **Bonus prizes selected:** Best Agents, Best app with Atlassian MCP, Best apps
  with Teamwork Graph integration, **Best Marketplace published app** (eligible for
  all four; rules cap the award at one bonus).
- **Marketplace bonus:** submitted for listing 21 Dec 2026 — pending approval.
  Listing: https://marketplace.atlassian.com/apps/3175660883 ·
  review ticket: https://ecosystem.atlassian.net/browse/ECOHELP-200834

## One-line description

**Threadline turns a multi-day audit scramble into a two-minute check.** It
reconstructs the *why* behind regulated engineering work and scores **Context
Confidence (0–100)** for every Jira item across requirement, decision of record,
implementation, verification, risk and approval.

## The pitch in one sentence

**Context Confidence is to traceability what test coverage is to code.**

## Why it matters (quantified)

Regulated teams spend days before each design review or audit manually
reconstructing why a change was made and whether its evidence is still valid.
Threadline replaces that manual archaeology with a **single explainable score,
a prioritized gap list with owners, and a one-click audit pack** — across five
regulated industries (medical devices, automotive, aerospace, pharma, finance).
Any stale evidence, or any missing decision, verification or approval link,
blocks audit-readiness even when the score is high.

## Media assets for the submission

| Asset | File | Use |
|---|---|---|
| Logo (light / dark) | `brand/logo-primary.png`, `brand/logo-primary-dark.png` | Project thumbnail, Devpost header |
| Logo mark | `brand/logo-mark.png` | App icon / avatar |
| Logo — 3:2 lockup (new) | `brand/logo-3x2.png` | Presentable project logo (3000×2000 PNG) |
| YouTube thumbnail (new) | `brand/youtube-thumbnail.png` | YouTube video thumbnail (1280×720 PNG) |
| Brand preview sheet | `brand/logo-preview.png` | Overview of the logo system |
| Architecture diagram | `docs/architecture.png` | Main image in the Devpost description |
| **Live demo video (new)** | `demo/threadline-live-demo.mp4` | Primary video for YouTube — 1:05, 1080p, narrated + captioned, recorded on the deployed app |
| Live demo transcript | `demo/threadline-live-transcript.md`, `demo/threadline-live-demo.srt` | Captions / accessibility |
| Offline demo video (original) | `demo/threadline-demo.mp4` | Backup / alternate video (0:54, 720p) |
| Live app screenshots | `demo/screenshots/live/01`–`06` | Gallery — real Jira site |
| Issue panel (MED-142, 30/100) | `demo/screenshots/01-issue-panel.png` | Gallery |
| Decision history | `demo/screenshots/02-decision-history.png` | Gallery |
| Score rises to 52 after recording a decision | `demo/screenshots/03-score-after-decision.png` | Gallery |
| Evidence Board | `demo/screenshots/04-evidence-board.png` | Gallery |
| Traceability matrix | `demo/screenshots/05-traceability-matrix.png` | Gallery |
| Drift timeline | `demo/screenshots/06-drift-timeline.png` | Gallery |
| Audit pack | `demo/screenshots/07-audit-pack.png` | Gallery |
| Diagnostics (graph status) | `demo/screenshots/08-diagnostics.png` | Gallery |
| Agent transcript | `demo/screenshots/09-agent-transcript.png` | Gallery |

## Full description (≈600 words)

Regulated engineering teams — medical devices, automotive, aerospace, pharma,
financial systems — live and die by traceability. An auditor asks, *"why was this
change made, and is the evidence still valid?"* and the answer is scattered across
a Jira issue, a Confluence decision page, a CI run, and a person who has since
changed teams. Reconstructing that thread the week before a design review costs
senior engineers days, and stale or superseded context slips through unnoticed.

**Threadline — Context of Record** makes the "context of record" a first-class,
always-current artifact. For every Jira work item it computes an explainable
**Context Confidence Score (0–100)** by evaluating six links of context:

1. **Requirement** — the originating spec or standard clause.
2. **Decision of record** — the authoritative *why*, with an owner and a date.
3. **Implementation** — code, pull request and build, with an accountable owner.
4. **Verification** — evidence newer than the change it verifies.
5. **Risk & impact** — hazard/severity assessment, kept current.
6. **Approval** — a named, still-active approver and a recorded statement.

Each link is graded `verified | weak | stale | missing` and weighted by the
selected standard (ISO 13485, IEC 62304, ISO 26262, 21 CFR Part 11, or Generic).
A high score is deliberately **not** the same as audit-readiness: any stale
evidence, or any missing/weak decision, verification or approval link, blocks
readiness even at grade A. Threadline also runs a nightly **context drift scan** so
teams see context that went stale *overnight* rather than discovering it in the
audit.

Threadline is built entirely on the **Atlassian platform**. It is a Forge app that
renders a Custom UI in the Jira issue panel and project page; a **Rovo agent**
("Threadline Auditor") with two reusable skills answers "why did we build this?"
and produces audit packs; an **Atlassian MCP server** exposes the same ten tools to
any MCP client; and it both **consumes and ingests into Teamwork Graph**, turning
verification evidence into connected graph objects. Because Teamwork Graph is
Preview and can be allowlist-gated, Threadline degrades gracefully to Jira REST +
Forge KVS, so it runs consistently on any judge's site.

The result is a product, not a prototype: a confidence ring, a six-link chain,
priority gaps with owners, a downloadable traceability matrix, a drift timeline,
and one-click audit packs — all driven by a pure, unit-tested scoring engine. On a
fresh site it demonstrates against the fictional "Aurora Infusion Pump" dataset,
clearly labelled as demo data.

## How it meets the main technology requirement

Threadline is a **Forge app** that integrates the Atlassian platform across **Jira**
(Custom UI modules + REST), **Rovo** (agent, skills, actions, MCP), **Teamwork
Graph** (read scopes for consumption + `graph:connector`/`graph.setObjects` for
ingestion), and **Forge** (functions, webtrigger, scheduledTrigger, KVS). Every
required module is declared in `manifest.yml` and implemented in `src/index.js`.

## Installation link (for judges)

```
https://developer.atlassian.com/console/install/acfd8a42-75f6-412f-b948-7f95d9d06363?signature=AYABeBizQE%2Bcaw2O6dDJuB7RUKwAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBnMRRt1L5QTd7VR04DTM9XgAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDE79tCcJSc3zVdrlagIBEIA7MITNc%2BO97RkfAUaKgD6e%2BPNaop0phXm6Py2tJGA7FUels4b046%2BRJHBsWkfFI9VXndZPzIKlNkvXIyMAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgHTr%2FoYaDve%2F2ZO7xjVs18WAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM3g25alJT45U2B8uuAgEQgDvc%2FeqzQn2d1pFnqMiscR%2BqiFKHG9mdw4mmjwVDy1A5FEXZVTNNWjDclbqGOwjux3IdWVynbPdOr9vbYQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAZjEiuEpvN3KnHMAkj7ciXAAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAwSx3SFKaKVflLKQV4CARCAO3DXu11ynTOXg%2FUft2%2BYRxSa5%2BObshSsMC7%2BRBJWCy9GLH4bTs%2F9vgWDmRvMqTs01kW0pxDQV%2Bu%2Buqe9AgAAAAAMAAAQAAAAAAAAAAAAAAAAADbe7jsRvGj%2BxWTP%2FkHopz3%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADK8ojY688JOdljt%2BpJz%2BcgYUWvnaeyHQkLJif3OQvlbIMLxjVWhAZgvB0Q%2FCQ3HcRGgUl3Fxt6h20K3OvHEFDn6Kh0%3D&product=jira
```

## Source code (GitHub)

Public repository (MIT): **https://github.com/mimimoneydev/threadline-context-of-record**

## Setup / configuration instructions (for judges)

1. Open the **installation link** above (or from the submission) and install
   Threadline as a site admin.
2. Open any Jira issue → **Threadline – Context of Record** panel.
3. Open the project → **Threadline** project page (Evidence Board).
4. Optional: enable the **Threadline Auditor** Rovo agent and **Threadline Context
   MCP** in Atlassian Administration; enable the graph connector datasource to
   ingest verification evidence.
5. No seed data needed — see the Aurora demo dataset automatically on an empty
   site, or import `demo/seed-issues.csv` into a Jira project to reproduce the
   live scenario with real issues.

## Demo video

**Primary (recommended): `demo/threadline-live-demo.mp4`** — 1 min 05 s,
1920×1080, H.264 + AAC, narrated and captioned. A screen recording of the
**deployed production app** inside a real Jira site: CLSD-3 → Threadline panel
0/100 → record decision of record → score 0 → 14 → reload → still 14 (Forge
KVS) → Evidence Board → Run drift scan → Traceability / Drift / Audit /
Diagnostics / Agent → outro. Transcript: `demo/threadline-live-transcript.md`.

Backup (original offline demo): **`demo/threadline-demo.mp4`** (54 seconds,
1280×720, H.264; WebM copy `demo/threadline-demo.webm`).

Public YouTube link: `<paste the public youtu.be URL after uploading>` (under 5
minutes; the entire story is in the first minute). Storyboard and re-record
command: `DEMO_VIDEO.md`.

## Notes

- All code is original, MIT-licensed, and solely owned by the entrant.
- Deterministic demo data only — no real customer data is used anywhere.
