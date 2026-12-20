---
name: audit-readiness
description: Assess whether regulated work items are audit-ready, rank context gaps by severity, and assemble a traceability matrix or full audit pack for a compliance standard. Use when a user asks about audit readiness, evidence coverage, traceability, blockers, or an upcoming review.
compatibility: Requires a Threadline Forge app installed in Jira. Works with Jira-only installations; Teamwork Graph scopes enrich but are not required.
license: MIT
metadata:
  category: design-assurance
  hackathon: Codegeist 2026
allowed-tools: get-context-score list-context-gaps get-traceability-matrix get-audit-pack
---

# Audit readiness playbook

Threadline measures whether a work item still carries the context an auditor would
ask for. The six links are: requirement, decision of record, implementation,
verification, risk & impact, and approval. A work item is only audit-ready when all
six are VERIFIED and none is STALE.

## Step 1 - Establish the scope

Ask for, or infer from the Atlassian context, the project key. If the user names a
single work item, start with `get-context-score` on that `issueKey`. If the user
names a project, a release, or an audit date, start with `list-context-gaps`.

Optional `standard` values accepted by the tools:

| Value | Meaning |
| --- | --- |
| `ISO13485` | Medical devices, design and development traceability |
| `IEC62304` | Medical device software, software unit / integration verification |
| `ISO26262` | Automotive functional safety, safety requirement to work product |
| `CFR21` | 21 CFR Part 11, electronic records and approvals |
| `GENERIC` | Default, standard-agnostic evidence chain |

## Step 2 - Score the item

Call `get-context-score` with `issueKey` and, when known, `standard`.

Interpret the result:

- `score >= 85`, grade `A` - no blocking gap found in the linked sources.
- `70..84`, grade `B` - weak evidence; name the link and the exact fix.
- `50..69`, grade `C` - material gap; a reviewer would ask for it.
- `< 50`, grade `D` - blocking; do not describe the item as audit-ready.

Always walk the six links in order and label each VERIFIED, WEAK, MISSING or
STALE. Every STALE link means something changed after the evidence was recorded;
that is more serious than a missing link because a human may be actively following
an out-of-date decision.

## Step 3 - Rank the gaps

Call `list-context-gaps` with `projectKey`. Use `maxScore` to narrow the set when
the user asks for "only the worst items". Rank by severity, not only by score:

1. Superseded decision of record (highest - people are executing the wrong thing).
2. Verification evidence older than the last change to the issue.
3. Missing approval on a safety-critical item.
4. Missing risk / impact assessment.
5. Missing requirement link, missing implementation link, missing owner.

Recommend at most three fixes and name a plausible owner for each. Do not dump the
whole list back at the user.

## Step 4 - Assemble the evidence

- For a compact, machine-readable view call `get-traceability-matrix` with
  `projectKey`. Pass `format: "csv"` when the user wants a spreadsheet.
- For a full review call `get-audit-pack` with `projectKey` and `standard`.
  It returns an executive summary, coverage percentages, the matrix, open gaps,
  drift events and a generated-at timestamp.

Summarise: total items, audit-ready percentage, count of blocking gaps, and the
three highest-risk item keys. Then state the generated-at timestamp so the user
knows how fresh the pack is.

## Handling tool results and errors

- If a tool reports `graph.status` other than `"connected"`, say the Teamwork Graph
  enrichment was unavailable and that the assessment used Jira-derived evidence
  only. The score is still valid but cross-silo links may be under-counted.
- If `get-context-score` returns `notFound`, check the issue key with the user;
  do not guess a different key.
- If a tool returns an empty gap list, say no gaps were found in the scanned
  items, not that the project is compliant.
- Never describe generated output as a certification, a legal sign-off, or a
  regulated electronic signature. It is evidence assembled from linked sources.

## Worked example

User: "Are we ready for the IEC 62304 audit next week?"

1. `list-context-gaps` -> `projectKey: "MED"`, no `maxScore`.
2. Report: "14 items scanned, 9 audit-ready (64%), 3 blocking gaps."
3. `get-context-score` -> `issueKey: "MED-142"`, `standard: "IEC62304"` for the
   worst item, and explain that verification evidence predates the last commit.
4. `get-audit-pack` -> `projectKey: "MED"`, `standard: "IEC62304"` and offer the
   matrix as CSV.
5. Close with the three fixes and their owners.
