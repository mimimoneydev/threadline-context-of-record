---
name: threadline-context
description: Query the organisational "why" behind Jira work from any MCP-compatible agent. Assess audit readiness, explain decision history, find superseded decisions and export a traceability matrix for regulated engineering teams using the Threadline Forge MCP server.
compatibility: Requires a Threadline Forge app installed on an Atlassian site and external MCP exposure enabled by a site admin. Connect the client to https://mcp.atlassian.com/forge/<appId>.
license: MIT
metadata:
  product: Threadline
  hackathon: Codegeist 2026
  endpoint: https://mcp.atlassian.com/forge/<appId>
allowed-tools: get-context-score explain-decision-history list-context-gaps get-traceability-matrix find-superseded-decisions get-audit-pack run-drift-scan
---

# Threadline context skill (for third-party MCP agents)

This is an open-source, vendor-neutral skill file. Drop it into any agent that
supports the [Agent Skills specification](https://agentskills.io/specification)
and the Atlassian Rovo MCP server. It teaches the agent how to use the ten tools
exposed by the Threadline Forge app.

Threadline rebuilds the thread from **requirement -> decision of record ->
implementation -> verification -> risk & impact -> approval** and turns it into an
explainable Context Confidence Score (0-100). It is built for teams working under
ISO 13485, IEC 62304, ISO 26262, 21 CFR Part 11, or an internal quality system.

## Connecting

1. In Atlassian Administration, open **Apps > Sites > your site > Connected apps**.
2. Select the Threadline Forge app and enable the tools you want to expose.
3. Copy the UUID part of `app.id` from `manifest.yml` (after
   `ari:cloud:ecosystem::app/`) and connect your MCP client to
   `https://mcp.atlassian.com/forge/<appId>`.
4. Complete the OAuth 2.1 consent screen and select the site.

## Tool reference

| Tool | Verb | Use it when |
| --- | --- | --- |
| `get-context-score` | GET | User asks whether one work item is audit-ready or why its score is low. Inputs: `issueKey` (required), `standard`. |
| `explain-decision-history` | GET | User asks "why did we build it this way". Input: `issueKey`. |
| `list-context-gaps` | GET | User asks what is missing across a project. Inputs: `projectKey`, optional `maxScore`. |
| `get-traceability-matrix` | GET | User wants a matrix or spreadsheet. Inputs: `projectKey`, `format` (`json` / `csv`). |
| `find-superseded-decisions` | GET | A decision changed and the user wants the blast radius. Input: `projectKey`. |
| `get-audit-pack` | GET | User is preparing for a review. Inputs: `projectKey`, `standard`. |
| `record-decision-of-record` | CREATE | User explicitly confirms the authoritative decision. Inputs: `issueKey`, `sourceUrl`, `rationale`, `decidedBy`. |
| `record-verification-evidence` | CREATE | User explicitly attaches a test run or validation report. Inputs: `issueKey`, `evidenceUrl`, `evidenceType`, `summary`. |
| `record-approval` | CREATE | User explicitly records a named approval. Inputs: `issueKey`, `approver`, `statement`. |
| `run-drift-scan` | TRIGGER | User explicitly asks to refresh scores. Inputs: `projectKey`, optional `note`. |

## Procedure

1. **Scope.** Determine the project key and any issue keys. Prefer identifiers from
   the user's context over ones inferred from prose.
2. **Read first.** Use `get-context-score`, `explain-decision-history` or
   `list-context-gaps` before answering. Never guess a score.
3. **Explain in the six-link order.** For each link say VERIFIED, WEAK, MISSING or
   STALE, and give one concrete fix.
4. **Rank by severity.** A superseded decision or STALE approval outranks a missing
   PR link. Recommend at most three next actions.
5. **Write only on explicit instruction.** The CREATE and TRIGGER tools mutate the
   context registry. Always echo back what was recorded.
6. **Cite sources.** Include document titles, URLs and dates returned by the tools.

## Guardrails

- Never claim an item is compliant, certified, or legally signed. Say "no blocking
  gap found in the linked sources".
- If a result contains `graph.status` other than `connected`, say Teamwork Graph
  enrichment was unavailable and that Jira-derived evidence was used.
- If a key is not found, ask the user instead of trying a similar key.
- An empty gap list means no gaps were found in the scanned items, not that the
  project is compliant.
- An audit pack is evidence assembled from linked sources, not a certification.

## Example prompts

- "Assess MED-142 against IEC 62304 and tell me what a reviewer would reject."
- "Why did we choose the fail-safe timeout in MED-142? Cite the decision."
- "Which MED items are still following a superseded decision?"
- "Export the traceability matrix for MED as CSV."
- "Record the validation report at <url> against MED-142, then rescan the project."
