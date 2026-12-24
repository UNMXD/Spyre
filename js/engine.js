/* Spyre rules engine: board, moves, bots. No screen code. Also loaded by the test tools in node. */

"use strict";
/* Helmfall, cheapest functional build. 9x9, simple balanced setup: one
   straight guard line (Gargoyle Archer Spear Templar Wall Templar Spear Archer
   Gargoyle), Empress centered one row behind the Wall with a cushion row
   behind her, and 4 Vanguards screening the front on columns 2/4/6/8,
   leaving open lanes on 1/3/5/7/9. One empty center row between the
   screens. White at bottom, moving up. Falls off any edge, any row. */
var ALL_DIRS = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
var ORTHO_DIRS = [[-1,0],[0,-1],[0,1],[1,0]];
var DIAG_DIRS = [[-1,-1],[-1,1],[1,-1],[1,1]];
var NAME = { crumble:"the crumbling edge", wraith:"Neverbourne", archer:"Birdsong", gargoyle:"Gargoyle", highguard:"Templar", spear:"Spear", wall:"Wall", mage:"Mage", queen:"Empress", infantry:"Vanguard", brute:"Broth" };
var GUARD_LINE = ["gargoyle","archer","spear","highguard","wall","highguard","spear","archer","gargoyle"];

/* The tower keeps crumbling: every CRUMBLE_EVERY half-moves (20 moves
   each) the outer ring falls away, 9x9 -> 7x7 -> 5x5 -> 3x3. RING is how many rings are gone (0 or 1);
   every rule below reads the board through inside/isCorner/edgeDist,
   so the whole game shrinks to 7x7 with new blocked corners. */
var RING = 0, CRUMBLE_EVERY = 40, MAX_RING = 1; /* one collapse, right after Black's 20th move: both sides get 20 moves */
/* Half-moves left until the next ring falls (Infinity once 3x3). */
function crumbleLeft(ply) {
  if (RING >= MAX_RING) { return Infinity; }
  return (Math.floor(ply / CRUMBLE_EVERY) + 1) * CRUMBLE_EVERY - ply;
}
function inside(r, c) {
  return r >= RING && r < 9 - RING && c >= RING && c < 9 - RING;
}
/* The four corner squares are black blocked terrain: no piece can
   enter, or be pushed, pulled, or shot into them. */
/* A square a pushed piece falls from: off the board, or a black corner
   (the corners are open drops; nothing can step into them). */
/* Fat Foot holes (Dec 23): a Broth can stomp a permanent hole once per game.
   Holes live in a hidden 10th row of the board (board[9] = list of r*9+c),
   so every copy, undo snapshot, save and worker message carries them.
   HOLES is the list for the board being worked on: functions that take a
   board call useHoles(board) first, and isCorner() treats a hole as a drop. */
var HOLES = null, FAT_FOOT = false; /* off (Dec 23): holes ruined the terrain; Broth's 2nd special is being redesigned */
function useHoles(b) { HOLES = b && b[9] && b[9].length ? b[9] : null; }
function isHole(r, c) { return !!HOLES && HOLES.indexOf(r * 9 + c) >= 0; }
function drop(r, c) { return !inside(r, c) || isCorner(r, c); }
/* The pyre lights in the center after move 30 (half-move 60). */
var PYRE_AT = 40, PYRE_LIT = false; /* the Spyre bursts alight with the collapse, after Black's 20th move */
function isCorner(r, c) {
  /* Once the pyre is lit, the center square is a drop too. */
  if (PYRE_LIT && r === 4 && c === 4) { return true; }
  if (HOLES && isHole(r, c)) { return true; }
  return (r === RING || r === 8 - RING) && (c === RING || c === 8 - RING);
}
function opponent(color) { return color === "w" ? "b" : "w"; }
function edgeDist(r, c) {
  return Math.max(0, Math.min(r - RING, 8 - RING - r, c - RING, 8 - RING - c));
}
/* Drop the outer ring: everything standing on it falls. Returns the new
   board and the fallen pieces; RING must already be raised. */
function crumble(board) {
  useHoles(board);
  var next = cloneBoard(board), fallen = [];
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      if (next[r][c] && (!inside(r, c) || isCorner(r, c))) {
        fallen.push(next[r][c]); next[r][c] = null; /* new corners fall too */
      }
    }
  }
  return { board: next, fallen: fallen };
}
function emptyBoard() {
  var b = [];
  for (var r = 0; r < 9; r++) { b.push([null,null,null,null,null,null,null,null,null]); }
  return b;
}
/* Starting formation: two ranks, like chess. Back rank (b-h): Archer,
   Gargoyle, Templar, Empress, Templar, Gargoyle, Archer. Front rank:
   Vanguard, Spear, Vanguard, Wall, Vanguard, Spear, Vanguard. The a and
   i files start empty. Black mirrors White. */
var BACK_ROW = [null, "archer", "gargoyle", "highguard", "queen", "highguard", "gargoyle", "archer", null];
var GUARD_ROW = [null, "infantry", "spear", "infantry", "mage", "infantry", "spear", "infantry", null];
/* Formations to play-test. Each is a back row and a front row (b..h);
   Black mirrors White. Two of them bring in trial pieces. */
var FORMATIONS = [
  { id: "crown", name: "Iron Crown", desc: "The classic. Archers on the wings, Gargoyles beside the Templars.",
    back: [null, "archer", "gargoyle", "highguard", "queen", "highguard", "gargoyle", "archer", null],
    front: [null, "infantry", "spear", "infantry", "wall", "infantry", "spear", "infantry", null] },
  { id: "ember", name: "Ember Gate", desc: "12 pieces. Gargoyles on the wings, Archers hidden behind the Spears, open flanks.",
    back: [null, "gargoyle", "archer", "highguard", "queen", "highguard", "archer", "gargoyle", null],
    front: [null, null, "spear", "infantry", "wall", "infantry", "spear", null, null] },
  { id: "wolves", name: "Wolf Pack", desc: "All-out attack: four Spears up front, only two Vanguards.",
    back: [null, "archer", "gargoyle", "highguard", "queen", "highguard", "gargoyle", "archer", null],
    front: [null, "spear", "infantry", "spear", "wall", "spear", "infantry", "spear", null] },
  { id: "haunt", name: "Stone Keep", desc: "The standard formation.",
    back: [null, "gargoyle", "wraith", "highguard", "queen", "highguard", "wraith", "gargoyle", null],
    front: [null, "archer", "brute", "infantry", "mage", "infantry", "brute", "archer", null] },
  { id: "hauntB", name: "Stone Keep B", desc: "Test: a Templar front and centre, the Mage beside the Empress.",
    back: [null, "gargoyle", "wraith", "mage", "queen", "highguard", "wraith", "gargoyle", null],
    front: [null, "archer", "infantry", "brute", "highguard", "brute", "infantry", "archer", null] }
];
var FORMATION_ID = "haunt";
function setFormation(id) {
  for (var fi = 0; fi < FORMATIONS.length; fi++) {
    if (FORMATIONS[fi].id === id) {
      FORMATION_ID = id; BACK_ROW = FORMATIONS[fi].back.slice(); GUARD_ROW = FORMATIONS[fi].front.slice();
    }
  }
}
setFormation(FORMATION_ID); /* the standard formation */
/* Petrified: a piece straight beside (not diagonal) an enemy Wraith can't
   move or act. Wraiths can't be petrified, and a piece straight beside one
   of its own Wraiths used to be warded (cut to keep it simple). */
/* Spell Break: the Mage links to ONE of his own pieces that is pinned or
   petrified (the closest piece in any straight or diagonal line, any
   distance). The pin is lifted, and while the link holds that piece can't
   be petrified. The link (a line of light) holds until the piece or the
   Mage moves, or something steps into the line between them. */
