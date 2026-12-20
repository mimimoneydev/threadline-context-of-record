# Demo video storyboard — Threadline (≤5 min, core in <3 min)

## NEW: Live production demo (recorded 18 Dec 2026)

**`demo/threadline-live-demo.mp4`** — 1 min 05 s, 1920×1080, H.264 + AAC,
narrated and captioned. This is a **screen recording of the deployed Forge app
in production** inside a real Jira site (`one-atlas-t3o3e.atlassian.net`):
issue CLSD-3 → Threadline panel 0/100 → record decision of record → **score
0 → 14** → reload → still 14 (Forge KVS) → project Evidence Board → Run drift
scan → Traceability / Drift / Audit / Diagnostics / Agent tabs → outro.

- Transcript & captions: `demo/threadline-live-transcript.md`,
  `demo/threadline-live-demo.srt` (burned-in captions are in the MP4).
- Raw clips + step timings: `demo/live-video-raw/` (intro/main/outro WebM, `steps.json`).
- Re-record: `COOKIES_JSON=<cookies.json> node scripts/record-live-demo.mjs [ISSUE]`
  then `node scripts/build-live-demo.mjs` (needs ffmpeg + macOS `say`).
- The original offline demo below (`demo/threadline-demo.mp4`) is unchanged.

---

**Style (offline demo):** calm, screen-captured walkthrough of the actual Forge UI + the agent.
No voiceover required; on-screen captions carry the narrative. The fictional
"Aurora Infusion Pump" (MED) dataset is used throughout.

## 0:00–0:30 — The problem (hook)
- Title card: *Threadline — Context of Record for regulated engineering teams.*
- Caption: *"An auditor asks: why was this change made, and is the evidence still
  valid?"*
- Cut to a Jira issue for MED-142. Caption: *"The decision lives in Confluence.
  The verification ran last year. The approver left the team. Nobody can reconstruct
  the thread."*

## 0:30–1:30 — The issue panel (core, <3 min mark)
- Open **Threadline – Context of Record** on MED-142.
- Show the **Context Confidence ring: 30/100 (grade D)**, badge *"✕ 4 blocking gaps"*.
- Walk the **six-link chain**: Requirement ✓ → Decision **stale (superseded)** →
  Implementation ✓ → Verification **stale** → Risk **stale** → Approval **stale (inactive approver)**.
- Caption: *"Four broken links. A reviewer would reject the traceability chain at
  the decision link."*

## 1:30–2:30 — The agent (Best Agents + MCP)
- Open the **Threadline Auditor** Rovo agent. User asks: *"Why did we build MED-142
  this way, and is it audit-ready under IEC 62304?"*
- Agent answers with the decision history, the superseded decision (DEC-087 →
  DEC-114), and the exact gaps. Caption: *"Same tools, exposed to Rovo and to any
  MCP client."*
- Show the MCP endpoint `https://mcp.atlassian.com/forge/<appId>` note.

## 2:30–3:30 — The Evidence Board (project page)
- Open the **Threadline** project page. Stats: *avg confidence 64, 2/9 audit-ready,
  distribution A:3 B:2 C:1 D:3.*
- Tabs: **Traceability matrix** (downloadable CSV), **Drift timeline** (DEC-114
  superseded DEC-087; VAL-288 went stale), **Audit pack** (downloadable JSON, with
  disclaimer), **Diagnostics** (graph status).

## 3:30–4:15 — Closing the loop (innovation)
- Back on MED-142, click **Record decision of record**, enter DEC-114, the
  **score updates 30 → 52** live. Caption: *"One recorded decision, one less gap."*
- Mention the nightly **drift scan** catches context that goes stale overnight.

## 4:15–5:00 — Teamwork Graph (bonus) + close
- Diagnostics panel: *"Teamwork Graph: connected — 91 nodes read."*
- Caption: *"Threadline consumes the Teamwork Graph and ingests verification
  evidence into it via graph:connector, so Rovo and the graph see the same context."*
- Final card: *Built on Atlassian Forge · Codegeist 2026 · Apps for Specialized
  Industries.*

## Produced video (ready to upload)

A caption-led **54-second MP4** has been recorded from the real UI and saved at:

- `demo/threadline-demo.mp4` (H.264, 1280×720 — **preferred for YouTube**)
- `demo/threadline-demo.webm` (VP9 fallback)

It follows this storyboard: title card → the problem → MED-142 at 30/100 with
four blocking gaps → "Explain the why" → record DEC-114 → **score visibly rises
to 52/100** → Evidence Board tabs (Board, Traceability, Drift, Audit, Diagnostics,
Agent) → closing card. All captions are burned in; no voiceover is needed.

**Re-record it with:**

```bash
node scripts/demo-server.mjs        # terminal 1
node scripts/record-demo.mjs        # terminal 2
```

**For a first-place submission:** the live production demo is already recorded
(`demo/threadline-live-demo.mp4`, see the top section). Upload it to YouTube as
**Public** and paste the URL into Devpost (replace the `<https://youtu.be/...>`
placeholder in `SUBMISSION.md`).

## Recording notes
- Capture at 1080p, 30fps. Keep cuts tight; total ≤ 5:00.
- Use the **offline demo server** (`npm run demo`) or a live Forge install — both
  render the identical UI.
- Ensure no real customer data appears; the Aurora dataset is fictional.
