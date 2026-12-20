#!/usr/bin/env node
/* Spyre Trainer: runs on your Mac or PC, offline.
   It teaches the computer by playing itself, fits a better brain, tests it
   against the current one, and keeps it only if it wins. Each kept brain
   is written into the game (js/engine.js) and, with Auto-sync on, pushed
   to GitHub. Open http://localhost:4747 to watch and control it.
   Needs: Node 18+ (and Git, for syncing). No internet needed to train. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), os = require("os"), http = require("http");
const { Worker, isMainThread, parentPort } = require("worker_threads");
const { execFile } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const ENGINE = path.join(ROOT, "js", "engine.js");

/* ---------- the game engine, loaded straight from the game's own file ---------- */
function loadEngine() {
  const ctx = vm.createContext({ console: console, Math: Math });
  vm.runInContext(fs.readFileSync(ENGINE, "utf8"), ctx, { filename: "engine.js" });
  return ctx;
}

/* One full game, following the game's real timing: one collapse after
   move 20 (ply 40) and the Spyre lighting then too. Returns the winner
   ("w", "b" or "d") and, if asked, the features of every position. */
function playGame(E, W, opts) {
  E.RING = 0; E.PYRE_LIT = false; E.SHOVE_BAN = null; E.FORESIGHT_BAN = null; E.RAISE_POOL = null; E.SEARCH_EXT = true;
  let B = E.initialBoard(), t = "w", seen = {}, p = 0, res = null;
  const rows = [], rnd = opts.randomPlies + Math.floor(Math.random() * 2);
  seen[E.boardKey(B, t)] = 1;
  while (p < 300) {
    const ms = E.playableMoves(B, t, seen);
    if (!ms.length) { res = "d"; break; }
    E.SEARCH_PLY = p; E.EVAL_W = W[t];
    const mv = p < rnd ? ms[Math.floor(Math.random() * ms.length)] : E.simPickMove(B, t, seen, opts.depth, opts.window, Math.random);
    B = E.applyMove(B, mv).board; p++;
    if (p % E.CRUMBLE_EVERY === 0 && E.RING < E.MAX_RING && !E.winnerOf(B)) {
      E.RING = E.RING + 1;
      const c = E.crumble(B); B = c.board; seen = {};
      const q = c.fallen.filter(f => f.type === "queen");
      if (q.length === 2) { res = "d"; break; }
    }
    if (p >= E.PYRE_AT && !E.winnerOf(B)) {
      if (!E.PYRE_LIT || p === E.PYRE_AT) { seen = {}; }
      E.PYRE_LIT = true;
      if (B[4][4]) { B = B.map(r => r.slice()); B[4][4] = null; }
    }
    const w = E.winnerOf(B);
    if (w) { res = w; break; }
    t = t === "w" ? "b" : "w";
    const k = E.boardKey(B, t); seen[k] = (seen[k] || 0) + 1;
    if (opts.record && p >= 4) { E.SEARCH_PLY = p; const x = E.simFeatures(B); if (!x.win) { rows.push(Array.from(x.f)); } }
  }
  return { res: res || "d", rows: rows, plies: p };
}

/* ---------- worker: plays batches of games ---------- */
if (!isMainThread) {
  const E = loadEngine();
  parentPort.on("message", job => {
    try {
      if (job.kind === "self") {
        const X = [], y = []; let w = 0, b = 0, d = 0;
        for (let g = 0; g < job.n; g++) {
          const r = playGame(E, { w: job.W, b: job.W }, { depth: job.depth, window: 3, randomPlies: job.rnd, record: true });
          if (r.res === "d") { d++; continue; }
          if (r.res === "w") { w++; } else { b++; }
          r.rows.forEach(f => { X.push(f); y.push(r.res === "b" ? 1 : 0); });
        }
        parentPort.postMessage({ ok: true, X: X, y: y, w: w, b: b, d: d });
      } else {
        let nw = 0, ow = 0, dr = 0;
        for (let g = 0; g < job.n; g++) {
          const newColor = (job.offset + g) % 2 ? "w" : "b";
          const W = newColor === "w" ? { w: job.Wnew, b: job.Wold } : { w: job.Wold, b: job.Wnew };
          const r = playGame(E, W, { depth: job.depth, window: 4, randomPlies: job.rnd, record: false });
          if (r.res === "d") { dr++; } else if (r.res === newColor) { nw++; } else { ow++; }
        }
        parentPort.postMessage({ ok: true, newWins: nw, oldWins: ow, draws: dr });
      }
    } catch (e) { parentPort.postMessage({ ok: false, error: String(e && e.stack || e) }); }
  });
  return;
}