var SPELL_TOKEN = 1;
function spellLine(board, mr, mc, r, c) {
  var dr = r - mr, dc = c - mc, n = Math.max(Math.abs(dr), Math.abs(dc));
  if (!n || (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc))) { return false; }
  var sr = dr / n, sc = dc / n;
  for (var k = 1; k < n; k++) { if (board[mr + sr * k][mc + sc * k]) { return false; } }
  return true;
}
function linkedMage(board, r, c) {
  var q = board[r][c];
  if (!q || !q.bless) { return null; }
  for (var mr = 0; mr < 9; mr++) { for (var mc = 0; mc < 9; mc++) {
    var m = board[mr][mc];
    if (m && m.type === "mage" && m.color === q.color && m.link && m.link.r === r && m.link.c === c &&
        m.link.token === q.bless && spellLine(board, mr, mc, r, c)) { return { r: mr, c: mc }; }
  } }
  return null;
}
/* Mage ward (Dec 21): an ally straight beside a Mage (not diagonal) can't be
   petrified. A pinned Mage can't ward, the same way a pinned Wraith can't petrify. */
/* Dec 21 (later): Ward removed from the Mage at Bobby's request. Kept off by
   this switch so it can come back; the shield badge and gaze effects follow it. */
var MAGE_WARD = false;
function mageWard(board, r, c) {
  if (!MAGE_WARD) { return null; }
  var q = board[r][c]; if (!q) { return null; }
  for (var i = 0; i < 4; i++) {
    var mr = r + [1, -1, 0, 0][i], mc = c + [0, 0, 1, -1][i], m = inside(mr, mc) && board[mr][mc];
    if (m && m.type === "mage" && m.color === q.color && !m.pinned) { return { r: mr, c: mc }; }
  }
  return null;
}
function warded(board, r, c) { return !!linkedMage(board, r, c) || !!mageWard(board, r, c); }
function haunted(board, r, c, color, depth) {
  var p0 = board[r][c];
  if (p0 && (p0.type === "wraith" || p0.type === "wall" || p0.type === "queen" || p0.type === "mage")) { return false; } /* the Mage is immune too */ /* Wraiths, Walls and the Empress (who never moves anyway) are never petrified */
  var enemyWraith = false;
  for (var hi = 0; hi < 4; hi++) {
    var hr = r + [1, -1, 0, 0][hi], hc = c + [0, 0, 1, -1][hi];
    if (inside(hr, hc) && board[hr][hc] && board[hr][hc].type === "wraith") {
      if (board[hr][hc].color !== color && !board[hr][hc].pinned) { enemyWraith = true; } /* a pinned Wraith can't petrify */
    }
  }
  return enemyWraith && !warded(board, r, c, color, depth);
}
function initialBoard() {
  var board = emptyBoard();
  [["w", 6, 7], ["b", 2, 1]].forEach(function (s) {
    var col = s[0], front = s[1], back = s[2];
    for (var c = 0; c < 9; c++) {
      if (GUARD_ROW[c]) { board[front][c] = { type: GUARD_ROW[c], color: col, id: "f" + c }; }
      if (BACK_ROW[c]) { board[back][c] = { type: BACK_ROW[c], color: col, id: "b" + c }; }
    }
  });
  return board;
}
function cloneBoard(board) { return board.map(function (row) { return row.slice(); }); }
/* Raise: the Mage brings back one of his side's fallen pieces onto his own
   square and is gone himself. The fallen are worked out from the board: the
   starting army minus what is still standing. Never the Empress (her fall
   ends the game) or a Mage. RAISE_POOL overrides this (puzzles, setups). */
var RAISE_POOL = null, RAISE_SEQ = 0;
function fallenTypes(board, color) {
  if (RAISE_POOL) { return (RAISE_POOL[color] || []).slice(); }
  var start = {}, out = [];
  BACK_ROW.concat(GUARD_ROW).forEach(function (t) { if (t) { start[t] = (start[t] || 0) + 1; } });
  for (var t in start) {
    if (t === "queen" || t === "mage") { continue; }
    if (countType(board, color, t) < start[t]) { out.push(t); }
  }
  return out;
}

var PROMOTION = false; /* cut to keep the game lean; flip to true to bring it back */
var PROMOTE_TO = ["highguard", "spear", "archer", "gargoyle", "mage", "infantry"]; /* plus trial pieces in their formations */
function countType(board, color, type) {
  var n = 0;
  for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { var q = board[r][c]; if (q && q.color === color && q.type === type) { n++; } } }
  return n;
}
/* The Templar's unbreakable shield: nothing moves him but himself (and his
   swap/Recall with the Empress). He can still be pinned. */
