---
name: impact-analysis
description: Reconstruct why a work item exists, detect decisions that were superseded, and rescan a project for context drift after a change. Use when a user asks why something was built, what a decision change affects, or what went stale overnight.
compatibility: Requires a Threadline Forge app installed in Jira. Teamwork Graph scopes enrich decision history across Confluence, goals and connected tools.
license: MIT
metadata:
  category: change-impact
  hackathon: Codegeist 2026
allowed-tools: explain-decision-history find-superseded-decisions run-drift-scan get-context-score
---

# Change impact and context drift playbook

Use this skill when the question is about *time* and *cause* rather than about an
audit checklist: "why did we build it this way", "what does this new decision
break", "which tickets are still following the old rule", or "what changed since
yesterday".

## Step 1 - Reconstruct the why

Call `explain-decision-history` with the `issueKey`. It returns a chronological
timeline assembled from the decision of record, linked Confluence pages, comments,
the goal the work serves, and graph-connected people.

Present it as a short narrative with dates:

1. What the requirement asked for, and where it is written.
2. What was decided, by whom, and in which document.
3. What was implemented and what verified it.
4. What changed afterwards.

If the timeline has no decision node, say plainly that the decision of record is
missing. Do not infer a rationale from comment text and present it as a decision.

## Step 2 - Check for superseded decisions

Call `find-superseded-decisions` with the `projectKey`. A superseded decision is
the highest-severity form of context drift: the team is still executing work that
was justified by a rule that no longer applies.

For each affected item report:

- the item key and its current status,
- the decision that was superseded and the one that replaced it,
- the date of the change versus the date the item was last updated,
- whether verification evidence or approval predates that change.

Group the answer by decision, not by item, so the user sees the blast radius of a
single decision change.

## Step 3 - Confirm with a fresh score

Call `get-context-score` on any item whose status is still active. This distinguishes
an item that merely references an old decision (informational) from one whose
verification or approval has actually gone STALE (blocking).

## Step 4 - Run a drift scan when asked

`run-drift-scan` with `projectKey` recomputes scores and records what changed since
the previous scan. It is a TRIGGER action, so only call it when the user explicitly
asks to rescan, refresh, or "check what changed". Always report the number of items
that improved, regressed, or newly drifted.

`note` is optional and is stored with the scan for traceability.

## Handling tool results and errors

- If `graph.status` is not `"connected"`, timeline nodes from Confluence, goals and
  external tools may be absent. Say which sources were available.
- Empty superseded-decision results mean no superseded decisions were found among
  scanned items, not that every decision is current.
- Never claim that a change is safe. Say "no affected active work was found in the
  scanned sources", and name what was scanned.
- Do not call `run-drift-scan` speculatively; it writes a snapshot.

## Worked example

User: "We replaced DEC-087 with DEC-114. What is affected?"

1. `find-superseded-decisions` -> `projectKey: "MED"`.
2. Group results: 4 active items still reference DEC-087; 2 are Done.
3. `explain-decision-history` -> `issueKey: "MED-142"` to show when DEC-087 was
   recorded and what it justified.
4. `get-context-score` -> `issueKey: "MED-142"` to confirm whether the approval
   predates DEC-114.
5. Offer: "Want me to run a drift scan so the board shows today's state?"
   Wait for confirmation before calling `run-drift-scan`.
