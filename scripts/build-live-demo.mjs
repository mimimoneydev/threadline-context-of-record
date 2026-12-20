/**
 * Assemble the Threadline LIVE demo video from the raw recording.
 *
 *   node scripts/build-live-demo.mjs
 *
 * Inputs:  demo/live-video-raw/{intro,main,outro}.webm + steps.json
 * Outputs: demo/threadline-live-demo.mp4
 *          demo/threadline-live-demo.srt
 *          demo/threadline-live-transcript.md
 *
 * Pipeline: cut/speed the main clip -> burn ASS captions -> synthesize the
 * voiceover with macOS `say` -> concat intro + main + outro -> mux audio.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const RAW = path.join(root, 'demo', 'live-video-raw');
const OUT_DIR = path.join(root, 'demo');
const OUT_MP4 = path.join(OUT_DIR, 'threadline-live-demo.mp4');
const OUT_SRT = path.join(OUT_DIR, 'threadline-live-demo.srt');
const OUT_TX = path.join(OUT_DIR, 'threadline-live-transcript.md');
const BUILD = path.join(os.tmpdir(), 'tl-build');

const FFMPEG_CANDIDATES = [
  '/Users/mike/.workbuddy-ai/binaries/python/versions/3.13.12/lib/python3.13/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v9.0',
  '/usr/local/bin/ffmpeg',
  '/opt/homebrew/bin/ffmpeg',
];
const FFMPEG = FFMPEG_CANDIDATES.find((p) => existsSync(p));
if (!FFMPEG) throw new Error('ffmpeg not found');

mkdirSync(BUILD, { recursive: true });
mkdirSync(OUT_DIR, { recursive: true });

function run(bin, args, opts = {}) {
  const r = spawnSync(bin, args, { stdio: 'inherit', ...opts });
  if (r.status !== 0) throw new Error(`${path.basename(bin)} exited with ${r.status}`);
}

/* ------------------------------------------------------------------ */
/* 1. Timeline: edit segments + step remapping                         */
/* ------------------------------------------------------------------ */
const steps = JSON.parse(readFileSync(path.join(RAW, 'steps.json'), 'utf8'));
const marks = Object.fromEntries(steps.events.map((e) => [e.name, e.t]));

// Recorded clip clock vs logged marks (verified by frame inspection):
// video_time = step_time - 0.3
const CLOCK = -0.3;

// Segments of the raw main clip (seconds) -> playback speed.
// Removes the initial page load; compresses the reload and board-load waits.
const SEGMENTS = [
  { from: 6.2, to: 28.6, speed: 1 },
  { from: 28.6, to: 32.2, speed: 2 },
  { from: 32.2, to: 35.3, speed: 1 },
  { from: 35.3, to: 41.8, speed: 2.5 },
  { from: 41.8, to: 65.0, speed: 1 },
];
const INTRO_DUR = 5.8;
const OUTRO_DUR = 6.0;

let acc = 0;
const SEG_MAP = SEGMENTS.map((s) => {
  const dur = (s.to - s.from) / s.speed;
  const m = { ...s, newFrom: acc, newTo: acc + dur };
  acc += dur;
  return m;
});
const MAIN_DUR = acc;
const TOTAL_DUR = INTRO_DUR + MAIN_DUR + OUTRO_DUR;

function mapVideoTime(t) {
  for (const s of SEG_MAP) {
    if (t >= s.from && t < s.to) return s.newFrom + (t - s.from) / s.speed;
  }
  return t >= SEGMENTS[SEGMENTS.length - 1].to ? MAIN_DUR : 0;
}
const mapStep = (name) => mapVideoTime(marks[name] + CLOCK);