var SACRIFICE = true; /* Dec 24: Sacrifice only straight back (enemy in front, drop behind him); no more from the side on any edge */
function shielded(q) { return false; } /* Templar is no longer unmovable: anyone can shove or pull him. He only blocks arrows (see the shot code). */
function baseMoves(board, color) {
  useHoles(board);
  var moves = [];
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      var p = board[r][c];
      if (!p || p.color !== color || p.type === "queen" || p.pinned) { continue; }
      if (haunted(board, r, c, color)) { continue; } /* petrified by an enemy Wraith */
      var i, dr, dc, tr, tc, target;
      var seen = {};
      /* Templar Recall: each Templar can bring his own Empress to his square
         from anywhere on the board, once per game each: they trade places and he is marked as used. A pinned or petrified
         Templar can't (he can't act at all), so shut them down to stop it.
         (Beside her it's just his normal swap.) */
      if (p.type === "highguard" && !p.recalled) {
        var rq = queenPos(board, color);
        if (rq && Math.max(Math.abs(rq.r - r), Math.abs(rq.c - c)) > 1) {
          moves.push({ fromR: r, fromC: c, toR: rq.r, toC: rq.c, kind: "swap", recall: true });
        }
      }
      /* Fat Foot: once per game, a Broth stomps an empty square beside him
         into a permanent hole (never the Spyre's square). */
      if (p.type === "brute" && FAT_FOOT && !p.stomped) {
        for (var fi = 0; fi < ALL_DIRS.length; fi++) {
          var fr = r + ALL_DIRS[fi][0], fc = c + ALL_DIRS[fi][1];
          if (!inside(fr, fc) || isCorner(fr, fc) || board[fr][fc] || (fr === 4 && fc === 4)) { continue; }
          moves.push({ fromR: r, fromC: c, toR: fr, toC: fc, kind: "stomp" });
        }
      }
      function addStep(rr, cc, kind) {
        if (!inside(rr, cc) || isCorner(rr, cc) || board[rr][cc]) { return; }
        var key = rr + "," + cc;
        if (seen[key]) { return; }
        seen[key] = true;
        moves.push({ fromR: r, fromC: c, toR: rr, toC: cc, kind: kind || "move" });
      }
      /* Vanguard: steps only 1 square straight forward into empty, but
         can push any adjacent enemy piece (never an enemy Wall, never
         a friendly piece) 1 square directly away in any direction,
         if the square beyond is empty (not a corner) or off the
         board, advancing into the enemy's square. Its own Wall it
         can push only straight forward, into an empty square, never
         off the board. Sideways or back it moves only by pushing an
         adjacent enemy. */
      if (p.type === "infantry" && false) { /* old Vanguard; now moves like the Spear did */
        var fwdI = color === "w" ? -1 : 1;
        /* Steps 1 square straight: forward, back, left or right, so he
           can step off a ring before it falls. */
        addStep(r + fwdI, c);
        /* Pushes in all 8 directions. */
        for (i = 0; i < ALL_DIRS.length; i++) {
          dr = ALL_DIRS[i][0]; dc = ALL_DIRS[i][1];
          tr = r + dr; tc = c + dc;
          if (!inside(tr, tc)) { continue; }
          target = board[tr][tc];
          if (!target) { continue; }
          if (target.color === color) {
            {
              /* Own pieces too, like every pusher: 1 square directly
                 away, never off the board. */
              var ofr = tr + dr, ofc = tc + dc;
              if (inside(ofr, ofc) && !isCorner(ofr, ofc) && !board[ofr][ofc]) {
                moves.push({ fromR: r, fromC: c, toR: tr, toC: tc,
                             kind: "push", dirR: dr, dirC: dc,
                             line: [{ r: tr, c: tc, type: target.type,
                                      color: color }],
                             falls: false });
              }
            }
            continue;
          }
          if (target.type === "wall") { continue; } /* enemies can't move a Wall */
          var ier = tr + dr, iec = tc + dc;
          if (drop(ier, iec) || !board[ier][iec]) {
            moves.push({ fromR: r, fromC: c, toR: tr, toC: tc,
                         kind: "push", dirR: dr, dirC: dc,
                         line: [{ r: tr, c: tc, type: target.type,
                                  color: target.color }],
                         falls: drop(ier, iec) });
          }
        }
        continue;
      }
      /* Wraith (trial): steps 1 square any direction, or leaps in an L
         over anything. It never pushes, pulls or shoots. */
      if (p.type === "wraith") {
        var WL = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
        /* L-leap only, over anything. */
        for (i = 0; i < WL.length; i++) { addStep(r + WL[i][0], c + WL[i][1]); }
        continue;
      }
      /* The Wall steps 1 square like most pieces (it never pushes). */
      /* Plain steps, 1 square in any direction for everyone. Everyone else any
         direction; the Spear can also charge 2 on a diagonal. */
      var dirs = ALL_DIRS;
      for (i = 0; i < dirs.length; i++) {
        dr = dirs[i][0]; dc = dirs[i][1];
        addStep(r + dr, c + dc);
        /* Spear: 1 square any direction, or a 2-square charge on a
           diagonal over an empty square. The straight step lets him
           change square color, so he can reach any square. */
        if ((p.type === "spear" || p.type === "infantry") &&
            inside(r + dr, c + dc) && !isCorner(r + dr, c + dc) && !board[r + dr][c + dc]) {
          addStep(r + dr * 2, c + dc * 2);
          /* Charge attack: a piece 2 squares away on the diagonal is
             pushed 1 square on, and the Spear takes its square. */
          var cR = r + dr * 2, cC = c + dc * 2;
          if (inside(cR, cC) && !isCorner(cR, cC) && board[cR][cC]) {
            var ct = board[cR][cC];
            if (!(ct.type === "wall" && ct.color !== color) && !shielded(ct)) {
              var c2R = cR + dr, c2C = cC + dc, cIn = !drop(c2R, c2C);
              if (((cIn && !board[c2R][c2C]) || (!cIn && ct.color !== color))) {
                moves.push({ fromR: r, fromC: c, toR: cR, toC: cC, kind: "push", dirR: dr, dirC: dc, falls: !cIn, charge: true,
                  line: [{ r: cR, c: cC, type: ct.type, color: ct.color }] });
              }
            }
          }
        }
      }
      /* Archer shoot, full range: scan each straight/diagonal line to
         the first piece at any distance (clear squares between). Only
         that one piece can be shot, and only if it is an enemy other
         than a Wall or another Archer; a friend, a Wall, or an Archer
         blocks the line. The shot pushes that piece 1 square directly
         away, if the square beyond is empty or off the board; the
         Archer does not move. */
      if (p.type === "archer") {
        for (i = 0; i < ALL_DIRS.length; i++) {
          dr = ALL_DIRS[i][0]; dc = ALL_DIRS[i][1];
          tr = r + dr; tc = c + dc;
          var viaSpyre = false; /* Dec 21: an arrow that flies through the open Spyre catches purple fire */
          /* The arrow stops at the first enemy it reaches. An enemy is
             pushed 1 square (or pinned in place if something is right
             behind it) and pinned. Walls can't be shot. */
          for (; inside(tr, tc); tr += dr, tc += dc) {
            target = board[tr][tc];
            /* Your own pieces block the arrow, but you can loose a blunt,
               friendly arrow that nudges that ally one square along the line
               (out of danger). No pin. Not off the edge or into the Spyre,
               not a Wall. It CAN move a pinned or petrified ally: a stone
               ally knocked away from the Wraith is free again; a pinned ally
               moves but stays pinned this turn. */
            if (!target) { if (PYRE_LIT && tr === 4 && tc === 4) { viaSpyre = true; } continue; }
            if (target.color === color) { break; } /* your own pieces block the arrow */
            /* A petrified piece is stone: the arrow can't pin it, and it blocks the shot. */
            if (haunted(board, tr, tc, target.color)) { break; }
            /* The Vanguard blocks arrows: he can't be shot, pinned or knocked back by one (he can still be shoved or pulled). */
            /* Dec 23: the Archer CAN shoot a Templar, but his shield laughs it off:
               no pin, no knockback, the turn is simply spent (move.blocked). */
            if (target.type === "highguard") {
              moves.push({ fromR: r, fromC: c, toR: tr, toC: tc, kind: "shoot", targetR: tr, targetC: tc, dirR: dr, dirC: dc,
                           dist: 0, line: [{ r: tr, c: tc, type: target.type, color: target.color }], falls: false, fire: viaSpyre, blocked: true });
              break;
            }
            if (target.color !== color && target.type !== "wall" &&
                (ARCHER_HITS_ARCHER || target.type !== "archer")) {
              var beyondR = tr + dr, beyondC = tc + dc;
              var shotFalls = drop(beyondR, beyondC);
              var shotDist = !shotFalls && board[beyondR][beyondC] ? 0 : 1;
              if (shielded(target)) { shotDist = 0; shotFalls = false; } /* pinned where he stands */
              /* Spyre fire: through the flames the arrow knocks back 2 (stopping
                 early against a piece; off the edge or into the Spyre if it's there). */
              if (viaSpyre && shotDist === 1 && !shotFalls) {
                var b2R = beyondR + dr, b2C = beyondC + dc;
                if (drop(b2R, b2C)) { shotDist = 2; shotFalls = true; }
                else if (!board[b2R][b2C]) { shotDist = 2; }
              }
              moves.push({ fromR: r, fromC: c, toR: tr, toC: tc, kind: "shoot",
                           targetR: tr, targetC: tc, dirR: dr, dirC: dc, dist: shotDist,
                           line: [{ r: tr, c: tc, type: target.type, color: target.color }],
                           falls: shotFalls, fire: viaSpyre });
            }
            break;
          }
        }
      }
      /* Mage: pulls the first piece in a line one square toward him, from at
         least one empty square away. Not another Mage, not a Templar, not a
         stone piece. An enemy can be drawn into a drop (the Spyre); an ally
         never. The Mage himself stays put. */
      if (p.type === "mage") {
        for (i = 0; i < ALL_DIRS.length; i++) {
          dr = ALL_DIRS[i][0]; dc = ALL_DIRS[i][1];
          for (var k = 1; inside(r + dr * k, c + dc * k); k++) { /* range: the whole board, first piece in the line */
            var mt = board[r + dr * k][c + dc * k];
            if (!mt) { continue; }
            if (false) { /* the Mage's pull is gone: Spell Break is his power now */
              var dR = r + dr * (k - 1), dC = c + dc * (k - 1), dFalls = drop(dR, dC);
              if (!(dFalls && mt.color === color)) {
                moves.push({ fromR: r, fromC: c, toR: dR, toC: dC, kind: "draw", targetR: r + dr * k, targetC: c + dc * k,
                             dirR: -dr, dirC: -dc, falls: dFalls,
                             line: [{ r: r + dr * k, c: c + dc * k, type: mt.type, color: mt.color }] });
              }
            }
            break;
          }
        }
        /* Raise: one move per kind of fallen piece. */
        fallenTypes(board, color).forEach(function (ft) {
          moves.push({ fromR: r, fromC: c, toR: r, toC: c, kind: "raise", raise: ft });
        });
        /* Spell Break: the closest piece in each line, if it's his own and pinned or petrified. */
        for (i = 0; i < ALL_DIRS.length; i++) {
          dr = ALL_DIRS[i][0]; dc = ALL_DIRS[i][1];
          for (var sk = 1; inside(r + dr * sk, c + dc * sk); sk++) {
            var st = board[r + dr * sk][c + dc * sk];
            if (!st) { continue; }
            if (false && st.color === color && (st.pinned || haunted(board, r + dr * sk, c + dc * sk, color)) && /* Cleanse retired: Foresight now */
                !(p.link && p.link.r === r + dr * sk && p.link.c === c + dc * sk && st.bless === p.link.token)) {
              moves.push({ fromR: r, fromC: c, toR: r, toC: c, kind: "cleanse", targetR: r + dr * sk, targetC: c + dc * sk, dirR: dr, dirC: dc });
            }
            break;
          }
        }
      }
      /* Gargoyle jump: exactly 2 squares in any straight line, over a piece
         or an empty square, onto an empty square. Never over the Spyre: it
         would swallow him, same as when he's thrown in. */
      if (p.type === "gargoyle") {
        for (i = 0; i < ALL_DIRS.length; i++) {
          var jR = r + 2 * ALL_DIRS[i][0], jC = c + 2 * ALL_DIRS[i][1];
          var midR = r + ALL_DIRS[i][0], midC = c + ALL_DIRS[i][1];
          if (inside(jR, jC) && !isCorner(jR, jC) && !board[jR][jC] && !(PYRE_LIT && ((jR === 4 && jC === 4) || (midR === 4 && midC === 4)))) {
            moves.push({ fromR: r, fromC: c, toR: jR, toC: jC, kind: "move", jump: true });
          }
        }
      }
      /* Gargoyle on the edge: any square around him is off the board. */
      var gEdge = false;
      if (p.type === "gargoyle") { for (i = 0; i < ALL_DIRS.length; i++) { if (drop(r + ALL_DIRS[i][0], c + ALL_DIRS[i][1])) { gEdge = true; } } }
      /* Actions against adjacent pieces. */
      for (i = 0; i < ALL_DIRS.length; i++) {
        dr = ALL_DIRS[i][0]; dc = ALL_DIRS[i][1];
        tr = r + dr; tc = c + dc;
        if (!inside(tr, tc)) { continue; }
        target = board[tr][tc];
        /* Gargoyles fly: he can also jump over the pyre. */
        if (false && !target && p.type === "gargoyle" && PYRE_LIT && tr === 4 && tc === 4) { /* replaced by the 2-square jump above */
          var pjR = tr + dr, pjC = tc + dc;
          if (inside(pjR, pjC) && !isCorner(pjR, pjC) && !board[pjR][pjC]) {
            moves.push({ fromR: r, fromC: c, toR: pjR, toC: pjC, kind: "move", jump: true });
          }
        }
        if (!target) { continue; }
        /* Templar swap: only with his own Empress, beside him in a
           straight line (orthogonal, like everything he does). Whole
           turn, nothing falls. */
        /* Templar swap: with any of his own pieces beside him, Wall and
           Empress included. */
        if (p.type === "highguard" && target.color === color && target.type === "queen") {
          moves.push({ fromR: r, fromC: c, toR: tr, toC: tc, kind: "swap" });
        }
        /* Own Wall: any friendly piece except the Empress (who never
           moves) can push its own adjacent Wall 1 square directly away
           into an empty square, never off the board, advancing into
           the Wall's square. Templar any direction too, as with
           its other pushes; a Wall can push another friendly Wall.
           An enemy Wall can never be pushed. A Gargoyle may also pull
           the Wall instead, so it falls through to the pull below. */
        if (p.type === "wall") { continue; }
        if (p.type === "gargoyle") {
          /* Jump: he leaps over any one adjacent piece, friend or enemy,
             to the empty square directly behind it. */
          var gjR = tr + dr, gjC = tc + dc;
          if (false && inside(gjR, gjC) && !isCorner(gjR, gjC) && !board[gjR][gjC]) {
            moves.push({ fromR: r, fromC: c, toR: gjR, toC: gjC, kind: "move", jump: true });
          }
          /* Enemies can never move a Wall: no pull on an enemy Wall
             (and no dive with one, below). */
          if (target.type === "wall" && target.color !== color) { continue; }
          if (shielded(target)) { continue; }
          /* Pull: Gargoyle steps directly away, pulled piece takes its square.
             Works on any piece, Wall and Empress included, never off edge.
             If the retreat square is open, pull is the only offer for that
             piece: no sacrifice marker on a piece he could simply pull. */
          var retreatR = r - dr, retreatC = c - dc;
          var canPull = inside(retreatR, retreatC) &&
            !isCorner(retreatR, retreatC) && !board[retreatR][retreatC];
          if (canPull) {
            moves.push({ fromR: r, fromC: c, toR: retreatR, toC: retreatC,
                         kind: "pull", targetR: tr, targetC: tc });
          }
          /* Sacrifice (Dec 20): standing on any edge, or with the Spyre
             right behind him, he goes over and drags an enemy beside him
             down with him, whichever way it stands. */
          if (SACRIFICE && target.color !== color && drop(retreatR, retreatC)) {
            /* Sacrifice: with an edge, a gap or the pyre right behind him, he
               goes down and drags the enemy with him. */
            /* ...or with the pyre right behind him: he dives into the fire
               and drags the enemy in with him. */
            /* Sacrifice: only on an edge and only when there is no room
               behind him to pull (retreat blocked or off the board).
               Gargoyle falls and takes the adjacent enemy (Empress
               included, Wall never). */
            moves.push({ fromR: r, fromC: c, toR: tr, toC: tc,
                         kind: "sacrifice", targetR: tr, targetC: tc });
          }
          /* ...and he shoves 1, like the Templar. */
        }
        /* Pushes: Spear exactly 1 enemy, Templar up to 2 pieces mixed,
           orthogonal only for Templar. Archer never pushes by stepping in
           (his shot above covers even an adjacent enemy);
           other pieces can still push an Archer normally. A Wall in
           the line blocks it. */
        /* Everyone but the Wraith shoves (the Wraith never has a shove). */
        /* Spear pushes 1 piece, friend or enemy, any direction; own
           pieces never fall. */
        var line = [], blocked = false, er = tr, ec = tc;
        while (inside(er, ec) && board[er][ec]) {
          /* An enemy Wall anywhere in the line blocks it; your own
             Wall can ride along in a Templar's 2-piece push. */
          if (board[er][ec].type === "wall" && board[er][ec].color !== color) { blocked = true; } /* enemies can never move a Wall */
          if (shielded(board[er][ec])) { blocked = true; } /* nobody can move a Templar */
          line.push({ r: er, c: ec, type: board[er][ec].type, color: board[er][ec].color });
          er += dr; ec += dc;
        }
        if (blocked) { continue; }
        /* Templar: your own Wall can be pushed on its own, but never as
           part of a longer row. */
        if (p.type !== "brute" && line.length > 1 && line.some(function (x) { return x.type === "wall"; })) { continue; }

        /* The line cannot be pushed into a blocked corner square. */
        if (line.length > (p.type === "brute" ? 2 : 1)) { continue; }
        var falls = drop(er, ec);
        var last = line[line.length - 1];
        /* A friendly piece can never be pushed off. */
        if (falls && last.color === color) { continue; }
        moves.push({ fromR: r, fromC: c, toR: tr, toC: tc, kind: "push",
                     dirR: dr, dirC: dc, line: line, falls: falls });
      }
    }
  }
  /* Promotion: a Vanguard that ends his move on the far edge becomes any
     piece but the Empress. Each choice is its own move. */
  var farRow = color === "w" ? RING : 8 - RING, promoted = []; /* the current far edge */
  for (var pm = 0; pm < moves.length; pm++) {
    var mv = moves[pm];
    if ((mv.kind === "move" || mv.kind === "push") && mv.toR === farRow &&
        board[mv.fromR][mv.fromC] && board[mv.fromR][mv.fromC].type === "infantry") {
      var ptList = !PROMOTION ? [] : PROMOTE_TO.concat(BACK_ROW.concat(GUARD_ROW).filter(function (t) { return t === "wraith"; }).slice(0, 1));
      if (!ptList.length) { promoted.push(mv); }
      for (var pt = 0; pt < ptList.length; pt++) {
        var cp = Object.assign({}, mv); cp.promote = ptList[pt]; promoted.push(cp);
      }
    } else { promoted.push(mv); }
  }
  moves = promoted;
  return moves;
}
/* Cornered: the enemy could throw this Empress off the tower on their
   next move. Only then may she step 1 square (any direction) herself. */
