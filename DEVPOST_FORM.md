# Devpost submission form — paste-ready

> Copy each block into the matching Devpost field. Replace the two `<...>`
> placeholders with the real installation link and public YouTube URL.

## Project name

Threadline — Context of Record

## Elevator pitch (one line)

**Context Confidence is to traceability what test coverage is to code.**

## Category

Apps for Specialized Industries

## Bonus prizes to select

- Best Agents — Rovo/Assignable agents
- Best app with Atlassian MCP
- Best apps with Teamwork Graph integration
- **Best Marketplace published app** — submitted for listing

(One submission can win at most one category prize + one bonus prize.)

## Marketplace listing (Best Marketplace published app bonus)

Submitted for listing on 21 Dec 2026 — **pending Atlassian approval**:

- Listing: https://marketplace.atlassian.com/apps/3175660883
- Marketplace review ticket: https://ecosystem.atlassian.net/browse/ECOHELP-200834
- App key: `com.threadline.contextofrecord` · version 2.0.0 (build 2000000) · Free ("Commercial - no charge")
- A separate unlicensed copy was listed so the judges' installation link below remains valid.

## Installation link for judges

```
https://developer.atlassian.com/console/install/acfd8a42-75f6-412f-b948-7f95d9d06363?signature=AYABeBizQE%2Bcaw2O6dDJuB7RUKwAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBnMRRt1L5QTd7VR04DTM9XgAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDE79tCcJSc3zVdrlagIBEIA7MITNc%2BO97RkfAUaKgD6e%2BPNaop0phXm6Py2tJGA7FUels4b046%2BRJHBsWkfFI9VXndZPzIKlNkvXIyMAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgHTr%2FoYaDve%2F2ZO7xjVs18WAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM3g25alJT45U2B8uuAgEQgDvc%2FeqzQn2d1pFnqMiscR%2BqiFKHG9mdw4mmjwVDy1A5FEXZVTNNWjDclbqGOwjux3IdWVynbPdOr9vbYQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAZjEiuEpvN3KnHMAkj7ciXAAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAwSx3SFKaKVflLKQV4CARCAO3DXu11ynTOXg%2FUft2%2BYRxSa5%2BObshSsMC7%2BRBJWCy9GLH4bTs%2F9vgWDmRvMqTs01kW0pxDQV%2Bu%2Buqe9AgAAAAAMAAAQAAAAAAAAAAAAAAAAADbe7jsRvGj%2BxWTP%2FkHopz3%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADK8ojY688JOdljt%2BpJz%2BcgYUWvnaeyHQkLJif3OQvlbIMLxjVWhAZgvB0Q%2FCQ3HcRGgUl3Fxt6h20K3OvHEFDn6Kh0%3D&product=jira
```

## Source code (GitHub)

```
https://github.com/mimimoneydev/threadline-context-of-record
```

## Public YouTube video

`<paste the public youtu.be URL after uploading demo/threadline-live-demo.mp4>`

## Built with

Atlassian Forge, Jira Cloud REST API, Jira Custom UI, Forge KVS, Forge functions,
Forge webtrigger, Forge scheduledTrigger, Rovo (rovo:agent, rovo:skill,
rovo:action), Atlassian MCP (rovo:mcp), Teamwork Graph (graph API + graph:connector
+ @forge/teamwork-graph), JavaScript, Node.js, esbuild.

## Inspiration

We kept watching the same thing happen: a senior engineer would disappear for two
days before a design review, frantically reconstructing *why* a change had been
made months earlier. The answer was never in one place — a Jira issue here, a
Confluence decision page there, a CI run somewhere else, and a person who had since
moved teams. In regulated industries — medical devices, automotive, aerospace,
pharma, finance — that scramble isn't just annoying; it's an audit risk. Stale or
silently superseded decisions slip through, and nobody notices until a reviewer
does.

When we read the Codegeist theme — *"Build with context. Ship with confidence."* —
it clicked. Atlassian already holds all the context, but it's scattered. What teams
lack is a single, always-current "context of record" that says: here is the thread
from requirement to approval, here is how strong it is, and here is exactly where
it broke. We built Threadline to be that artifact.

## What it does

Threadline reconstructs the *why* behind any Jira work item and scores it with an
explainable **Context Confidence Score (0–100)**. It traces six links — Requirement
→ Decision of record → Implementation → Verification → Risk & impact → Approval —
grades each one `verified | weak | stale | missing`, and weights them against the
relevant standard (ISO 13485, IEC 62304, ISO 26262, 21 CFR Part 11, or a generic
profile).

Crucially, a high score isn't the same as audit-ready: any stale evidence, or any
missing decision, verification or approval link, blocks readiness even at grade A.
A nightly drift scan catches context that went stale overnight, so teams see
problems before an auditor does.

The output is a real product surface: a confidence ring, the six-link chain,
prioritized gaps with owners, a downloadable traceability matrix, a drift timeline,
and one-click audit packs. A **Rovo agent** ("Threadline Auditor") answers "why did
we build this?" conversationally, an **Atlassian MCP server** exposes the same ten
tools to any MCP client, and the app both reads from and writes evidence into
**Teamwork Graph**. On a fresh site it demos against a clearly-labelled fictional
"Aurora Infusion Pump" dataset.

## How we built it

