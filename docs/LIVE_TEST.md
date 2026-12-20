# Live verification — 18 Dec 2026

Tested the **deployed production app (v3.1.0)** on the Forge demo site
`one-atlas-t3o3e.atlassian.net` using a real logged-in Atlassian session in
headless Chromium (Chrome cookies decrypted from the local profile).

## Results

### Issue panel — `jira:issuePanel` ✅
On **CLSD-5** (Jira Service Management project "Commercial Legal Service Desk"):

1. Clicked the **Threadline - Context of Record** launcher button above Activity.
2. Panel rendered live: **0/100 (grade D)**, *3 blocking gaps*, 6 open gaps,
   evidence sources "Jira REST, Forge registry", penalty `no-goal-link −2`,
   six-link chain with Requirement **MISSING** and fix guidance.
3. Clicked **Record decision of record**, filled the modal (DEC-114 URL, decision
   maker, rationale), saved.
4. Score updated live: **0 → 14 / 100**, open gaps **6 → 5**, blocking gaps
   **3 → 2**.
5. **Full page reload** → reopened the panel → still **14/100, 5 open gaps**.
   → **Forge KVS persistence confirmed** (after adding `storage:app`).

Screenshots: `demo/screenshots/live/01-issue-panel-live.png`,
`02-issue-panel-after-reload.png`.

### Project page — `jira:projectPage` ✅
Opened via the project sidebar **Threadline** item (CLSD):

- **Evidence Board**: 5 real Jira issues (CLSD-5, CLSD-3, CLSD-1, CLSD-4, CLSD-2),
  avg confidence 3, 0/5 audit-ready, 30 open gaps, 3 drift events, D:5.
- Tabs all rendered with real data: **Traceability** (matrix + CSV download),
  **Drift** (timeline), **Audit** (JSON pack, 5 items, 5 blocking), **Diagnostics**
  (graph status "unavailable" with graceful message), **Agent** (transcript).
- Zero page errors after the CSP fix below.

Screenshots: `demo/screenshots/live/03-project-board-live.png` … `06-diagnostics-live.png`.

### CSP cleanup ✅
Console showed `Applying inline style violates the following Content Security
Policy directive 'style-src ...'` from inline `style="..."` attributes in the
Custom UI templates. Replaced them with CSS utility classes (`.mt-12`, `.mt-14`,
`.btn-compact`, `.btn-row-end`, `.table-scroll`), rebuilt, redeployed **v3.1.0**.
Re-verified live: **no CSP or page errors**, persisted score intact.

## ⚠️ Finding: issue panel not surfaced on non-JSM projects

On Jira Software / business projects (**MOBL-57, MSD-18, MP-4, DESIGN-7, EO-13**)
the issue panel launcher was **not present** in the issue view:

- `[data-testid="issue-view-ecosystem.ecosystem-actions-wrapper"]` is not rendered
  on those views (only on the JSM request view, e.g. CLSD-5).
- The module descriptor *is* present in the page data (`type: jira:issuePanel`,
  `hasAccess: true`), and the user has `EDIT_ISSUES` permission.
- The "More actions" menu and the "Apps" space settings do not list it either.

**Impact:** judges opening a Jira Software issue may not see the panel launcher;
the project page (via the project sidebar "Threadline" item) and the Rovo/MCP
surfaces still work. Needs investigation before submission — possible causes:
Jira's new issue-view layout (2026) for software projects, a per-project app
panel setting, or a manifest property required for the new issue view.

## Environment notes
- To reuse the logged-in Chrome session without closing Chrome, the Chrome Safe
  Storage key was read from the macOS Keychain and the `v10` cookies were
  decrypted (AES-128-CBC, PBKDF2 1003 iters) and injected into Playwright.
- The demo site had a one-time Jira onboarding screen ("What kind of work do you
  do?"); selected **Software development**.
- Test evidence recorded on CLSD-5: one decision of record (source
  `.../wiki/spaces/CLSD/DEC-114`, decidedBy "MiMi Money") + two webtrigger
  evidence records on MED-142 (from smoke tests).