function isCornered(board, color) {
  var q = queenPos(board, color);
  if (!q) { return false; }
  var foe = color === "w" ? "b" : "w";
  var threats = baseMoves(board, foe);
  for (var i = 0; i < threats.length; i++) {
    var m = threats[i], touches = false;
    if (m.line) { for (var k = 0; k < m.line.length; k++) { if (m.line[k].r === q.r && m.line[k].c === q.c) { touches = true; } } }
    if (m.targetR === q.r && m.targetC === q.c) { touches = true; }
    if (!touches) { continue; }
    if (winnerOf(applyMove(board, m).board) === foe) { return true; }
  }
  return false;
}
/* The Empress never moves herself. Being cornered is a warning only. */
/* Push-back rule: if your piece shoves theirs and theirs shoves yours
   straight back, the exchange is over. On the very next move your piece
   can't shove that same piece again. Only applies to the live position
   (the board object the ban was made for). */
var SHOVE_BAN = null;
function legalMoves(board, color) {
  var ms = baseMoves(board, color);
  var pq = queenPos(board, color);
  if (pq && board[pq.r][pq.c].pinned) {
    ms = ms.filter(function (m) {
      if (m.kind === "swap") { return !(m.toR === pq.r && m.toC === pq.c); }
      if (m.kind === "pull") { return !(m.targetR === pq.r && m.targetC === pq.c); }
      if (m.kind === "push" && m.line) { return !m.line.some(function (d) { return d.r === pq.r && d.c === pq.c; }); }
      return true;
    });
  }
  var b = SHOVE_BAN;
  if (b && board === b.board) {
    ms = ms.filter(function (m) {
      return !(m.kind === "push" && m.fromR === b.fromR && m.fromC === b.fromC && m.line &&
        m.line.some(function (d) { return d.r === b.tr && d.c === b.tc; }));
    });
  }
  return ms;
}

