/* Spyre VFX (Dec 24): the open Spyre's beam, smoke, sparks, pit and the
   pulsing purple light on the board. Adapted from ChatGPT's approved
   Canvas preview (Notion: "Spyre VFX — Claude implementation handoff").
   Rendering only: no rules, no clocks. The existing lightning (spyreStrike
   in game.js) is untouched and still draws on top.

   Coordinates: a 700 x 700 reference square = the active 7 x 7 board
   (squares b2..h8), so one tile = 100 units and the Spyre is 300..400.
   game.js calls SpyreVFX.frame() from its existing pillar loop. */
var SpyreVFX = (function () {
  function createState(random) {
    random = random || Math.random;
    var pulse = 0.65, target = 0.65, nextPulse = 0, high = false;
    var eyes = null, nextEyes = 2 + random() * 2, previousTime = null, surgeUntil = -1;
    return {
      surge: function (t) { surgeUntil = t + 0.9; target = 1.05; nextPulse = t + 0.9; high = true; },
      update: function (t) {
        var dt = previousTime === null ? 1 / 60 : Math.max(0, Math.min(0.1, t - previousTime));
        previousTime = t;
        if (t > nextPulse) {
          high = !high;
          target = high ? 0.82 + random() * 0.23 : 0.20 + random() * 0.24;
          nextPulse = t + (high ? 0.15 : 0.2) + random() * (high ? 0.37 : 0.65);
        }
        pulse += (target - pulse) * (1 - Math.pow(0.85, dt * 60));
        if (t > nextEyes) {
          eyes = { start: t, side: random() < 0.5 ? -1 : 1, vertical: random() < 0.75 ? 1 : -1, duration: 1.2 + random() * 0.85 };
          nextEyes = t + 4.5 + random() * 7;
        }
        var e = null;
        if (eyes && t - eyes.start < eyes.duration) { e = { side: eyes.side, vertical: eyes.vertical, duration: eyes.duration, age: t - eyes.start }; }
        return { pulse: pulse, eyes: e };
      }
    };
  }
  /* Pre-drawn glow dots: same look as shadowBlur, far cheaper per frame. */
  var sprites = {};
  function glowSprite(core, glow) {
    var key = core + glow;
    if (sprites[key]) { return sprites[key]; }
    var n = 64, c = document.createElement("canvas"); c.width = c.height = n;
    var g = c.getContext("2d"), m = n / 2;
    var rg = g.createRadialGradient(m, m, 0, m, m, m);
    rg.addColorStop(0, core); rg.addColorStop(0.18, core); rg.addColorStop(0.32, glow); rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg; g.fillRect(0, 0, n, n);
    sprites[key] = c; return c;
  }
  function inBoardSpace(g, R, fn) {
    g.save();
    try { g.translate(R.x, R.y); g.scale(R.size / 700, R.size / 700); fn(); } finally { g.restore(); }
  }
  function powerOf(anim) { return Math.max(0, Math.min(1, ((anim.pulse == null ? 0.8 : anim.pulse) - 0.2) / 0.85)); }

  /* Layer 1: over the tiles, under the pieces. The caller clips to the squares still standing. */
  function lighting(g, R, t, anim) {
    inBoardSpace(g, R, function () {
      var x = 350, y = 350, power = powerOf(anim);
      var light = g.createRadialGradient(x, y, 10, x, y, 470);
      light.addColorStop(0, "rgba(12,3,23,.04)");
      light.addColorStop(0.18, "rgba(15,6,28," + (0.24 - power * 0.20) + ")");
      light.addColorStop(0.42, "rgba(13,7,24," + (0.56 - power * 0.32) + ")");
      light.addColorStop(0.75, "rgba(10,7,17," + (0.80 - power * 0.3) + ")");
      light.addColorStop(1, "rgba(7,5,12," + (0.87 - power * 0.26) + ")");
      g.fillStyle = light; g.fillRect(-100, -100, 900, 900);
      var bounce = g.createRadialGradient(x, y, 0, x, y, 255);
      bounce.addColorStop(0, "rgba(202,134,255," + (0.26 + power * 0.47) + ")");
      bounce.addColorStop(0.24, "rgba(161,70,240," + (0.10 + power * 0.45) + ")");
      bounce.addColorStop(0.58, "rgba(103,42,178," + (0.025 + power * 0.20) + ")");
      bounce.addColorStop(1, "rgba(90,30,160,0)");
      g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = bounce; g.fillRect(-100, -100, 900, 900); g.restore();
    });
  }

  /* Layer 2: the centre square becomes a deep pit of moving purple cloud. */
  function pit(g, R, t, anim, showEyes) {
    inBoardSpace(g, R, function () {
      var x = 350, y = 350;
      g.save(); g.beginPath(); g.rect(301, 301, 98, 98); g.clip(); g.fillStyle = "#0b0414"; g.fillRect(300, 300, 100, 100);
      for (var i = 0; i < 34; i++) {
        var a = i * 2.399 + t * (0.13 + i % 4 * 0.03), r = 10 + i % 9 * 4, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        var z = 17 + i % 5 * 4, q = g.createRadialGradient(px, py, 1, px, py, z);
        q.addColorStop(0, i % 5 ? "#7326c080" : "#e5b0ffaa"); q.addColorStop(1, "#34105a00");
        g.fillStyle = q; g.fillRect(px - z, py - z, z * 2, z * 2);
      }
      g.strokeStyle = "#160a1a"; g.lineWidth = 8; g.strokeRect(301, 301, 98, 98); g.restore();
      /* now and then, two tiny eyes blink in the dark */
      if (showEyes && anim.eyes) {
        var e = anim.eyes, age = e.age, p = age / e.duration;
        var fade = Math.min(1, age * 5, Math.max(0, (1 - p) * 5));
        var blink = 1 - 0.94 * Math.exp(-Math.pow((p - 0.53) / 0.052, 2));
        var ex = x + e.side * (30 + Math.sin(age * 2.5) * 2), ey = y + e.vertical * (29 + Math.sin(age * 1.9 + e.side) * 2) - age * 1.3;
        g.save(); g.beginPath(); g.rect(305, 305, 90, 90); g.clip(); g.globalCompositeOperation = "screen";
        [-1, 1].forEach(function (sign) {
          var xx = ex + sign * 5.0;
          g.globalAlpha = fade; g.shadowColor = "#c99aff"; g.shadowBlur = 7; g.fillStyle = "#c6a1ff";
          g.beginPath(); g.ellipse(xx, ey, 2.65, Math.max(0.15, 2.2 * blink), 0, 0, Math.PI * 2); g.fill();
          g.shadowBlur = 2; g.fillStyle = "#fff9ff";
          g.beginPath(); g.ellipse(xx, ey, 1.55, Math.max(0.12, 1.4 * blink), 0, 0, Math.PI * 2); g.fill();
        });
        g.restore();
      }
    });
  }

  /* Layer 3: over the pieces, fading as it rises so the top pieces stay readable.
     top = where the beam starts, in reference units (-100 = top of the 9x9 board). */
  function beam(g, R, t, anim, top, seed) {
    seed = seed || 17;
    inBoardSpace(g, R, function () {
      var x = 350, y = 350, power = powerOf(anim), H = y - top;
      var rnd = function (n) { var q = Math.sin(n * 78.233 + seed * 11.17) * 43758.5453; return q - Math.floor(q); };
      g.save(); g.beginPath(); g.rect(x - 49, top, 98, H + 10); g.clip(); g.globalCompositeOperation = "screen";
      var halo = g.createLinearGradient(x - 49, 0, x + 49, 0);
      halo.addColorStop(0, "rgba(145,55,240,0)"); halo.addColorStop(0.20, "rgba(145,55,240,.18)"); halo.addColorStop(0.5, "rgba(180,80,255,.84)");
      halo.addColorStop(0.80, "rgba(145,55,240,.18)"); halo.addColorStop(1, "rgba(145,55,240,0)");
      g.fillStyle = halo;
      var row;
      for (row = 0; row < H; row += 2) { g.globalAlpha = (0.22 + power * 0.78) * (0.08 + 0.92 * Math.pow(row / H, 0.82)); g.fillRect(x - 49, top + row, 98, 2); }
      g.globalAlpha = 1;
      var bm = g.createLinearGradient(x - 19, 0, x + 19, 0);
      bm.addColorStop(0, "rgba(200,140,255,0)"); bm.addColorStop(0.16, "rgba(234,205,255,.85)"); bm.addColorStop(0.28, "#fffaff");
      bm.addColorStop(0.72, "#fffaff"); bm.addColorStop(0.84, "rgba(234,205,255,.85)"); bm.addColorStop(1, "rgba(200,140,255,0)");
      g.fillStyle = bm;
      for (row = 0; row < H; row += 2) { g.globalAlpha = (0.53 + 0.47 * power) * (0.09 + 0.91 * Math.pow(row / H, 0.90)); g.fillRect(x - 19, top + row, 38, 2); }
      g.globalAlpha = 1;
      /* rising smoke */
      var k, p, a, j;
      for (k = 0; k < 14; k++) {
        p = (t * (0.29 + k % 3 * 0.06) + k * 0.21) % 1; a = Math.sin(Math.PI * p) * Math.pow(1 - p, 0.65);
        var cy = y - p * H, off = Math.sin(t * 1.4 + k * 2.3 + p * 8) * 32;
        g.beginPath();
        for (j = 0; j < 50; j++) {
          var qq = j / 49, yy = cy + qq * 85, xx = x + off + Math.sin(qq * 5 + t * 1.9 + k) * 11 + Math.cos(qq * 10 - t * 0.7 + k * 2) * 5;
          if (!j) { g.moveTo(xx, yy); } else { g.lineTo(xx, yy); }
        }
        var f = g.createLinearGradient(0, cy, 0, cy + 85);
        f.addColorStop(0, "rgba(170,95,255,0)"); f.addColorStop(0.35, "rgba(193,130,255," + a * 0.94 + ")");
        f.addColorStop(0.65, "rgba(132,54,224," + a * 0.86 + ")"); f.addColorStop(1, "rgba(145,70,245,0)");
        g.strokeStyle = f; g.lineCap = "round";
        g.globalAlpha = 0.35; g.lineWidth = 22 + k % 4 * 2; g.stroke(); g.globalAlpha = 1;
        g.lineWidth = 10 + k % 4 * 2; g.stroke();
        g.lineWidth = 2; g.strokeStyle = "rgba(236,208,255," + a * 0.33 + ")"; g.stroke();
      }
      /* white energy dots drifting up */
      var dot = glowSprite("rgba(255,250,255,1)", "rgba(189,125,255,0.55)");
      for (k = 0; k < 60; k++) {
        p = (t * (0.24 + k % 5 * 0.037) + k * 0.173) % 1; a = Math.min(1, p * 9) * Math.pow(1 - p, 0.9);
        var dr = (1 + k % 4 * 0.42) * 5.5;
        g.globalAlpha = a; g.drawImage(dot, x + Math.sin(p * 8 + k * 2.4 + t * 0.65) * (9 + k % 5 * 6) - dr, y - p * H - dr, dr * 2, dr * 2);
      }
      g.globalAlpha = 1;
      /* white-hot sparks erupting at the base */
      var flare = g.createRadialGradient(x, y, 0, x, y, 28 + power * 13);
      flare.addColorStop(0, "rgba(255,255,255," + (0.55 + power * 0.40) + ")");
      flare.addColorStop(0.2, "rgba(237,203,255," + (0.20 + power * 0.47) + ")");
      flare.addColorStop(1, "rgba(170,75,255,0)");
      g.fillStyle = flare; g.fillRect(x - 45, y - 45, 90, 55);
      var spk = glowSprite("rgba(255,255,255,1)", "rgba(255,255,255,0.35)");
      for (k = 0; k < 48; k++) {
        var speed = 1.6 + rnd(k + 310) * 2.2; p = (t * speed + rnd(k + 100)) % 1;
        var burst = Math.sin(k * 14.72), dist = 20 + rnd(k + 280) * 25, dx = burst * dist, rise = 20 + rnd(k + 40) * 72;
        var sx = x + dx * p, sy = y - p * rise, alpha = Math.pow(1 - p, 0.8) * (0.58 + 0.42 * power);
        if (alpha < 0.12) { continue; }
        var lw = 1.5 + rnd(k + 20) * 1.5;
        g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx - dx * 0.13, sy + rise * 0.13);
        g.strokeStyle = "rgba(255,255,255," + alpha * 0.3 + ")"; g.lineWidth = lw + 5; g.stroke();
        g.strokeStyle = "rgba(255,255,255," + alpha + ")"; g.lineWidth = lw; g.stroke();
        var sr = (1 + rnd(k + 30) * 1.3) * 4.5;
        g.globalAlpha = alpha; g.drawImage(spk, sx - sr, sy - sr, sr * 2, sr * 2); g.globalAlpha = 1;
      }
      g.restore();
    });
  }

  /* ---- game glue: two canvases in the board, driven by game.js ---- */
  var low = null, high = null, state = null, t0 = 0, lastW = 0, lastDpr = 0, showing = false;
  function make(board, cls) {
    var c = document.createElement("canvas");
    c.className = "spyreVfx " + cls; c.setAttribute("aria-hidden", "true");
    board.appendChild(c); return c;
  }
  /* opts: board, open(r,c) -> square still standing, still (reduced motion) */
  function frame(opts) {
    var board = opts.board;
    if (!low || !low.isConnected) { low = make(board, "vfxLow"); high = make(board, "vfxHigh"); }
    if (!showing) { showing = true; state = createState(); t0 = performance.now(); low.classList.add("on"); high.classList.add("on"); }
    /* glow and smoke don't need full resolution: cap the canvas at ~760 px across */
    var W = board.clientWidth, dpr = Math.min(window.devicePixelRatio || 1, 2, 760 / Math.max(1, W));
    if (W !== lastW || dpr !== lastDpr) {
      lastW = W; lastDpr = dpr;
      [low, high].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(W * dpr); });
    }
    var t = opts.still ? 2.2 : (performance.now() - t0) / 1000;
    var anim = state.update(t), S = W / 9, R = { x: S, y: S, size: 7 * S };
    var g = low.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, W);
    g.save(); g.beginPath();
    for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { if (opts.open(r, c)) { g.rect(c * S, r * S, S, S); } } }
    g.clip(); lighting(g, R, t, anim); g.restore();
    pit(g, R, t, anim, opts.eyes !== false);
    var h = high.getContext("2d");
    h.setTransform(dpr, 0, 0, dpr, 0, 0); h.clearRect(0, 0, W, W);
    beam(h, R, t, anim, -100);
  }
  function hide() {
    if (!showing) { return; }
    showing = false;
    if (low) { low.classList.remove("on"); high.classList.remove("on"); }
  }
  function surge() { if (state && showing) { state.surge((performance.now() - t0) / 1000); } }
  return { frame: frame, hide: hide, surge: surge, createState: createState, lighting: lighting, pit: pit, beam: beam };
})();
