/* Spyre bot worker: the computer's search runs here, off the main thread,
   so animations never freeze while it thinks. It loads the same engine.js
   and is handed the game's state (board, repetition counts and the few
   engine globals the game changes) for each request. */
importScripts("engine.js" + (self.location.search || ""));
self.onmessage = function (e) {
  var d = e.data, g = d.g;
  EVAL_W = g.EVAL_W; FORESIGHT_BAN = g.FORESIGHT_BAN; PYRE_LIT = g.PYRE_LIT; RAISE_POOL = g.RAISE_POOL;
  RING = g.RING; SEARCH_EXT = g.SEARCH_EXT; SEARCH_PLY = g.SEARCH_PLY;
  /* The shove ban is matched by board identity: re-point it at this copy. */
  SHOVE_BAN = g.SHOVE_BAN ? Object.assign({}, g.SHOVE_BAN, { board: g.SHOVE_BAN.current ? d.board : null }) : null;
  var move = null;
  try { move = simPickMove(d.board, d.color, d.seen, d.depth, d.win, Math.random); } catch (err) { move = null; }
  self.postMessage({ id: d.id, move: move, failed: !move });
};