/* Pinning shot: a piece hit by an arrow is pinned (can't act) until its
   side's next turn is over. */
function applyMove(board, move) {
  useHoles(board);
  var color = board[move.fromR][move.fromC].color;
  var res = applyMoveRaw(board, move), nb = res.board;
  /* Spell Break ends for a piece (or Mage) that moved: any piece standing on a
     square it wasn't on before loses its blessing / link. */
  for (var sr0 = 0; sr0 < 9; sr0++) {
    for (var sc0 = 0; sc0 < 9; sc0++) {
      var sq0 = nb[sr0][sc0];
      if (!sq0 || (!sq0.bless && !sq0.link) || board[sr0][sc0] === sq0) { continue; }
      if (move.kind === "cleanse" && ((sr0 === move.targetR && sc0 === move.targetC) || (sr0 === move.fromR && sc0 === move.fromC))) { continue; }
      var cl = {}; for (var ck in sq0) { if (ck !== "bless" && ck !== "link") { cl[ck] = sq0[ck]; } } nb[sr0][sc0] = cl;
    }
  }
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      var q = nb[r][c];
      /* A pin lasts until the shooter's next move is done: clear the pins
         this side put on enemy pieces last turn. */
      if (q && q.pinned && q.color !== color) { var u = {}; for (var k in q) { if (k !== "pinned") { u[k] = q[k]; } } nb[r][c] = u; }
    }
  }
  if (move.kind === "shoot") {
    var sdd = move.dist === undefined ? 1 : move.dist; /* 0, 1, or 2 (Spyre fire) */
    var pr = move.targetR + sdd * move.dirR, pc = move.targetC + sdd * move.dirC;
    /* A pinned Empress can't be moved by her own side next turn: no Recall,
       no swap, no friendly shove or pull. Her escape is cut off. */
    if (!move.friendly && !move.blocked && !drop(pr, pc) && nb[pr][pc]) { var t = {}; for (var k2 in nb[pr][pc]) { t[k2] = nb[pr][pc][k2]; } t.pinned = true; nb[pr][pc] = t; }
  }
  return res;
}
function applyMoveRaw(board, move) {
  var next = cloneBoard(board);
  var mover = next[move.fromR][move.fromC];
  var fallen = null;
  if (move.kind === "stomp") {
    var hl = (next[9] || []).slice(); hl.push(move.toR * 9 + move.toC); next[9] = hl;
    var st = {}; for (var sk in mover) { st[sk] = mover[sk]; } st.stomped = true; next[move.fromR][move.fromC] = st;
    useHoles(next);
    return { board: next, fallen: null };
  }
  if (move.kind === "pull") {
    var pulled = next[move.targetR][move.targetC];
    next[move.targetR][move.targetC] = null;
    next[move.fromR][move.fromC] = pulled;
    next[move.toR][move.toC] = mover;
    return { board: next, fallen: null };
  }
  if (move.kind === "swap") {
    next[move.fromR][move.fromC] = next[move.toR][move.toC];
    /* Recall: they trade places, and this Templar's one Recall is used up. */
    if (move.recall) { var used = {}; for (var kk in mover) { used[kk] = mover[kk]; } used.recalled = true; next[move.toR][move.toC] = used; }
    else { next[move.toR][move.toC] = mover; }
    return { board: next, fallen: null };
  }
  if (move.kind === "raise") {
    next[move.fromR][move.fromC] = { type: move.raise, color: mover.color, id: "rz" + (RAISE_SEQ++) };
    return { board: next, fallen: null };
  }
  if (move.kind === "cleanse") {
    var tok = SPELL_TOKEN++, tg = {}, mg = {};
    var t0 = next[move.targetR][move.targetC];
    for (var tk in t0) { if (tk !== "pinned") { tg[tk] = t0[tk]; } }
    tg.bless = tok; next[move.targetR][move.targetC] = tg;
    for (var mk in mover) { mg[mk] = mover[mk]; }
    mg.link = { r: move.targetR, c: move.targetC, token: tok }; next[move.fromR][move.fromC] = mg;
    return { board: next, fallen: null };
  }
  if (move.kind === "draw") {
    var drawn = next[move.targetR][move.targetC];
    next[move.targetR][move.targetC] = null;
    if (!drop(move.toR, move.toC)) { next[move.toR][move.toC] = drawn; } else { fallen = drawn; }
    return { board: next, fallen: fallen };
  }
  if (move.kind === "sacrifice") {
    fallen = next[move.targetR][move.targetC];
    next[move.targetR][move.targetC] = null;
    next[move.fromR][move.fromC] = null;
    return { board: next, fallen: fallen };
  }
  if (move.kind === "shoot") {
    if (move.dist === 0) { return { board: next, fallen: null }; }
    var shot = next[move.targetR][move.targetC];
    next[move.targetR][move.targetC] = null;
    var sd = move.dist || 1, sr = move.targetR + move.dirR, sc = move.targetC + move.dirC;
    if (sd === 2 && !drop(sr, sc)) { sr += move.dirR; sc += move.dirC; }
    if (!drop(sr, sc)) { next[sr][sc] = shot; } else { fallen = shot; }
    return { board: next, fallen: fallen };
  }
  if (move.kind === "push") {
    for (var i = move.line.length - 1; i >= 0; i--) {
      var d = move.line[i];
      var piece = next[d.r][d.c];
      next[d.r][d.c] = null;
      var nr = d.r + move.dirR, nc = d.c + move.dirC;
      if (!drop(nr, nc)) { next[nr][nc] = piece; } else { fallen = piece; }
    }
  }
  next[move.fromR][move.fromC] = null;
  next[move.toR][move.toC] = move.promote ? { type: move.promote, color: mover.color } : mover;
  return { board: next, fallen: fallen };
}