/* ------------------------------------------------------------------ */
/* 2. Captions + narration (main-clip time)                            */
/* ------------------------------------------------------------------ */
const CAPTIONS = [
  { start: 0.1, end: 3.05, text: 'Live Jira issue on a real Atlassian site — CLSD-3: “export question on abc”', say: 'Inside a real Jira issue, on a live Atlassian site.', sayAt: 0.2 },
  { start: 3.15, end: 5.85, text: 'Context Confidence 0/100 (grade D) · 3 blocking gaps · 6 open gaps', say: 'Zero out of one hundred, with three blocking gaps.', sayAt: 3.25 },
  { start: 5.95, end: 8.45, text: 'Six links of context: requirement, decision, implementation,\\Nverification, risk, approval', say: 'Every score is explainable — six links.', sayAt: 6.05 },
  { start: 8.55, end: 9.75, text: 'Opening Record decision of record', say: 'Next: record the decision.', sayAt: 8.6 },
  { start: 9.85, end: 14.75, text: 'Typing the decision of record — source URL, decision maker, rationale', say: 'Record the source, the decision maker, and the rationale.', sayAt: 10.35 },
  { start: 14.85, end: 17.2, text: 'Saving — the panel recomputes the score live', say: 'Save.', sayAt: 14.95 },
  { start: 17.35, end: 21.85, text: 'Score rises 0 → 14/100 · open gaps 6 → 5 · blocking gaps 3 → 2', say: 'The score updates instantly: fourteen out of one hundred, and one fewer gap.', sayAt: 17.45 },
  { start: 22.0, end: 23.85, text: 'Reloading the page to verify persistence…', say: 'Reload the page.', sayAt: 22.1 },
  { start: 24.2, end: 26.65, text: 'After a full reload: still 14/100 — the decision persisted in Forge KVS', say: 'Stored in Forge KVS — it survives.', sayAt: 24.3 },
  { start: 26.8, end: 29.65, text: 'Opening the project page — the Threadline Evidence Board', say: 'Now the project Evidence Board.', sayAt: 27.1 },
  { start: 29.75, end: 32.2, text: 'Run drift scan — live drift events across the project', say: 'Live stats, and a one-click drift scan.', sayAt: 30.0 },
  { start: 32.3, end: 35.35, text: 'Traceability matrix — one-click CSV export', say: 'A traceability matrix, exportable as CSV.', sayAt: 32.75 },
  { start: 35.45, end: 38.45, text: 'Context drift timeline', say: 'A drift timeline of stale context.', sayAt: 35.6 },
  { start: 38.55, end: 41.45, text: 'Audit pack — timestamped JSON with disclaimer', say: 'A timestamped audit pack, ready for review.', sayAt: 38.7 },
  { start: 41.55, end: 44.5, text: 'Diagnostics — Teamwork Graph status', say: 'Diagnostics show every source.', sayAt: 41.7 },
  { start: 44.6, end: 48.0, text: 'Threadline Auditor — the Rovo agent’s conversation transcript', say: 'And the Threadline Auditor agent explains the why.', sayAt: 44.75 },
  { start: 48.1, end: 53.05, text: 'Back to the Board — one unbroken thread from requirement to approval', say: 'One unbroken thread, from requirement to approval.', sayAt: 48.25 },
];

const INTRO_SAY = { at: 0.35, text: 'This is Threadline — Context of Record. A Forge app that turns an audit scramble into a two-minute check.' };
const OUTRO_SAY = { at: 0.5, text: 'Threadline. Context Confidence is to traceability, what test coverage is to code.' };
const VOICE = 'Samantha';
const RATE = 190;