/* ---------- main: state, training loop, web UI ---------- */
const STATE_FILE = path.join(__dirname, "state.json");
const BRAINS = path.join(ROOT, "brains", "trained");
const defaults = { selfGames: 1200, matchGames: 300, selfDepth: 1, matchDepth: 2, useAllPieces: 30, aggression: 0, openingVariety: 2, learnStep: 0.35, cores: Math.max(1, os.cpus().length - 1), autoSync: true, minEdge: 0.53 };
let S = { round: 0, history: [], settings: Object.assign({}, defaults) };
try { S = Object.assign(S, JSON.parse(fs.readFileSync(STATE_FILE, "utf8"))); S.settings = Object.assign({}, defaults, S.settings); } catch (e) {}
const live = { running: false, stopping: false, phase: "Idle", done: 0, total: 0, log: [], startedAt: null, gamesPlayed: 0 };
function log(msg) { const line = new Date().toLocaleTimeString() + "  " + msg; live.log.unshift(line); live.log = live.log.slice(0, 200); console.log(line); }
function save() { fs.writeFileSync(STATE_FILE, JSON.stringify(S, null, 2)); }

function currentWeights() { const E = loadEngine(); return Array.from(E.EVAL_W); }
/* Piece values: what the current brain thinks one of each piece is worth
   on the board (its material weight; position bonuses come on top). */
const PIECE_SLOTS = [["Gargoyle", 1], ["Templar", 2], ["Vanguard", 5], ["Archer", 0], ["Brute", 26], ["Wraith", 27], ["Mage", 4]];
let pvCache = { mtime: 0, list: [] }, pvStart = null;
function pieceValues() {
  try {
    const mt = fs.statSync(ENGINE).mtimeMs;
    if (mt !== pvCache.mtime) {
      const W = currentWeights();
      pvCache = { mtime: mt, list: PIECE_SLOTS.map(([n, i]) => ({ name: n, value: Math.round(W[i] || 0) })).sort((a, b) => b.value - a.value) };
      if (!pvStart) { pvStart = {}; pvCache.list.forEach(p => { pvStart[p.name] = p.value; }); }
    }
  } catch (e) {}
  return pvCache.list.map(p => Object.assign({ start: pvStart ? pvStart[p.name] : p.value }, p));
}

/* Worker pool: jobs are split into small batches so Stop is quick. */
let pool = [];
function ensurePool(n) {
  while (pool.length > n) { pool.pop().terminate(); }
  while (pool.length < n) { pool.push(new Worker(__filename)); }
}
function runJobs(jobs, onEach) {
  return new Promise((resolve, reject) => {
    const out = []; let next = 0, busy = 0, failed = null;
    const kick = (wk) => {
      if (failed) { return; }
      if (live.stopping || next >= jobs.length) { if (busy === 0) { resolve(out); } return; }
      const job = jobs[next++]; busy++;
      wk.once("message", m => {
        busy--;
        if (!m.ok) { failed = m.error; reject(new Error(m.error)); return; }
        out.push(m); onEach && onEach(job, m); kick(wk);
      });
      wk.postMessage(job);
    };
    pool.forEach(kick);
  });
}
function batches(total, size) { const a = []; for (let i = 0; i < total; i += size) { a.push(Math.min(size, total - i)); } return a; }