function queenPos(board, color) {
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      var p = board[r][c];
      if (p && p.type === "queen" && p.color === color) { return { r: r, c: c }; }
    }
  }
  return null;
}
function winnerOf(board) {
  if (!queenPos(board, "b")) { return "w"; }
  if (!queenPos(board, "w")) { return "b"; }
  return null;
}
var CODE = { wraith:"r", archer:"a", gargoyle:"g", highguard:"h", spear:"s", wall:"w", mage:"m", queen:"q", infantry:"i", brute:"b" };
function boardKey(board, turn) {
  var s = turn + (board[9] && board[9].length ? "o" + board[9].join(".") : "");
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      var p = board[r][c];
      s += p ? (p.color === "w" ? CODE[p.type] : CODE[p.type].toUpperCase()) + (p.pinned ? "!" : "") + (p.bless ? "*" : "") : ".";
    }
  }
  return s;
}

/* Simple computer: 2-ply search (its move, your best reply) on a plain
   score: material, Empress distance from the edge, advance. */
/* Full-range Archer is the strongest guard: it threatens the Empress from
   across the board, so the computer values keeping / removing one. */
var VALUE = { wraith: 35, archer: 50, gargoyle: 30, highguard: 40, spear: 25, wall: 35, mage: 40, queen: 0, infantry: 15, brute: 30 };
function evaluate(board) { useHoles(board); /* from Black's side */
  var wq = queenPos(board, "w"), bq = queenPos(board, "b");
  if (!wq) { return 100000; }
  if (!bq) { return -100000; }
  var score = (4 - edgeDist(wq.r, wq.c)) * 60 - (4 - edgeDist(bq.r, bq.c)) * 60;
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      var p = board[r][c];
      if (!p || p.type === "queen") { continue; }
      if (p.color === "b") { score += VALUE[p.type] + r * 2; }
      else { score -= VALUE[p.type] + (8 - r) * 2; }
    }
  }
  return score;
}
function computerMove(board, seenCounts) {
  var moves = legalMoves(board, "b");
  var best = null, bestScore = -Infinity;
  for (var i = 0; i < moves.length; i++) {
    var after = applyMove(board, moves[i]).board;
    var score;
    if (winnerOf(after) === "b") {
      score = 100000;
    } else {
      var replies = legalMoves(after, "w");
      score = replies.length ? Infinity : 0; /* no legal moves: draw */
      for (var j = 0; j < replies.length; j++) {
        var s = evaluate(applyMove(after, replies[j]).board);
        if (s < score) { score = s; }
      }
    }
    if ((seenCounts[boardKey(after, "w")] || 0) >= 2) { score -= 500; }
    score += Math.random() * 4;
    if (score > bestScore) { bestScore = score; best = moves[i]; }
  }
  return best;
}

/* Balance sim AI: symmetric negamax search with a positional score
   (material, Empress distance from the edge, attacker proximity, and
   immediate Empress threats). Same exact legalMoves/applyMove as the
   game; only the choice of move differs from computerMove above.
   Used by the sim button to play computer-vs-computer games. */
/* ---- how the computer judges a position ----
   The whole game is the Empress: keep yours away from the edge, push
   theirs toward it. So the score is mostly Empress safety:
   - edge distance (the edge, a corner drop or a ring about to collapse is
     deadly),
   - real one-move threats with the current rules (adjacent pushers, a
     Templar's line push, a Gargoyle's cliff pull, an Archer's line that
     no Wall or Templar shield blocks),
   - guards: her own Wall and Templars beside her are worth a lot, and a
     Wall or shield standing between her and an enemy Archer blocks him.
   Material and piece activity come after. */
var SIM_Q_DANGER = [900, 260, 90, 25, 0]; /* by Empress edge distance */
var SEARCH_PLY = 0; /* game half-move count, set before each search */
var EVAL_VALUE = { wraith: 36, archer: 40, gargoyle: 32, highguard: 45, spear: 35, wall: 50, mage: 45, queen: 0, infantry: 18, brute: 30 };
function simEmpressThreat(board, q, qcolor) { useHoles(board);
  var threat = 0, foe = qcolor === "w" ? "b" : "w";
  function at(r, c) { return inside(r, c) && !isCorner(r, c) ? board[r][c] : null; }
  function hit(dr, dc, power) {
    /* She would be pushed 1 square in direction (dr, dc). */
    var nr = q.r + dr, nc = q.c + dc;
    if (drop(nr, nc)) { threat += 950 * power; return; }
    if (board[nr][nc]) { return; } /* blocked: no push (or a chain, ignored) */
    var before = edgeDist(q.r, q.c), after = edgeDist(nr, nc);
    if (after < before) { threat += (after === 0 ? 260 : 90) * power; }
  }
  for (var i = 0; i < ALL_DIRS.length; i++) {
    var dr = ALL_DIRS[i][0], dc = ALL_DIRS[i][1];
    /* Attacker on the (dr,dc) side pushes her the other way. */
    var a1 = at(q.r + dr, q.c + dc);
    if (a1 && a1.color === foe) {
      if (a1.type === "spear" || a1.type === "infantry" || a1.type === "brute" || a1.type === "highguard" || a1.type === "gargoyle") { hit(-dr, -dc, 1); }
      /* Gargoyle on the edge, no room behind him: he can drag her over. */
      if (SACRIFICE && a1.type === "gargoyle" && drop(q.r + 2 * dr, q.c + 2 * dc)) { threat += 950; }
    }
    /* Templar pushing a line with her in it (up to 3 pieces). */
    var n = 1, rr = q.r + dr, rc = q.c + dc, blocked = false;
    while (n < 3 && inside(rr, rc) && board[rr][rc] && board[rr][rc].type !== "brute") {
      if (board[rr][rc].type === "wall" && board[rr][rc].color === qcolor) { blocked = true; break; }
      n++; rr += dr; rc += dc;
    }
    var tp = at(rr, rc);
    if (!blocked && n >= 2 && tp && tp.type === "brute" && tp.color === foe) { hit(-dr, -dc, 1); }
    /* Archer: the arrow stops at the first piece in the line. */
    var ar = q.r + dr, ac = q.c + dc;
    while (inside(ar, ac)) {
      var p = board[ar][ac];
      if (p) {
        if (p.type === "archer" && p.color === foe) { hit(-dr, -dc, 0.85); }
        break; /* any piece blocks the arrow */
      }
      ar += dr; ac += dc;
    }
  }
  return threat;
}
/* Learned scoring: the position is turned into a list of features
   (Black minus White) and scored with weights tuned from thousands of
   self-play games. EVAL_W[i] is the weight of feature i. */