/* ------------------------------------------------------------------ */
/* 3. ASS captions (main clip) + SRT + transcript (final timeline)     */
/* ------------------------------------------------------------------ */
const assTime = (t) => {
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return `${h}:${String(m).padStart(2, '0')}:${s.toFixed(2).padStart(5, '0')}`;
};
const srtTime = (t) => {
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = Math.floor(t % 60);
  const ms = Math.round((t - Math.floor(t)) * 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
};
const assText = (s) => s.replace(/[{}]/g, '');

const ass = [
  '[Script Info]',
  'ScriptType: v4.00+',
  'PlayResX: 1920',
  'PlayResY: 1080',
  'WrapStyle: 2',
  'ScaledBorderAndShadow: yes',
  '',
  '[V4+ Styles]',
  'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
  'Style: Caption,Avenir Next,34,&H00FFFFFF,&H00FFFFFF,&H3320120B,&H00000000,0,0,0,0,100,100,0.4,0,3,16,0,2,90,90,52,1',
  '',
  '[Events]',
  'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
  ...CAPTIONS.map((c) => `Dialogue: 0,${assTime(c.start)},${assTime(c.end)},Caption,,0,0,0,,${assText(c.text)}`),
  '',
].join('\n');
writeFileSync(path.join(BUILD, 'captions.ass'), ass, 'utf8');

// SRT with final-timeline times (for YouTube / accessibility)
const srt = CAPTIONS.map((c, i) => {
  const text = c.text.replace(/\\N/g, '\n');
  return `${i + 1}\n${srtTime(INTRO_DUR + c.start)} --> ${srtTime(INTRO_DUR + c.end)}\n${text}\n`;
}).join('\n');
writeFileSync(OUT_SRT, srt, 'utf8');

const transcript = [
  '# Threadline — live demo video transcript',
  '',
  '**File:** `demo/threadline-live-demo.mp4` · **Duration:** ~1 min 05 s · **Resolution:** 1920×1080 (25 fps)',
  '',
  '**What this is:** a screen recording of the **deployed Threadline Forge app (production)**',
  'running inside a real Jira site (`one-atlas-t3o3e.atlassian.net`) — not a mock-up.',
  'Narration is synthesized; captions are burned into the video (and provided in',
  '`demo/threadline-live-demo.srt`).',
  '',
  '## Timeline',
  '',
  '| Time | On screen | Narration |',
  '|---|---|---|',
  `| 0:00 – ${fmt(INTRO_DUR)} | Title card: Threadline — Context of Record | “${INTRO_SAY.text}” |`,
  ...CAPTIONS.map((c) => `| ${fmt(INTRO_DUR + c.start)} – ${fmt(INTRO_DUR + c.end)} | ${c.text.replace(/\\N/g, ' ')} | “${c.say}” |`),
  `| ${fmt(INTRO_DUR + MAIN_DUR)} – ${fmt(TOTAL_DUR)} | End card: Threadline — built on Forge, Rovo, MCP, Teamwork Graph | “${OUTRO_SAY.text}” |`,
  '',
  '## Scene-by-scene notes',
  '',
  '- **0:00 – 0:06 — Intro.** Brand title card with the Threadline mark (two evidence threads converging into a verified decision of record).',
  '- **0:06 – 0:09 — Live Jira issue.** Opens CLSD-3 “export question on abc” on the demo site; the left sidebar is collapsed for a wider view.',
  '- **0:09 – 0:12 — Issue panel.** Clicks the **Threadline – Context of Record** launcher above Activity. Panel loads live: 0/100 (grade D), 3 blocking gaps, 6 open gaps, evidence sources “Jira REST, Forge registry”, penalty `no-goal-link −2`.',
  '- **0:12 – 0:14 — Six links.** Scrolls the panel to show the six-link chain (Requirement, Decision of record, Implementation, Verification, Risk & impact, Approval) with per-link fix guidance.',
  '- **0:14 – 0:20 — Record decision.** Opens **Record decision of record**, types the source URL (DEC-114), decision maker, and rationale, then saves.',
  '- **0:20 – 0:28 — Score updates live.** Panel recomputes: 0 → **14/100**, open gaps 6 → 5, blocking gaps 3 → 2.',
  '- **0:28 – 0:33 — Persistence check.** Reloads the page (2× speed), reopens the panel: still **14/100** — the decision is stored in Forge KVS.',
  '- **0:33 – 0:38 — Evidence Board.** Opens the Threadline project page: 5 real Jira issues, avg confidence 11, 0/5 audit-ready, 27 open gaps, 3 drift events; clicks **Run drift scan** (live drift events).',
  '- **0:38 – 0:54 — Tabs.** Traceability matrix (CSV export), Drift timeline, Audit pack (JSON), Diagnostics (Teamwork Graph unavailable, gracefully degraded), Threadline Auditor agent transcript.',
  '- **0:54 – 0:59 — Back to Board**, then the outro card (0:59 – 1:05).',
  '',
  '## Notes',
  '',
  '- Recorded 18 Dec 2026 on the production deployment `ari:cloud:ecosystem::app/acfd8a42-75f6-412f-b948-7f95d9d06363`',
  '  (app “Threadline”), installation on `one-atlas-t3o3e.atlassian.net` (Jira).',
  '- The recording includes the real live edits: the decision recorded on CLSD-3 during the demo',
  '  is now part of the demo site data.',
  '- The original offline demo (`demo/threadline-demo.mp4`) is unchanged.',
  '',
].join('\n');
writeFileSync(OUT_TX, transcript, 'utf8');

function fmt(t) {
  const r = Math.round(t);
  const m = Math.floor(r / 60);
  const s = r % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/* ------------------------------------------------------------------ */
/* 4. Voiceover                                                        */
/* ------------------------------------------------------------------ */
const voiceSpec = {
  out: path.join(BUILD, 'voice.wav'),
  total: TOTAL_DUR,
  voice: VOICE,
  rate: RATE,
  segments: [
    { name: 'intro', at: INTRO_SAY.at, text: INTRO_SAY.text },
    ...CAPTIONS.map((c, i) => ({ name: `n${i + 1}`, at: INTRO_DUR + (c.sayAt ?? c.start + 0.1), text: c.say })),
    { name: 'outro', at: INTRO_DUR + MAIN_DUR + OUTRO_SAY.at, text: OUTRO_SAY.text },
  ],
};
const specPath = path.join(BUILD, 'voice-spec.json');
writeFileSync(specPath, JSON.stringify(voiceSpec, null, 2), 'utf8');
console.log('--- voiceover ---');
run('python3', [path.join(__dirname, 'live-voice.py'), specPath]);

/* ------------------------------------------------------------------ */
/* 5. ffmpeg: main edit + captions                                     */
/* ------------------------------------------------------------------ */
const filterParts = SEGMENTS.map((s, i) => {
  const expr = s.speed === 1 ? 'PTS-STARTPTS' : `(PTS-STARTPTS)/${s.speed}`;
  return `[0:v]trim=start=${s.from}:end=${s.to},setpts=${expr}[v${i}]`;
});
const concatInputs = SEGMENTS.map((_, i) => `[v${i}]`).join('');
const filter = `${filterParts.join(';')};${concatInputs}concat=n=${SEGMENTS.length}:v=1:a=0,fps=25,subtitles=captions.ass[v]`;

console.log('--- main edit + captions ---');
run(FFMPEG, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', path.join(RAW, 'main.webm'),
  '-filter_complex', filter,
  '-map', '[v]', '-an',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '25',
  path.join(BUILD, 'main_edit.mp4'),
], { cwd: BUILD });

/* ------------------------------------------------------------------ */
/* 6. Intro / outro clips                                              */
/* ------------------------------------------------------------------ */
console.log('--- intro / outro ---');
run(FFMPEG, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', path.join(RAW, 'intro.webm'),
  '-vf', `fps=25,fade=t=in:st=0:d=0.3,fade=t=out:st=${(INTRO_DUR - 0.4).toFixed(2)}:d=0.4,format=yuv420p`,
  '-t', String(INTRO_DUR), '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-r', '25',
  path.join(BUILD, 'intro.mp4'),
]);
run(FFMPEG, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', path.join(RAW, 'outro.webm'),
  '-vf', `fps=25,fade=t=in:st=0:d=0.3,fade=t=out:st=${(OUTRO_DUR - 0.5).toFixed(2)}:d=0.5,format=yuv420p`,
  '-t', String(OUTRO_DUR), '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-r', '25',
  path.join(BUILD, 'outro.mp4'),
]);

/* ------------------------------------------------------------------ */
/* 7. Concat + mux audio                                               */
/* ------------------------------------------------------------------ */
writeFileSync(path.join(BUILD, 'list.txt'), "file 'intro.mp4'\nfile 'main_edit.mp4'\nfile 'outro.mp4'\n", 'utf8');
console.log('--- concat ---');
run(FFMPEG, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'concat', '-safe', '0', '-i', 'list.txt',
  '-c', 'copy', path.join(BUILD, 'silent.mp4'),
], { cwd: BUILD });

console.log('--- mux audio ---');
run(FFMPEG, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', path.join(BUILD, 'silent.mp4'),
  '-i', path.join(BUILD, 'voice.wav'),
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-ac', '2',
  '-shortest', '-movflags', '+faststart',
  OUT_MP4,
]);

console.log('--- done ---');
console.log('main (edited):', MAIN_DUR.toFixed(2), 's | total:', TOTAL_DUR.toFixed(2), 's');
console.log('output:', OUT_MP4);
console.log('srt   :', OUT_SRT);
console.log('notes :', OUT_TX);