/* Logistic fit (same method as the original Python fit). */
function fit(X, y, W0) {
  const n = X.length, m = W0.length;
  const sd = new Float64Array(m), mean = new Float64Array(m);
  for (const r of X) { for (let j = 0; j < m; j++) { mean[j] += r[j]; } }
  for (let j = 0; j < m; j++) { mean[j] /= n; }
  for (const r of X) { for (let j = 0; j < m; j++) { const d = r[j] - mean[j]; sd[j] += d * d; } }
  for (let j = 0; j < m; j++) { sd[j] = Math.sqrt(sd[j] / n) || 1; }
  const use = Array.from(sd, (v, j) => v > 1e-9 && j !== 19 && j < 34); /* 19 = collapse doom (hand-tuned); 34+ = your style settings: kept as set */
  const sig = s => 1 / (1 + Math.exp(-s));
  /* old eval's scale: best k for k * (X . W0) */
  const E0 = X.map(r => { let s = 0; for (let j = 0; j < m; j++) { s += r[j] * W0[j]; } return s; });
  const ll = (sc) => { let L = 0; for (let i = 0; i < n; i++) { const p = Math.min(1 - 1e-6, Math.max(1e-6, sig(sc[i]))); L -= y[i] * Math.log(p) + (1 - y[i]) * Math.log(1 - p); } return L / n; };
  let best = [Infinity, 1e-3];
  for (let e = -5; e <= -1; e += 0.02) { const k = Math.pow(10, e); const L = ll(E0.map(v => v * k)); if (L < best[0]) { best = [L, k]; } }
  const w = new Float64Array(m); let b = 0;
  const Z = X.map(r => r.map((v, j) => use[j] ? v / sd[j] : 0));
  for (let it = 0; it < 1500; it++) {
    const g = new Float64Array(m); let gb = 0;
    for (let i = 0; i < n; i++) { let s = b; const z = Z[i]; for (let j = 0; j < m; j++) { s += z[j] * w[j]; } const d = sig(s) - y[i]; gb += d; for (let j = 0; j < m; j++) { g[j] += z[j] * d; } }
    for (let j = 0; j < m; j++) { w[j] -= 0.5 * (g[j] / n + 1e-3 * w[j]); }
    b -= 0.5 * gb / n;
    if (live.stopping) { break; }
  }
  return W0.map((old, j) => use[j] ? Math.round((w[j] / sd[j] / best[1]) * 100) / 100 : old);
}

function writeBrain(W, round, match) {
  fs.mkdirSync(BRAINS, { recursive: true });
  const brain = { round: round, date: new Date().toISOString(), weights: W, match: match };
  fs.writeFileSync(path.join(BRAINS, "round-" + round + ".json"), JSON.stringify(brain, null, 1));
  fs.writeFileSync(path.join(BRAINS, "latest.json"), JSON.stringify(brain, null, 1));
  applyBrainToEngine(W);
  stampIndex();
}
/* Put learned weights into js/engine.js as it is now: only the learned
   slots (0-33) change; newer features and your style (34+) are kept. */