var FEAT_N = 36;
/* Style terms (set in the Spyre Trainer, never learned away):
   34 "use all your pieces": pieces that have left their home rows,
   35 "aggression": pieces within 2 squares of the enemy Empress. */
var STYLE_DEV = 34, STYLE_AGGR = 35;
var ARCHER_HITS_ARCHER = true;
var OPENING_BOOK = {}; /* old book was for the previous front rank */
var OPENING_BOOK_OLD = {"6,6,5,5": [["2,6,4,6", "move"], ["2,4,3,5", "move"], ["1,3,2,3", "swap"]], "7,1,8,1": [["1,7,6,2", "shoot"], ["1,3,2,2", "swap"], ["1,5,2,6", "swap"]], "7,3,8,2": [["2,7,3,7", "move"], ["1,3,1,4", "swap"], ["1,5,2,6", "push"]]};
var EVAL_W = [478.32,  356.04,  394.78,  0,  188.31,  519.71,  2.32,  46.37,  14.41,  86.46,  -293.41,  -1014.1,  48.89,  82.34,  437.79,  268.59,  366.06,  290.92,  0.47,  1.6,  31.84,  146.32,  1092.75,  -127.13,  92.4,  -942.51,  555.99,  451.51,  -121.69,  -46.39,  73.99,  -88.9,  -503.21,  40.1,  32,  12]; /* built-in brain: round 6, 1,500 self-play games on today's rules (Dec 16). Beat round 4 69-27 (4 draws) at depth 2. */
var FEAT_TYPES = ["archer", "gargoyle", "highguard", "spear", "wall", "infantry"];
function simFeatures(board) { useHoles(board);
  var f = new Array(FEAT_N).fill(0), wq = null, bq = null, pieces = [];
  var left = crumbleLeft(SEARCH_PLY), doom = left <= 10 ? (11 - left) / 10 : 0;
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      var p = board[r][c];
      if (!p) { continue; }
      var sg = p.color === "b" ? 1 : -1;
      var onRing = RING < MAX_RING && (Math.min(r, 8 - r, c, 8 - c) === RING ||
        ((r === RING + 1 || r === 7 - RING) && (c === RING + 1 || c === 7 - RING)));
      var dm = doom;
      if (r === 4 && c === 4 && !PYRE_LIT) {
        var leftP = PYRE_AT - SEARCH_PLY;
        dm = leftP > 0 && leftP <= 10 ? (11 - leftP) / 10 : 0;
        onRing = dm > 0;
      }
      if (p.type === "queen") {
        if (p.color === "w") { wq = { r: r, c: c }; } else { bq = { r: r, c: c }; }
        if (onRing && dm) { f[19] -= sg * 3000 * dm; }
        continue;
      }
      pieces.push({ r: r, c: c, type: p.type, color: p.color });
      /* New: pinned pieces, and control of the middle 3x3. */
      if (p.pinned) {
        f[22] += sg;
        /* Pinned next to a drop (edge, gap or pyre): it can't step away,
           so one push knocks it off. A danger, not a must-move. */
        for (var pd = 0; pd < ALL_DIRS.length; pd++) {
          if (drop(r + ALL_DIRS[pd][0], c + ALL_DIRS[pd][1])) { f[25] += sg; break; }
        }
      }
      if (r >= 3 && r <= 5 && c >= 3 && c <= 5) { f[24] += sg; }
      /* 26 Brute, 27 Wraith: their own material terms (were missing / lumped in). */
      var ti = p.type === "brute" ? 26 : p.type === "wraith" ? 27 : FEAT_TYPES.indexOf(p.type === "mage" ? "wall" : p.type);
      var keep = onRing && dm ? 1 - 0.9 * dm : 1;
      f[ti] += sg * keep;
      var advR = p.color === "b" ? r : 8 - r;
      if (p.type === "infantry") { f[6] += sg * advR; } else { f[7] += sg * advR; }
    }
  }
  if (!wq || !bq) { return { win: !wq ? 1 : -1, f: f }; }
  var dw = edgeDist(wq.r, wq.c), db = edgeDist(bq.r, bq.c);
  if (dw < 4) { f[8 + dw] += 1; }
  if (db < 4) { f[8 + db] -= 1; }
  pieces.forEach(function (pc) {
    var sg = pc.color === "b" ? 1 : -1;
    var eq = pc.color === "b" ? wq : bq;
    var d = Math.max(Math.abs(pc.r - eq.r), Math.abs(pc.c - eq.c));
    if (pc.type !== "wall" && d <= 4) {
      if (pc.type === "archer") { f[13] += sg * (5 - d); } else { f[12] += sg * (5 - d); }
    }
    /* Guards beside their own Empress. */
    var oq = pc.color === "b" ? bq : wq;
    if (Math.max(Math.abs(pc.r - oq.r), Math.abs(pc.c - oq.c)) === 1) {
      var gi = pc.type === "wall" || pc.type === "mage" ? 14 : pc.type === "highguard" ? 15 : pc.type === "gargoyle" ? 16 : 17;
      f[gi] += sg;
    }
    /* New: enemy pieces already touching an Empress. */
    if (d === 1) { f[23] += sg; }
    /* Pieces able to step next to the enemy Empress soon. */
    if (d === 2) { f[20] += sg; }
  });
  f[18] = simEmpressThreat(board, wq, "w") - simEmpressThreat(board, bq, "b");
  /* Current-rules features (round 6):
     28 pieces turned to stone, 29 how many enemies a Wraith could turn to
     stone with one leap, 30 Templar Recalls still unused, 31 Empress pinned,
     32 Empress next to the lit Spyre, 33 other pieces next to the lit Spyre. */
  var KN = [[2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]], ORTH = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  function stoneable(q) { return q && q.type !== "wraith" && q.type !== "wall" && q.type !== "queen" && q.type !== "mage"; }
  pieces.forEach(function (pc) {
    var sg = pc.color === "b" ? 1 : -1, pp = board[pc.r][pc.c];
    if (pc.type !== "wraith" && pc.type !== "wall" && pc.type !== "mage" && haunted(board, pc.r, pc.c, pc.color)) { f[28] += sg; }
    if (pc.type === "highguard" && !pp.recalled) { f[30] += sg; }
    if (PYRE_LIT && Math.max(Math.abs(pc.r - 4), Math.abs(pc.c - 4)) === 1) { f[33] += sg; }
    if (pc.type === "wraith" && !pp.pinned) {
      var best = 0;
      for (var k = 0; k < 8; k++) {
        var tr = pc.r + KN[k][0], tc = pc.c + KN[k][1];
        if (drop(tr, tc) || board[tr][tc]) { continue; }
        var n = 0;
        for (var o = 0; o < 4; o++) {
          var nr = tr + ORTH[o][0], nc = tc + ORTH[o][1];
          if (!drop(nr, nc) && board[nr][nc] && board[nr][nc].color !== pc.color && stoneable(board[nr][nc]) && !haunted(board, nr, nc, board[nr][nc].color)) { n++; }
        }
        if (n > best) { best = n; }
      }
      f[29] += sg * best;
    }
  });
  if (board[bq.r][bq.c].pinned) { f[31] += 1; }
  if (board[wq.r][wq.c].pinned) { f[31] -= 1; }
  if (PYRE_LIT) {
    if (Math.max(Math.abs(bq.r - 4), Math.abs(bq.c - 4)) === 1) { f[32] += 1; }
    if (Math.max(Math.abs(wq.r - 4), Math.abs(wq.c - 4)) === 1) { f[32] -= 1; }
  }
  /* Room around each Empress: empty squares next to her. */
  for (var i = 0; i < ALL_DIRS.length; i++) {
    var ar = bq.r + ALL_DIRS[i][0], ac = bq.c + ALL_DIRS[i][1];
    if (!drop(ar, ac) && !board[ar][ac]) { f[21] += 1; }
    ar = wq.r + ALL_DIRS[i][0]; ac = wq.c + ALL_DIRS[i][1];
    if (!drop(ar, ac) && !board[ar][ac]) { f[21] -= 1; }
  }
  pieces.forEach(function (pc) {
    var sg = pc.color === "b" ? 1 : -1;
    if (pc.color === "b" ? pc.r > 2 : pc.r < 6) { f[STYLE_DEV] += sg; }
    var eq = pc.color === "b" ? wq : bq;
    if (Math.max(Math.abs(pc.r - eq.r), Math.abs(pc.c - eq.c)) <= 2) { f[STYLE_AGGR] += sg; }
  });
  return { win: 0, f: f };
}
function simEval(board) { /* from Black's side, like evaluate */
  var x = simFeatures(board);
  if (x.win) { return x.win * 100000; }
  var s = 0;
  for (var i = 0; i < FEAT_N; i++) { s += EVAL_W[i] * x.f[i]; }
  return s;
}
function simEvalFor(board, color) {
  var e = simEval(board);
  return color === "b" ? e : -e;
}
function simOrder(board, moves, color) {
  moves.forEach(function (m) {
    var s = 0;
    if (m.line) {
      m.line.forEach(function (d) {
        if (d.type === "queen") { s += 100000; }
        else if (d.color !== color) { s += VALUE[d.type] * 2; }
      });
    }
    if (m.falls) { s += 800; }
    if (m.kind === "sacrifice") {
      var t = board[m.targetR][m.targetC];
      s += t && t.type === "queen" ? 100000 :
        (t ? VALUE[t.type] * 2 - VALUE.gargoyle : 0);
    }
    if (m.kind === "shoot") { s += 25; }
    else if (m.kind === "push") { s += 15; }
    else if (m.kind === "pull") { s += 10; }
    m._ord = s;
  });
  moves.sort(function (a, b) { return b._ord - a._ord; });
  return moves;
}
/* Danger look-ahead: at the end of the search, if the side to move can
   throw the enemy Empress off right now, count it as a win instead of
   trusting the score. Only moves that touch the squares around her are
   tried, so it costs little. */