It's a Forge app end to end. We put the entire scoring engine in a pure,
deterministic module (`scoring.js`) with zero Atlassian calls, so every number is
unit-testable and the same engine drives production, the agent and the offline
demo. Around it we built adapters: Jira REST as the reliable core, a Forge KVS
registry for decisions/evidence/approvals, and a Teamwork Graph layer that enriches
but never blocks.

The UI is one Custom UI bundle rendered in two places — the Jira issue panel and a
project Evidence Board — with a calm, audit-grade visual language. We wired a
`rovo:agent` with a hand-written system prompt, two reusable `rovo:skill` playbooks
and ten `action` modules; the same actions are exposed through `rovo:mcp`. A
webtrigger ingests verification evidence (via `graph.setObjects` into Teamwork
Graph), and a scheduled trigger runs the nightly drift scan.

We finished with a deterministic demo dataset, an in-app agent transcript, 21
passing tests and a 29-point submission-readiness check.

## Challenges we ran into

The biggest was **Teamwork Graph being in Preview and allowlist-gated** — it might
work on our site and silently return nothing on a judge's. We solved it by treating
the graph strictly as enrichment: if it's unavailable, Threadline still scores
completely and correctly from Jira REST + KVS, and the UI shows which sources were
actually used. That directly protects the "must run consistently and function as
depicted" rule.

Other real hurdles: the Rovo action contract was ambiguously documented (module
naming and payload shape differed between docs and tutorials), so we verified the
actual handler signature before committing. External MCP exposure is off by default
and needs an admin toggle, which we documented. The installation link must be
license-free, but the Marketplace bonus wants a published listing — those conflict,
so we designed for two app copies. We also spent real time **calibrating the
score**: early on, nothing was audit-ready and the numbers felt meaningless, so we
reworked the blocking rules until the demo showed a believable spread. Finally, the
webtrigger has no built-in auth, so we added a shared-secret check.

## Accomplishments that we're proud of

We're proud that this is a product, not a prototype — it has a coherent visual
system, two Jira surfaces, a conversational agent, an MCP server and graph
ingestion, all backed by the same explainable engine. The **graceful-degradation
architecture** is something we're especially happy with: it let us use an exciting
Preview API without gambling the demo on it.

We're also proud of the scoring model itself. Separating "confidence score" from
"audit readiness" was a genuine design insight — it stops a pretty number from
being mistaken for a sign-off. Getting the agent, skills, MCP tools and Custom UI
all speaking the same ten-action vocabulary took real discipline. Hitting 21
passing tests and 29/29 compliance checks on a codebase this size felt good too.

## What we learned

We learned the Forge platform much more deeply than a hello-world app requires —
the difference between consuming Teamwork Graph and ingesting into it, how Rovo
agents, skills, actions and MCP fit together, and how Custom UI resolvers actually
work under the hood. We learned that for a judged hackathon, **reliability is a
feature**: a gracefully-degrading app that always looks right beats a flashier one
that sometimes doesn't load.

We also learned that "context" is a product problem, not a dashboard problem. The
value wasn't in collecting more data — Atlassian already has it — but in turning
scattered evidence into one explainable, actionable signal. And we learned to be
honest about what we don't do: Threadline assembles evidence, it doesn't certify
compliance.

## What's next for this project (roadmap)

1. **Deeper integrations** — read decision records directly from Confluence, link
   Bitbucket pull requests and build/deploy evidence automatically, and bring in
   Jira Service Management change requests so the six links fill themselves with
   less manual entry.
2. **Smarter, real-time drift** — move from a nightly scan to event-driven
   webtriggers, so context flips to stale the moment a decision is superseded or an
   approver leaves the team. Add AI-suggested gap remediation.
3. **Broader assurance** — more standards profiles (ISO 27001, SOX, GDPR),
   signed/tamper-evident audit exports, and an org-wide confidence dashboard for
   quality leaders.
4. **Go to market** — publish a Marketplace listing (separate unlicensed-for-judges
   copy), add multi-app compatibility for Jira + Confluence, and ship Slack/Teams
   digests that surface drift where teams already work.

Longer term, we want to make "Context Confidence" a reusable signal other tools can
consume — so confidence in the *why* becomes as standard in engineering as test
coverage is today.

## How it meets the main technology requirement

Threadline is a **Forge app** that integrates the Atlassian platform across **Jira**
(Custom UI modules + REST), **Rovo** (agent, skills, actions, MCP), **Teamwork
Graph** (read scopes for consumption + `graph:connector` / `graph.setObjects` for
ingestion) and **Forge** (functions, webtrigger, scheduledTrigger, KVS). Every
required module is declared in `manifest.yml` and implemented in `src/index.js`.

## Setup / configuration instructions (for judges)

1. Open the **installation link** and install Threadline as a site administrator.
2. Open any Jira issue → **Threadline – Context of Record** panel.
3. Open the project → **Threadline** project page (Evidence Board).
4. Optional: enable the **Threadline Auditor** Rovo agent and **Threadline Context
   MCP** in Atlassian Administration; enable the graph connector datasource to
   ingest verification evidence.
5. No seed data is needed — the fictional Aurora dataset appears automatically on
   an empty site, or import `demo/seed-issues.csv` to reproduce the live scenario.

## Additional media

- Architecture diagram: `docs/architecture.png`
- Screenshots: `demo/screenshots/01`–`09`
- Demo video master: `demo/threadline-demo.mp4` (54 s)