function applyBrainToEngine(W) {
  let src = fs.readFileSync(ENGINE, "utf8");
  const m = src.match(/var EVAL_W = \[([^\]]*)\];/); if (!m) { return; }
  const cur = m[1].split(",").map(v => +v);
  const out = cur.map((v, i) => (i < 34 && i < W.length && i !== 19) ? W[i] : v);
  if (out.length >= 36) { out[34] = Math.round(S.settings.useAllPieces * 0.8); out[35] = Math.round(S.settings.aggression * 0.8); }
  src = src.replace(m[0], "var EVAL_W = [" + out.join(",  ") + "];");
  fs.writeFileSync(ENGINE, src);
}
function stampIndex() {
  const idx = path.join(ROOT, "index.html");
  try {
    const d = new Date(), pad = x => String(x).padStart(2, "0");
    const stamp = pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes());
    fs.writeFileSync(idx, fs.readFileSync(idx, "utf8").replace(/\?v=(?!2")\w+/g, "?v=" + stamp));
  } catch (e) {}
}

/* Find git: on PATH, or (Windows) the copy bundled with GitHub Desktop. */
let GIT = "git";
(function findGit() {
  try { require("child_process").execFileSync("git", ["--version"], { stdio: "ignore" }); return; } catch (e) {}
  if (process.platform !== "win32") { return; }
  try {
    const base = path.join(process.env.LOCALAPPDATA || "", "GitHubDesktop");
    const apps = fs.readdirSync(base).filter(d => /^app-/.test(d)).sort().reverse();
    for (const a of apps) { const g = path.join(base, a, "resources", "app", "git", "cmd", "git.exe"); if (fs.existsSync(g)) { GIT = g; return; } }
  } catch (e) {}
})();
/* Your style settings live in the brain itself (weights 34 and 35), so the
   game's computer plays that way too. Slider 0-100 -> weight 0-80. */
function applyStyle() {
  const W = currentWeights(); if (W.length < 36) { return; }
  const dev = Math.round(S.settings.useAllPieces * 0.8), agg = Math.round(S.settings.aggression * 0.8);
  if (W[34] === dev && W[35] === agg) { return; }
  W[34] = dev; W[35] = agg;
  let src = fs.readFileSync(ENGINE, "utf8");
  src = src.replace(/var EVAL_W = \[[^\]]*\];/, "var EVAL_W = [" + W.join(",  ") + "];");
  fs.writeFileSync(ENGINE, src);
  log("Style set: use all pieces " + S.settings.useAllPieces + ", aggression " + S.settings.aggression + " (applies from the next round; synced with the next kept brain, or Sync now).");
}
function git(args) {
  return new Promise(res => execFile(GIT, ["-C", ROOT].concat(args), { timeout: 120000 }, (err, out, errOut) => res({ ok: !err, out: (out || "") + (errOut || "") })));
}
/* Sync never leaves the repo broken: if GitHub has newer game files, it
   takes them and re-applies the latest kept brain on top, then pushes. */
async function repairRepo() {
  const gd = path.join(ROOT, ".git");
  if (fs.existsSync(path.join(gd, "rebase-merge")) || fs.existsSync(path.join(gd, "rebase-apply"))) { await git(["rebase", "--abort"]); log("Repaired an unfinished sync."); }
  if (fs.existsSync(path.join(gd, "MERGE_HEAD"))) { await git(["merge", "--abort"]); }
}
async function sync(why) {
  const prevPhase = live.phase; live.phase = "Syncing to GitHub";
  try { return await syncInner(why); } finally { if (live.phase === "Syncing to GitHub") { live.phase = live.running ? prevPhase : "Idle"; } }
}
async function syncInner(why) {
  await repairRepo();
  let latest = null;
  try { latest = JSON.parse(fs.readFileSync(path.join(BRAINS, "latest.json"), "utf8")); } catch (e) {}
  let r = await git(["fetch", "origin"]);
  if (!r.ok) { log("Sync: can't reach GitHub right now (offline?). Will try again with the next kept brain."); return false; }
  const keep = {};
  try { fs.readdirSync(BRAINS).forEach(f => { keep[f] = fs.readFileSync(path.join(BRAINS, f)); }); } catch (e) {}
  r = await git(["reset", "--hard", "origin/main"]);
  if (!r.ok) { log("Sync: couldn't update from GitHub: " + r.out.trim().slice(0, 300)); return false; }
  fs.mkdirSync(BRAINS, { recursive: true });
  Object.keys(keep).forEach(f => fs.writeFileSync(path.join(BRAINS, f), keep[f]));
  if (latest && Array.isArray(latest.weights)) { applyBrainToEngine(latest.weights); stampIndex(); } else { applyStyle(); }
  await git(["add", "js/engine.js", "index.html", "brains/trained"]);
  r = await git(["commit", "-m", why || "Trainer: new brain"]);
  if (!r.ok && !/nothing to commit/.test(r.out)) { log("Sync: commit failed: " + r.out.trim().slice(0, 300)); return false; }
  r = await git(["push", "origin", "HEAD:main"]);
  if (!r.ok) { log("Sync: push failed (check you're signed in to GitHub in GitHub Desktop): " + r.out.trim().slice(0, 300)); return false; }
  log("Synced to GitHub."); return true;
}

async function trainLoop() {
  live.running = true; live.stopping = false; live.startedAt = Date.now();
  const cfg = S.settings; ensurePool(cfg.cores); await repairRepo(); applyStyle();
  log("Training started on " + cfg.cores + " cores.");
  try {
    while (!live.stopping) {
      const round = S.round + 1, W0 = currentWeights();
      /* 1. self-play */
      live.phase = "Round " + round + ": self-play"; live.done = 0; live.total = cfg.selfGames;
      const sj = batches(cfg.selfGames, 10).map(n => ({ kind: "self", n: n, depth: cfg.selfDepth, W: W0, rnd: cfg.openingVariety }));
      const sr = await runJobs(sj, (job) => { live.done += job.n; live.gamesPlayed += job.n; });
      if (live.stopping) { break; }
      const X = [], y = []; let w = 0, b = 0, d = 0;
      sr.forEach(m => { m.X.forEach(r => X.push(r)); m.y.forEach(v => y.push(v)); w += m.w; b += m.b; d += m.d; });
      log("Round " + round + ": " + cfg.selfGames + " self-play games (White " + w + ", Black " + b + ", draws " + d + "), " + X.length + " positions.");
      /* 2. fit */
      live.phase = "Round " + round + ": learning"; live.done = 0; live.total = 1;
      /* Move only part of the way toward the new fit: big jumps learn noise and
         lose to the current brain; small steps keep improving round after round. */
      const Wf = fit(X, y, W0), st = Math.max(0.05, Math.min(1, +cfg.learnStep || 0.35));
      const Wn = W0.map((v, j) => Math.round((v + st * (Wf[j] - v)) * 100) / 100);
      if (live.stopping) { break; }
      /* 3. test: new brain vs current */
      live.phase = "Round " + round + ": new brain vs current"; live.done = 0; live.total = cfg.matchGames;
      let off = 0;
      const mj = batches(cfg.matchGames, 4).map(n => { const j = { kind: "match", n: n, depth: cfg.matchDepth, Wnew: Wn, Wold: W0, offset: off, rnd: cfg.openingVariety }; off += n; return j; });
      const mr = await runJobs(mj, (job) => { live.done += job.n; live.gamesPlayed += job.n; });
      if (live.stopping) { break; }
      let nw = 0, ow = 0, dr = 0; mr.forEach(m => { nw += m.newWins; ow += m.oldWins; dr += m.draws; });
      const share = nw + ow ? nw / (nw + ow) : 0;
      const kept = share >= cfg.minEdge;
      S.round = round;
      S.history.push({ round: round, date: new Date().toISOString(), newWins: nw, oldWins: ow, draws: dr, share: Math.round(share * 1000) / 10, kept: kept });
      log("Round " + round + ": new " + nw + " - current " + ow + " (draws " + dr + ") = " + (share * 100).toFixed(1) + "% -> " + (kept ? "KEPT" : "rejected"));
      if (kept) {
        writeBrain(Wn, round, { newWins: nw, oldWins: ow, draws: dr });
        log("Round " + round + ": new brain written into js/engine.js.");
        if (cfg.autoSync) { await sync("Trainer: round " + round + " brain (won " + nw + "-" + ow + ")"); }
      }
      save();
    }
  } catch (e) { log("Error: " + (e && e.message || e)); }
  live.running = false; live.stopping = false; live.phase = "Idle";
  log("Training stopped.");
}

/* ---------- web UI ---------- */
const PAGE = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Spyre Trainer</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
body{background:#0e0b09;color:#e9e1d6;font:14px/1.45 -apple-system,Segoe UI,sans-serif;margin:0;padding:24px;max-width:860px;margin:auto}
h1{font:700 28px Georgia,serif;letter-spacing:.06em;color:#d9a531;margin:0 0 4px}.sub{color:#9a8f82;margin-bottom:18px}
.card{border:1px solid #4a3a22;background:#17110c;border-radius:10px;padding:14px 16px;margin-bottom:14px}
button{background:#d9a531;color:#1a1208;border:0;border-radius:8px;padding:10px 18px;font-weight:700;font-size:14px;cursor:pointer;margin-right:8px}
button.alt{background:#2b2218;color:#e9e1d6;border:1px solid #5a4630}button:disabled{opacity:.4;cursor:default}
.bar{height:10px;background:#2b2218;border-radius:6px;overflow:hidden;margin:8px 0}.bar i{display:block;height:100%;background:#d9a531;width:0}
.row{display:flex;gap:18px;flex-wrap:wrap}.row label{display:flex;flex-direction:column;font-size:12px;color:#9a8f82}
input{background:#0e0b09;color:#e9e1d6;border:1px solid #5a4630;border-radius:6px;padding:6px 8px;width:110px;font-size:14px}
table{width:100%;border-collapse:collapse}td,th{padding:4px 6px;border-bottom:1px solid #2b2218;text-align:left;font-size:13px}
.k{color:#7fd18a}.r{color:#b98a7a}pre{white-space:pre-wrap;font:12px/1.5 ui-monospace,Menlo,monospace;color:#cfc6ba;max-height:260px;overflow:auto;margin:0}
.big{font-size:20px;font-weight:700}
</style></head><body>
<h1>SPYRE TRAINER</h1><div class="sub">Teaches the computer by playing itself. Runs offline; keeps a new brain only when it beats the current one.</div>
<div class="card"><div class="big" id="phase">Idle</div><div class="bar"><i id="pb"></i></div><div id="meta" class="sub" style="margin:0"></div>
<div style="margin-top:12px"><button id="go">Start training</button><button id="stop" class="alt">Stop</button><button id="sync" class="alt">Sync now</button></div></div>
<div class="card"><div class="row">
<label>Self-play games / round<input id="selfGames" type="number"></label>
<label>Test games / round<input id="matchGames" type="number"></label>
<label>Self-play depth<input id="selfDepth" type="number" min="1" max="3"></label>
<label>Test depth<input id="matchDepth" type="number" min="1" max="3"></label>
<label>CPU cores<input id="cores" type="number" min="1"></label>
<label>Keep if new wins at least<input id="minEdge" type="number" step="0.01"></label>
<label>Learning step (0.05-1)<input id="learnStep" type="number" step="0.05" min="0.05" max="1"></label>
<label>Auto-sync to GitHub<input id="autoSync" type="checkbox" style="width:auto;margin-top:8px"></label>
</div>
<div style="margin-top:14px;border-top:1px solid #2b2218;padding-top:12px"><b>Play style</b> <span class="sub">(the game's computer plays this way too)</span>
<div class="row" style="margin-top:8px">
<label>Use all pieces (0-100)<input id="useAllPieces" type="number" min="0" max="100"></label>
<label>Aggression (0-100)<input id="aggression" type="number" min="0" max="100"></label>
<label>Opening variety (random first moves)<input id="openingVariety" type="number" min="0" max="8"></label>
</div><div class="sub" style="margin-top:6px">Use all pieces rewards bringing pieces out of their home rows instead of attacking with one or two. Aggression rewards crowding the enemy Empress. Opening variety makes training games start differently so it learns more positions.</div></div>
<div style="margin-top:10px"><button id="saveCfg" class="alt">Save settings</button></div></div>
<div class="card"><b>Strongest pieces</b> <span class="sub">(what the current brain thinks one of each is worth; updates when a brain is kept)</span><div id="pv" style="margin-top:8px"></div></div>
<div class="card"><b>Rounds</b><table id="hist"><tr><th>Round</th><th>New</th><th>Current</th><th>Draws</th><th>Win %</th><th></th></tr></table></div>
<div class="card"><b>Log</b><pre id="log"></pre></div>
<script>
const $=id=>document.getElementById(id);const F=["selfGames","matchGames","selfDepth","matchDepth","cores","minEdge","learnStep","useAllPieces","aggression","openingVariety"];
async function api(p,b){const r=await fetch(p,{method:b?"POST":"GET",headers:{"Content-Type":"application/json"},body:b?JSON.stringify(b):undefined});return r.json();}
let loaded=false;
async function tick(){const s=await api("/state");$("phase").textContent=s.phase;
$("pb").style.width=(s.total?Math.round(100*s.done/s.total):0)+"%";
$("meta").textContent=(s.total?s.done+" / "+s.total+" · ":"")+"Rounds done: "+s.round+" · Brains kept: "+s.history.filter(h=>h.kept).length+" · Games played this session: "+s.gamesPlayed;
$("go").disabled=s.running;$("stop").disabled=!s.running;
if(!loaded){F.forEach(k=>$(k).value=s.settings[k]);$("autoSync").checked=s.settings.autoSync;loaded=true;}
$("hist").innerHTML="<tr><th>Round</th><th>New</th><th>Current</th><th>Draws</th><th>Win %</th><th></th></tr>"+s.history.slice().reverse().map(h=>"<tr><td>"+h.round+"</td><td>"+h.newWins+"</td><td>"+h.oldWins+"</td><td>"+h.draws+"</td><td>"+h.share+"%</td><td class='"+(h.kept?"k'>kept":"r'>rejected")+"</td></tr>").join("");
$("log").textContent=s.log.join("\\n");
const mx=Math.max(1,...s.pieces.map(p=>Math.abs(p.value)));
$("pv").innerHTML=s.pieces.map((p,i)=>{const d=p.value-p.start;return "<div style='display:flex;align-items:center;gap:10px;margin:3px 0'><span style='width:22px;color:#9a8f82'>"+(i+1)+".</span><span style='width:90px'>"+p.name+"</span><span style='flex:1;background:#2b2218;height:12px;border-radius:6px;overflow:hidden'><i style='display:block;height:100%;width:"+Math.max(2,Math.round(100*Math.max(0,p.value)/mx))+"%;background:"+(p.value<0?"#b98a7a":"#d9a531")+"'></i></span><span style='width:60px;text-align:right'>"+p.value+"</span><span style='width:70px;color:"+(d>0?"#7fd18a":d<0?"#b98a7a":"#6a6058")+"'>"+(d?((d>0?"+":"")+d):"")+"</span></div>";}).join("");}
$("go").onclick=()=>api("/start",{});$("stop").onclick=()=>api("/stop",{});$("sync").onclick=()=>api("/sync",{});
$("saveCfg").onclick=()=>{const b={};F.forEach(k=>b[k]=+$(k).value);b.autoSync=$("autoSync").checked;api("/settings",b);};
tick();setInterval(tick,1000);
</script></body></html>`;

const PORT = +process.env.SPYRE_TRAINER_PORT || 4747;
http.createServer((req, res) => {
  let body = "";
  req.on("data", c => { body += c; });
  req.on("end", () => {
    const send = (o) => { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(o)); };
    if (req.url === "/" || req.url === "/index.html") { res.writeHead(200, { "Content-Type": "text/html" }); res.end(PAGE); return; }
    if (req.url === "/state") { send(Object.assign({}, live, { round: S.round, history: S.history, settings: S.settings, pieces: pieceValues() })); return; }
    if (req.method !== "POST") { res.writeHead(404); res.end(); return; }
    if (req.url === "/start") { if (!live.running) { trainLoop(); } send({ ok: true }); return; }
    if (req.url === "/stop") { if (live.running) { live.stopping = true; live.phase = "Stopping after this batch..."; } send({ ok: true }); return; }
    if (req.url === "/sync") { sync("Trainer: sync").then(ok => send({ ok: ok })); return; }
    if (req.url === "/settings") {
      try { const b = JSON.parse(body || "{}"); for (const k in defaults) { if (k in b) { S.settings[k] = b[k]; } } save(); log("Settings saved."); applyStyle(); } catch (e) {}
      send({ ok: true }); return;
    }
    res.writeHead(404); res.end();
  });
}).listen(PORT, "127.0.0.1", () => {
  const url = "http://localhost:" + PORT;
  console.log("Spyre Trainer is running: " + url + "  (close this window to quit)");
  if (!process.env.SPYRE_TRAINER_NO_OPEN) {
    const opener = process.platform === "darwin" ? ["open", [url]] : process.platform === "win32" ? ["cmd", ["/c", "start", "", url]] : ["xdg-open", [url]];
    execFile(opener[0], opener[1], () => {});
  }
  if (process.argv.includes("--start")) { trainLoop(); }
});