var SEARCH_EXT = true;
function canWinNow(board, color) { useHoles(board);
  var foe = color === "w" ? "b" : "w", qr = -1, qc = -1;
  for (var r = 0; r < 9 && qr < 0; r++) { for (var c = 0; c < 9; c++) { var q = board[r][c]; if (q && q.type === "queen" && q.color === foe) { qr = r; qc = c; break; } } }
  if (qr < 0) { return true; }
  /* No edge, gap or Spyre within 2 squares of her: nothing can win now. */
  var near = false;
  for (var dr = -2; dr <= 2 && !near; dr++) { for (var dc = -2; dc <= 2; dc++) { if (drop(qr + dr, qc + dc)) { near = true; break; } } }
  if (!near) { return false; }
  var ms = legalMoves(board, color);
  for (var i = 0; i < ms.length; i++) {
    var m = ms[i], tr = m.targetR !== undefined ? m.targetR : m.toR, tc = m.targetC !== undefined ? m.targetC : m.toC;
    if (m.kind !== "shoot" && Math.max(Math.abs(tr - qr), Math.abs(tc - qc)) > 2 && Math.max(Math.abs(m.fromR - qr), Math.abs(m.fromC - qc)) > 2) { continue; }
    if (m.kind === "move") { continue; }
    if (winnerOf(applyMove(board, m).board) === color) { return true; }
  }
  return false;
}
function simSearch(board, color, depth, alpha, beta, ply) {
  var win = winnerOf(board);
  if (win) { return win === color ? 100000 - ply : -100000 + ply; }
  if (depth === 0) { return SEARCH_EXT && canWinNow(board, color) ? 100000 - ply - 1 : simEvalFor(board, color); }
  var moves = simOrder(board, legalMoves(board, color), color);
  if (!moves.length) { return -100000 + ply; } /* no legal move: her Empress leaps, she loses */
  var best = -Infinity;
  for (var i = 0; i < moves.length; i++) {
    var s = -simSearch(applyMove(board, moves[i]).board,
      opponent(color), depth - 1, -beta, -alpha, ply + 1);
    if (s > best) { best = s; }
    if (best > alpha) { alpha = best; }
    if (alpha >= beta) { break; }
  }
  return best;
}
/* Pick randomly among moves within `window` points of the best, so
   repeated sim games differ. A move that repeats a position a third
   time scores as a draw the side would rather play on from. */
function simPickMove(board, color, seen, depth, window, rng) {
  var moves = simOrder(board, playableMoves(board, color, seen), color);
  moves.forEach(function (m) {
    m._after = applyMove(board, m).board;
    m._static = simEvalFor(m._after, color) + m._ord;
  });
  moves.sort(function (a, b) { return b._static - a._static; });
  var best = -Infinity, scored = [];
  moves.forEach(function (m) {
    var s;
    if (winnerOf(m._after) === color) { s = 100000; }
    else {
      var cnt = seen[boardKey(m._after, opponent(color))] || 0;
      if (cnt >= 2) { s = -40; } /* never: filtered out above */
      else {
        var alphaRoot = best === -Infinity ? -Infinity : best - window;
        s = -simSearch(m._after, opponent(color), depth - 1,
          -Infinity, -alphaRoot, 1);
        if (cnt === 1) { s -= 40; }
      }
    }
    scored.push({ m: m, s: s });
    if (s > best) { best = s; }
  });
  var pool = scored.filter(function (x) { return x.s >= best - window; });
  return pool[Math.floor(rng() * pool.length)].m;
}

/* Repetition rule: a move that would repeat a position for the third
   time is not allowed. These are the moves a player may actually make,
   given how often each position has been seen. */
/* Foresight: after a move is reversed, that exact move can't be played
   again from the same position. */
var FORESIGHT_BAN = null;
function moveId(m) { return m.kind + ":" + m.fromR + m.fromC + ">" + m.toR + m.toC + "@" + (m.targetR == null ? "" : m.targetR + "" + m.targetC) + (m.raise ? "^" + m.raise : ""); }
function playableMoves(board, color, seen) {
  var ban = FORESIGHT_BAN && FORESIGHT_BAN.board === boardKey(board, color) ? FORESIGHT_BAN.move : null;
  return legalMoves(board, color).filter(function (m) {
    if (ban && moveId(m) === ban) { return false; }
    var key = boardKey(applyMove(board, m).board, opponent(color));
    return (seen[key] || 0) < 2;
  });
}

var HELMFALL = { setRaisePool: function (p) { RAISE_POOL = p; }, fallenTypes: fallenTypes, setExt: function (v) { SEARCH_EXT = !!v; }, haunted: haunted, setPyre: function (v) { PYRE_LIT = !!v; }, PYRE_AT: 60, simFeatures: simFeatures, setW: function (w) { EVAL_W = w.slice(); }, getW: function () { return EVAL_W.slice(); }, setSearchPly: function (v) { SEARCH_PLY = v; }, crumble: crumble, setRing: function (v) { RING = v; },
  getRing: function () { return RING; }, CRUMBLE_EVERY: CRUMBLE_EVERY, MAX_RING: MAX_RING,
  legalMoves: legalMoves, playableMoves: playableMoves, applyMove: applyMove,
  initialBoard: initialBoard, emptyBoard: emptyBoard, winnerOf: winnerOf,
  boardKey: boardKey, computerMove: computerMove, evaluate: evaluate,
  simPickMove: simPickMove, simEval: simEval, isCorner: isCorner, linkedMage: linkedMage };
if (typeof window !== "undefined") { window.HELMFALL = HELMFALL; }

/* ---- board UI ---- */
