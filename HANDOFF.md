# Spyre — handoff (Dec 14, 2026)

Paste this into a new chat to pick up where we left off.

## What it is
Abstract strategy board game (formerly Helmfall / Matriarch / Zukut). Single-file HTML, mobile-first, chess.com look.
- Play: https://unmxd.github.io/spyre/ (repo UNMXD/Spyre; index.html = the game)
- Private copy: claude.ai artifact "Spyre"
- Designer: Bobby (plays as UNMXD)

## Ground rules from Bobby
- Don't add new piece types or exceptions without asking. Elegance first.
- One build at a time, no diverging versions.
- Make small targeted edits, never rewrite the whole game. Keep a backup before each change.
- Upload to GitHub after each change.

## Board and setup
- 9×9 board with no corner squares (they show the page background and act as drops).
- White (bottom) back rank b–h: Archer, Gargoyle, Templar, Empress, Templar, Gargoyle, Archer.
- Front rank b–h: Vanguard, Spear, Vanguard, Wall, Vanguard, Spear, Vanguard. Black mirrors. 14 pieces each.

## Core rules
- Win: throw the enemy Empress off the edge, into a corner gap, or into the pyre. No captures.
- Pushed pieces move 1 square. Your own pieces never fall. Enemy Walls can never be moved.
- **Cornered:** if the enemy could throw your Empress off next turn, her square turns red, a horn sounds, the status says "You're cornered!" (vs computer, for the computer's Empress: "Empress cornered!"). Only then may she step 1 square, any direction. She may also choose to leap off the edge / into a gap / into the pyre (skull marker, tap twice); this ends the game with "You've chosen death" or "You've chosen fire".
- **Collapse after move 20:** outer ring and b2/b8/h2/h8 fall away. **After move 30** the center becomes a black-and-white pixel **pyre** on a light square. Pieces pushed in burn, then a pixel skull rises and fades. Empress burned = "Empress burned!". Both Empresses lost in the collapse: last mover loses.
- No position may repeat a 3rd time. Only draw is stalemate.

## Pieces
- **Empress:** can't move unless cornered (then steps 1). Own pieces can push, pull, swap her, never off the edge.
- **Templar:** steps 1 any direction; pushes a row of up to 3 any direction; swaps with own adjacent Empress; can't be shot, blocks enemy arrows (own arrows fly over).
- **Spear:** steps 1 any direction; charges 2 in any direction over an empty square; charging into a piece pushes it 1 and he takes its square; pushes 1 adjacent piece any direction.
- **Archer:** steps 1; shoots any distance straight/diagonal, pushes the enemy hit 1 square; flies over pieces incl. own Walls/Templars; blocked by enemy Walls/Templars; can't hit Archers or a piece with something right behind it. Preview: solid red line = works, faded line + X = does nothing.
- **Gargoyle:** steps 1; jumps over 1 adjacent piece; pulls (steps back, piece takes his square); pushes only own pieces; on an edge with no room, drags an enemy over the cliff with him.
- **Wall:** steps 1; enemies can never move it; own pieces push it, Gargoyle can pull it; blocks enemy arrows; can't push.
- **Vanguard:** steps 1 forward only; pushes any adjacent piece any of 8 directions (never an enemy Wall).

## UI
Title screen (SPYRE, glowing Y), Play vs computer / Pass and play (asks both names) / How to play (bullets + one diagram per move). Board flips for Black in pass and play. Tap enemy pieces for a faded preview. Sounds: one each for move, push, pull, arrow, fall; plus collapse countdown, collapse, cornered horn, burning, gong. Music off by default. Menu → Brain loads a brain JSON.

## Computer
Search depth 3 with learned scoring (22 features, EVAL_W). Built-in brain = round 4 (12,000 self-play games, current rules). Brain files in /brains. Not retrained since: Templar arrow immunity, own-blocker shots, Spear charge changes, pyre.

## Latest balance (200 sims, current rules)
White 57% / Black 42% / draw 2%, avg 51 moves. Empress kills: Templar 67, Spear 53, Vanguard 28, Archer 24, Gargoyle 16.

## Open ideas
- Simplify Archer: arrow stops at the first enemy in line.
- Gargoyle is the weakest piece: options are pull from 2 away, or forward push.
- White first-move edge.
- Retrain the brain for current rules.
- Pixel-art character sprites (Final Fantasy style mockups exist, not in game).

## Dec 14 late
Archer push 2 + pyre moved to move 30 (separate from the move 20 collapse; both striped with a rumble 5 moves before). Sims (200, with search ply fixed in sims): W51/B48, avg 70 moves; Empress kills Templar 80, Spear 47, Archer 43, Gargoyle 16, Vanguard 11. Brain round 4 was trained before these two changes.

**Pinning shot (Dec 14):** arrows push 1 and pin the piece hit: it can't act on its side's next turn (other pieces can still push/pull/swap it). Shown as a red outline around the piece, appearing when the arrow lands (no badge). Engine: applyMove wrapper sets/clears `pinned`; baseMoves skips pinned pieces. Sim 200: W52/B47, avg 66 moves, Archer Empress kills 27 -> 55.
Arrows now also pin a piece that has something right behind it (it isn't pushed, just pinned in place). Archers still can't hit Archers; enemy Walls/Templars still block. Sim 200: W53/B46, avg 72 moves, Archer Empress kills 62 (Templar 64, Spear 35).

**Dialogue (Dec 14):** narrator lines + computer taunts (vs computer, prefixed with the bot's name) at big moments: start, falls, burns, pins, Spear charge, 3-piece shoves, Gargoyle jump/cliff pull, swaps, cornered (yours/theirs), collapse warning + collapse, pyre warning + lit, leaps, win/lose. 4–10 lines per moment, no recent repeats, minor moments rate-limited. Shown in a fixed strip under the move line, below the board (never over it). Menu → Dialogue on/off (remembered).
Templar swaps with any of his own adjacent pieces (Wall and Empress included, never enemies). Sim 200: W63/B37 (watch White's edge), Templar kills 76, avg 68 moves.

**Cornered = warning only (Dec 14):** the Empress never moves. Cornered shows the red square, horn and "You're cornered!", but she can't step or leap; you must save her with other pieces. Sim 200: W59/B41, avg 60 moves. Round 5 brain (trained on today's rules) lost to round 4 (183-205), so round 4 stays built in.

**Simplification pass (Dec 15):** Gargoyle = step, pull, cliff pull (jump and own-push removed). Archers can hit Archers (reverted the same day: first-move Archer shots). Wall immunity stated once as a general rule (removed from piece cards). Sim 200: W59/B41, avg 64 moves; Empress kills Templar 100, Spear 52, Vanguard 19, Archer 18, Gargoyle 11. Templar now dominant; Gargoyle and Archer weak.

**Brain + openings (Dec 15):** 3 new features (pinned pieces, enemies touching an Empress, middle 3x3 control; FEAT_N=25). A new training round didn't beat round 4 (190-208), so round 4 weights stay (new features at 0). Opening explorer (openings.js, 6 games per move, noisy) -> brains/openings.json; computer (Black) now replies from a small opening book to White's 3 best-tested first moves.

**Archer simplified (Dec 15):** the arrow stops at the first piece in its line. Enemy hit: pushed 1 (or pinned in place if blocked) and pinned. Walls and Templars can't be shot. Archers CAN hit Archers (the front rank blocks opening shots). Fading arrow trail. Sim 200: W53/B47, avg 72 moves.
Arrows fly over your own pieces and stop at the first ENEMY in the line. Desktop (>=1000px wide): two-column layout, big board on the left. Sim 200: W51/B48, avg 79 moves.

**No collapse, permanent pyre (Dec 15):** MAX_RING=0, PYRE_LIT always true: the center pyre burns from move 1, no countdowns. Gargoyle jump restored (step, jump, pull, cliff pull). Wall can only be pushed with nothing behind it. Arrow trail red->orange->clear. Dialogue rewritten in an eldritch tone. Sim 200 (before jump restore): W97/B102/D1, avg 65 moves; kills Spear 81, Templar 79, Gargoyle 18, Vanguard 17, Archer 4.

## Dec 15 update
- New piece: **Wraith** (2 per side, c2/g2): steps 1 any direction or leaps in an L over anything; never pushes/pulls/shoots; can be pushed, pulled, shot.
- Formation: back b–h Gargoyle, Wraith, Templar, Empress, Templar, Wraith, Gargoyle; front Spear, Archer, Vanguard, Wall, Vanguard, Archer, Spear.
- Collapse is back: one ring, right after White's 20th move (CRUMBLE_EVERY = 39). Pyre lit from move 1.
- Vanguard promotion on the current far edge, to any piece but the Empress.
- Gargoyle: jumps the pyre; dives into the pyre dragging an adjacent enemy (sacrifice).
- 200 sims: White 52.5% / Black 47.5%, ~62 moves each.
- Formations picker on the title screen: Iron Crown (classic), Ember Gate (12 pieces), Wolf Pack (4 Spears), Falling Star (trial Comet), Haunted Keep (trial Wraith that freezes enemies straight beside it). Saved in localStorage "spyreFormation".
- Online play (room codes): PeerJS 1.5.4 from jsDelivr, peer id "spyre-room-CODE"; host = White and picks the formation. Moves sent as index into playableMoves(board, turn, seen). Invite link ?room=CODE. Test without internet: two tabs with ?localnet (BroadcastChannel).
- Dec 15 simplification: Templars can be shot and push max 2 (never a row with a Wall); Walls can be pushed/pulled by anyone, can't push, stop arrows; Archers only pin (no push); Gargoyle "dive" = edge/gap/pyre right behind him; no Wraith ward; promotion off (PROMOTION=false); repetition rule hidden from How to Play; formation picker hidden, Wraith formation is standard. Sims: W 51.5 / B 45 / D 3.5, ~53 moves.

## Dec 15: one verb per piece, and your army
- Spear and Vanguard merged into the **Vanguard** (Vanguard icon): moves 1 or 2 in a straight line, any direction; runs into a piece and shoves it 1. 4 per side (front row: Vanguard, Archer, Vanguard, Wall, Vanguard, Archer, Vanguard). Code: the "infantry" type uses the old Spear moves; the "spear" type is unused.
- Templar only swaps (any adjacent own piece, Empress and Wall included). No pushing.
- Gargoyle's edge pull is now called **Sacrifice** (was Dive).
- Sims, 100 games each: old rules 51/48/1, 56 moves each; new 53/47/0, 38 moves each. 2-Vanguard variant tested and rejected (44/52/4, 44 moves). Raising the computer's Vanguard values gave 61/37 in one run, so the AI values were left as tested.
- Your army: player names the Empress (prompt on first launch, Menu > Your army); other pieces get generated names. Piece ids "f"/"b"+column ride on the piece objects. Per-piece kills / sacrifices / falls and games/wins in localStorage "spyre_army_v1"; counted only vs computer and online; undo restores them. Online sends names in hello/start ("army").
- Later Dec 15: added the **Brute** (type "brute"): steps 1 any direction, shoves 1 piece or a row of 2 (old Templar push). Front row now Vanguard, Archer, Brute, Wall, Brute, Archer, Vanguard. Vanguard keeps moves 1-2 and shoves whatever it runs into. Sim 100 games: 50/46/4, 42 moves each, kills Brute 35, Vanguard 29, Gargoyle 18, Archer 13. Charge-only Vanguard tested and rejected (1 kill in 100 games).
- Names: only the Empress is named now. Other pieces show type + starting square (e.g. "Vanguard b3") with their records.
- Templar shoves 1 again (plus swap). Sim 100: 52/46/2, 47.5 moves each; kills Brute 39, Vanguard 22, Archer 17, Gargoyle 14, Templar 6.
- No draws by stalemate: a side with no legal move loses (its Empress leaps). The computer's search scores no-moves as a loss.
- Front row now Archer, Vanguard, Brute, Wall, Brute, Vanguard, Archer. Sim 100: 48/50/2, 49.5 moves each.
- Gargoyle also shoves 1 (wife's idea). Sim 100: 50/49/1, 45 moves each; kills Brute 36, Vanguard 28, Gargoyle 21, Archer 8, Templar 6.
- Archers can't shoot over their own pieces (own pieces block arrows). Sim 100: 46/53/1, 41.5 moves each; kills Brute 37, Vanguard 35, Gargoyle 20, Archer 4, Templar 1.
- Choice popup shows words (Push/Pull/Swap/Shoot/Sacrifice) in a small bar just off the board edge. Undo online sends a take-back request (undoReq/undoOk/undoNo); opponent gets Allow/No in chat; both boards roll back to before the requester's last move.
- Arcade callouts (#callout) over the status lines, never on the board: Pinned!, Petrified!, Into the abyss!, Consumed by the pyre!, The Gargoyle is sacrificed!, The Empress chose death!, The Empress has fallen!, The tower crumbles!
- Callouts wait for the animation (arrow landing, piece falling). Tried and dropped at Bobby's request: Templar swapping with petrified enemies.
- Callout titles are one word: Pinned!, Petrified!, Fallen!/Lost!/Gone!, Devoured!/Burned!, Sacrificed!, Cornered!, Death!, Regicide!, Immolated!, Collapse!, Ruin!. Callouts queue instead of cutting each other off.
- Points (for show; banked into army.points for a future store): kills Vanguard 30, Archer/Brute/Wall 40, Gargoyle/Templar 50, Wraith 60, Empress 500; pyre doubles; Sacrifice +100 bonus; pin +10; petrify +25 each. Popups float beside the scorer's name bar, never on the board; totals in bars and on the game-over card. Arrow trail: each square the arrow crosses flashes.
- Game over: short pipe-organ cadence (Dm, Bb, Am, low Dm, about 3.5 s plus hall tail) after the gong; also on forfeit.
- Wraith moves only by L-leap (no 1-square step). Sim 100: 49/51/0, 44.5 moves each; kills Brute 39, Gargoyle 27, Vanguard 17, Templar 8, Archer 7.
- Pins last until the shooter's next move is done (a pinned Wraith's curse stays off through the shooter's next turn). Sim 100 with L-only Wraith: 47/50/3, ~57 moves each (step+L variant: 53/46/1, ~53). Length varies a lot between 50-game halves (47 vs 60), so treat length differences under ~8 as noise. Big callouts (Pinned/Petrified/Fallen/Sacrificed/Cornered) show only when they happen to your pieces; game-ending ones and Collapse show for everyone.
- Petrified look: ghost white fill, blue-gray lines, 3px outline in #8fe3c9 (the Petrified callout color), with an occasional scared shiver. Stone texture no longer used.
- Petrified look simplified: pieces keep their own colors; just the mint outline (#8fe3c9, 3px) and the scared shiver.
- Brute shoves a row of up to 3, Walls included (his own or the enemy's: he's the only piece that can move an enemy Wall). Choice button says SHOVE. Sim 100: 49/49/2, ~44.5 moves each; kills Brute 36, Vanguard 34, Gargoyle 16, Archer 9, Templar 3 (own-Wall-only variant was 50/49/1, ~53.5).
- New army art (flat vector, front and back views): White ivory/gold, Black black/red. Source in art_pieces.py (placeholders filled with CSS vars --fill --shade --trim --line --dark --eye). The side at the bottom of the screen is drawn from the back.
- Pieces are now 32x32 shaded pixel sprites (3D bevel: light top-left, dark bottom-right, outline, drop shadow), drawn as crisp SVG rects; front/back views per side. Pipeline in art/: pieces.py (vector source) -> raster.html (render 256px) -> pixelize.py (downsample, shade, pixel_art.json).
- Reverted to the original piece icons (flat and pixel concepts both dropped; pipeline kept in art/).
- Callouts restyled after Darkest Dungeon: embedded Grenze font (OFL), event-colored lettering with a heavy dark outline, slam then drift up, board jolts on the hit (not on Cornered). Points popups use the same font.
- Callout titles use epic-fantasy gradients (bright top to deep bottom) with a colored glow; fall words are Fallen!/Forsaken!/Unmade!
- Both Empresses falling together in the collapse is now a draw (was: mover loses). Callout Ruin!. Note: engine winnerOf still returns w if both gone (AI-search only, extremely rare).
- Icons: Wall is wider (4 merlons); Brute redrawn as an ogre (massive arms and fists, small sunk head, stubby legs, no maul).
- Brute can no longer move enemy Walls (own Wall anywhere in his row of 3 is still fine). Earlier sim of this exact rule: 50/49/1, ~53.5 moves each.
- An arrow shoves the Empress but never pins her (pin meant nothing on her; it only produced a misleading Pinned! callout).
- The Empress can't be petrified either (it did nothing; swaps still work on her).
- Stingers: doomHit (crack, sub drop, dissonant saw cluster, gong, screech) plays with every big-moment callout; cornerDread (heartbeat, bell, trembling rising strings) plays with Cornered! and replaces the old horn.
- When YOU cause a big moment (pin, petrify, fall, burn, sacrifice, their Empress cornered), a smaller callout and a lighter clang (smallHit) play, with no board jolt. Big versions stay for things that happen to you.
- End of game: Bobby's 'The Empress Has Fallen' theme (embedded MP3, art/source WAV not in repo) replaces gong+organ. Empress callouts: 'The Empress has fallen...' (shoved/collapse), 'The Empress has burned...' (pyre), 'The Empress has chosen...' (leap). Trapped: Cornered! + 2 s frozen, then she leaps, then Chosen. End card waits ~2.9 s, then shows per-game stats (thrown off, pyre, petrified, pinned, sacrifices, lost, points, top killer).
- Levels (cosmetic): XP = lifetime points + 300/win + 50/game; level n at 250*n*(n-1) XP; 20 titles from The Unprepared to Spyre Eternal. Ascended! callout with a rising chime; level + XP bar on end card, Lv in your name bar, level line in Your army.
- White = the Light, Black = the Darkness: end titles 'The Light prevails' / 'The Darkness prevails' / 'Neither side prevails'. End stats enlarged (17-20px). Ascended plays an angelic choir (formant-filtered saws + harp sparkle). Sound on by default again (turning it off is remembered).
- Gargoyle drawn in flight (no base, flapping wings, dangling legs, hover bob). Rule: Gargoyles can't be knocked over the edge (shoves, charges, arrows just pin, Sacrifice can't drag one); pyre and collapse still kill. Sim 100: 55/42/3, ~48.5 moves each; Gargoyle now 29 of 96 kills (was ~21%).
- Reverted: Gargoyles can be knocked off the edge again (unstoppable perched Gargoyle was too brutal). Flying look kept.

## Collapse countdown, collapse animation, pyre ignites at the collapse (2026-12-16)
- #doom countdown (top right) for the last 5 moves before the collapse; rumble builds over those 5.
- collapseFx(): the old ring's tiles break off and fall (.fallTile), dust on #fxCanvas, heavy #board.bigquake, collapse rumble.
- Rule change: PYRE_AT = 39, PYRE_LIT = false; the pyre lights with the collapse (render sets PYRE_LIT = ply >= PYRE_AT).
- igniteFx() 1.9 s after the collapse: #igniteFlash, #pyreFx.igniting swell, 70-ember burst, whoomp + burn; the steady rising embers (#pyreEm) show from then on (pyreRevealAt).
- Sim, 100 games with the late pyre: W 48 / B 51 / D 1, ~50 moves each.

## Cracks instead of stripes (2026-12-16)
- Doomed squares (outer ring + new corners + center before the pyre) no longer get hatched stripes. crackCls(left) gives .crk .k1–.k5 (stage by moves left) .cv0–3 (4 crack patterns, built as SVG data URIs in buildCracks()).
- Stage 1 is a hairline; each move the cracks spread, widen, start glowing red (k3+), chip out (k4+), the square reddens and pulses; k5 shivers.
- At the collapse each tile breaks into 4 shards (.fallShard, clip-path) that keep the cracks and tumble away.

- (same day) No red on the cracks: red is the Pinned outline. Cracks are black with pale broken edges; squares darken toward black (the void) stage by stage instead of reddening.

## Magic edge line, light trail, zoom slam, 5-minute endgame clock (2026-12-16)
- Cracks removed (they hid pieces). renderEdgeGlow(): SVG #edgeGlow over the board outlines the doomed ring (outer + inner edge + center square): halo/core/sparks layers, .g1-.g5 heat from deep violet to white-hot neon with crawling sparks and flicker.
- edgeTrail(): at the collapse a white light races around the whole shape (TRAIL_MS = 800), then the tiles shatter (shards wait TRAIL_MS), dust (time-based now), quake.
- applyZoom(): after the collapse the board zooms (scale 9/7 + clip-path inset) so the new edge fills the width; zoomSlam(): overshoot punch, jolt, shockwave (#zoomWave), boom, vibrate. Zoom resets when RING is 0.
- Endgame clock: from the collapse each side gets 5:00 (startEndClock, held until the pyre ignites); running out loses. Only when the optional Clock is off; turns off on reset or undo before the collapse.

## The Spyre pillar + Empress-in-the-Spyre is the true win (2026-12-16)
- Pyre fire, embers, ignite flash and burn flames are violet now (hue-rotate on #pyreFx/#pyreEm/.fxFlame).
- #pillar: fixed overlay of violet light rising from the center square to the top of the screen (glow, white core, flowing streaks; screen blend so pieces show through). Follows the square every frame (zoom/flip safe); bursts up at ignition (.rise).
- Scoring: Empress burned in the Spyre = 500 x3 = 1,500 points (edge kill 500; other pieces burned still x2). Rules text updated.

## "Cast the Empress into the Spyre!" (2026-12-16)
- After the pyre ignites, a violet callout (kind "spyre", holds 3.6 s): "Cast the Empress into the Spyre!" / "The war begins. 5 minutes each." Stinger warHorn(): war drums (dum . dum-DUM), a swelling dark D-minor horn chord, choir shimmer, cymbal wash, sub boom.

- Endgame clock now 5:00 + 3 s per move (END_CLOCK_INC), added to the mover after each move once the clock is running. Rules text and the announcement subline updated.

- Ascended sound: ascendHit() replaces the harp tune (angelic kept but unused): rising shimmer into one bright D-major chord with a bell, rings ~2.5 s.

## Templar Recall (2026-12-16)
- When a side has exactly one Templar left, he may once per game swap with his own Empress from anywhere (move kind "swap" with recall:true; piece gets recalled:true). Menu label "Recall"; callout "Recalled!". Rules + piece guide updated.
- Sim, 100 games: W 58 / B 42 / D 0, ~50 moves each; Recall used 20 times.

## Icon action menu (2026-12-16)
- The choice bar shows icons instead of words (ACT_ICON): move arrow, shove (arrow into block), pull (magnet), swap (two arrows), shoot (target, red), sacrifice (skull, purple), jump (arc), recall (crown in a portal ring, violet). aria-labels keep the words for screen readers. Buttons 50x44.

## Reversed intro (2026-12-16)
- introTheme(): END_THEME decoded, reversed once (introBuf) and played (gain 0.8, 0.6 s fade-in) when a game starts from a tap (reset() with navigator.userActivation.isActive), so not on page load or remote resets. stopIntro() fades it out on the next reset or when the end theme starts. ~18 s.
- Intro now runs through its own 6.5 s cathedral reverb (introHall convolver: 0.6 dry, 0.9 wet). Peak ~0.75.
- Recall changed: every Templar may Recall once per game (no last-Templar requirement). Pinned/petrified Templars cannot (they have no moves). Sim 100 games: W 54 / B 46 / D 0, ~55 moves each, 48 recalls.

## Spyre consumes + Brute 2 (2026-12-16)
- Fix: any piece standing in the center after the Spyre ignites is destroyed after the next move (pyre block now runs on every move from PYRE_AT, not only once). It counts as that move's kill (scores, Devoured!, Empress = win).
- Death in the Spyre: piece flares violet, stretches up and dissolves (.fxGhost.dissolving), violet wisps rise (spyreWisps, wisp particles), pillar surges, airy whoosh + rising chime. Skull/flames removed. Devoured! callout now violet; wording says Spyre.
- Brute shoves 1 or a row of 2 (was 3).

## Even collapse + unclipped floaters (2026-12-16)
- Collapse and Spyre ignition now after Black's 20th move (CRUMBLE_EVERY = PYRE_AT = 40), so both sides get 20 moves first. Sims use rsim13s.js (pyre at p===40). 100 games: W 53 / B 45 / D 2, ~48 moves each.
- .piece svg { overflow: visible } so floating Wraiths/Gargoyles are not cut off at the top.

## Push-back rule (2026-12-16)
- If A shoves B and B shoves A straight back, A cannot shove B on the very next move (SHOVE_BAN, filtered in legalMoves only for the live board object, so AI search/sims are unaffected beyond the root). Same two pieces only; lifts after one move. Saved in undo snapshots. Protected piece shows a small shield (.sq.shoveSafe). Rules text added.

## Archers pin the Empress (2026-12-16)
- Arrows now pin the Empress. While pinned (until the shooter's next move is done), legalMoves removes her own side's swaps/Recalls onto her, pulls of her and pushes with her in the line. Enemies can still move her. Callout: "... is pinned. No one can rescue her next turn." Rules + Empress guide updated.
- Sim 100 games: W 53 / B 45 / D 2, ~54 moves each.

## Spyre lighting (2026-12-16)
- After the Spyre ignites: #spyreLight overlay in the board (z 1, under pieces): violet screen-blend glow at the center, radial darkening toward the edges, gentle flicker. Squares get .ld1-.ld4 (distance from center); pieces there are brightened (ld1, violet glow) or dimmed with a pale lavender rim (ld2-ld4).

- App background black (#302e2b -> #000, panels #262421 -> #141414), theme-color black, so the board is the focus.

## Intro + new title screen (2026-12-16)
- #introVeil: black, UNMXD Studios logo (white PNG, ~150 px) fades in as the Spyre theme (Bobby's Spyre.wav, 12.5 s, MP3 embedded in <audio id="titleSong" loop>) starts, fades out, then the title screen fades/animates in (~5.3 s). Browsers that block sound show "Tap to begin"; tapping during the logo skips. Invite links (?room=) skip the intro.
- Title screen: Bobby's tower art (cropped above its painted buttons, WebP embedded) with slow zoom, pulsing beam, falling red leaves; gilded hex PLAY button (vs computer) and serif menu with gold dividers (Pass and play, Play online, Watch, How to play). Same button ids.
- Title song fades out when a game starts (then the reversed intro plays); resumes on Main menu.
- No more Empress-name question on first launch: a random name is assigned (still editable in Your army).
- Title art now fills the space above the menu (height clamp(300px, 100svh - 330px, 620px), cover, anchored bottom so SPYRE stays whole) and fades in at the top, so no hard edge on tall phones.
- Title art is now a flex child that fills from the very top of the screen down to the menu (no top gap on any phone). Title song plays once (no loop, not resumed on Main menu).
- Home-screen web app: apple-mobile-web-app-capable + status-bar-style black-translucent (page draws under the status bar, so the title art reaches the top), apple-touch-icon (tower crop), app title Spyre. Body/panels pad by env(safe-area-inset-top) so the game stays clear of the clock. Must re-add to the Home Screen to pick up meta changes.
- Recall feedback: tapping a Templar says why Recall is missing (Empress pinned / Recall used). Pinned Empress gets a white glow outside her red pin outline so it shows on a red cornered square; tapping her explains the pin.
- Main menu: stops the end theme / intro, restarts the Spyre title song from the top (once) and replays the title animation.
- PLAY sound caveRock(): crack, deep thud, short gravel, short cave echo (~1.7 s audible). Starting any game fades from black (#fadeVeil, 0.35 s hold + 1.5 s fade).
- Title song now stops instantly when a game actually starts (fadeFromBlack / introTheme); setup screens like Play online keep it playing.
- Title on desktop: art box width follows screen height so the whole picture shows (no side crop), sides melt into a blurred, dimmed copy of the art (#titleScreen::before, art URL in --tsArt). Spyre light pulses (tsShaft, tsBeam bloom, tsSpike glow, 2.4 s), 26 magic motes (violet and ember) drift up across the screen.
- Falling leaves removed from the title (loop count 0).

## Violet board + music safety (2026-12-16)
- Board recolored to violet stone: light #bdb1c8, dark #5f4c74 (edge stripes #a698b4/#4e3d61). Gold last-move highlights kept.
- Main menu: stops end theme, reversed intro and the optional Music track (resumes it when the next game starts if it was on). End theme / reversed intro will not start if you are already back on the title (onTitle guard).

## Blood-red board + themed pieces (2026-12-16)
- Board: bone #dccbb5 / blood red #8c3a30 (edge stripes #b8a28c/#622d28). High contrast before the collapse.
- Pieces: light side ivory #f3e8d2 with umber lines; dark side near-black #1a090c with bone details and a pale outer glow (.piece.b > svg > g drop-shadows).
- After the collapse: shadows are oxblood-tinted and a slow red ember ring (#spyreLight .ember) sits under the violet Spyre glow.

## Lore line, brighter red, new Vanguard icon (2026-12-16)
- Starting a game: black screen shows one random line of Spyre lore (LORE array, 8 lines) in italic Grenze for ~3 s, then fades to the board. Tap skips.
- Red squares brightened to #b0493b (stripe #8a3a30).
- Vanguard icon redrawn as a crested war helm with a T visor (was a rounded helm too close to the Wraith hood).
- Lore: single line chosen by Bobby ("In the beginning there was the tower, and on the tower, the Spyre. Ages have turned since then, and every age has ended the same way. In fire..."). Light squares rosy sandstone #e2bfa3 (stripe #c9a487); light pieces near-white #fffaf2 so they stand apart from the squares.
- Lore moved into the opening: UNMXD logo (0.3-3 s), then the lore line sentence by sentence (4.2, 6.5, 9 s; "In fire..." larger and ember-lit), out at 11.3 s, title at 12 s as the song ends. Game starts are a plain 1.6 s fade from black (LORE array no longer shown).
- Opening shortened: logo 0.3-2.5 s, lore lines at 3.3 / 4.9 / 6.6 s, title at 9.2 s.
- Opening lore shortened to: "In the beginning, the tower. On the tower, the Spyre." / "Every age has ended the same way." / "In fire..." (each on its own line; title at ~10 s).
- Opening lore is now one line in two beats: "In an age before memory," / "atop a tower of ash..." (title at ~8.6 s).
- Choice menu: Pull and Shove icons are dot-and-arrow glyphs rotated to the actual direction the target piece will move (flip-aware). Recall icon = crown in a dashed ring (option B). Swap unchanged (option C).
- Pull/Shove icons enlarged (48 px in 62x54 buttons), bolder strokes, wider gaps between dots and arrows.
- Clock: 10:00 each from the start (runs from White's first move, no increment); at the collapse both reset to 5:00 regardless of time left, then +3 s per move. Optional menu Clock still overrides.
- Title: Timed (10 | 5+3) / Untimed toggle under PLAY, remembered in localStorage spyre_timed. Untimed = no clocks at all (announcement subline drops the time). Applies to every mode.
- Title PLAY button: just "Play" (no "vs the computer" line).
- Online: Timed / Untimed switch on the Play online screen (shares the title setting). The host's choice is sent in the start message (timed) and the guest adopts it; chat notes which clock the room uses.
- Vanguard icon: helm that rises into a leaf-shaped spearhead (socket collar, T visor, pale eyes).
- Empress: center ring replaced by a cut diamond gem (.gem, pulses brighter); strong pulsing aura via --qglow: Light = gold (#ffc531 gem), Dark = violet (#d58cff gem).
- Empress gem: emerald on the Light crown, violet on the Dark, with a pulsing radial flare (.piece.queen::after, gemFlare). Auras use fixed-color keyframes (queenGlow gold, queenGlowB violet) instead of CSS variables so they also animate on iOS.

## Last walk + How to play redesign (2026-12-16)
- Last walk into the Spyre when an army has no pieces left that can push an Empress; "The Spyre feeds..." for every Spyre death.
- How to play redesigned: dark red sheet, two win cards (edge / Spyre glow), 3 numbered steps, color-coded tap-to-open cards, board-colored piece diagrams. No pyre/fire/hole wording.

## Stone petrify, tan board, Ravens (2026-12-16)
- Petrified pieces turn to stone (pale marble for Light, dark basalt for Dark) via #stoneTex filter; no outline.
- Pin outline thinner (1.8px).
- Board back to classic tan (#f0d9b5 / #b58863).
- Vanguard renamed Raven (still a spear knight; internal type infantry).

## Pinned = red pulse (2026-12-16)
- Pin outline removed; pinned pieces pulse their body fill to red and back (1.2 s), via @property --fill. Starts at --pin-delay.

## How to play v3, green glow, wording sweep (2026-12-16)
- White Empress aura now emerald to match her gem.
- Raven renamed back to Vanguard.
- How to play: goal first, then big piece cards (current army only, one-liner each, tap for diagrams; old Spear pieces in diagrams swapped for Vanguards), then turn steps, then the action buttons with their icons, then short rule cards.
- Wording: no kill/death/sacrifice/devour/curse/grave/abyss/void. Sacrifice is now "Last stand" (new arrow icon), Haunted Keep is Stone Keep, skull flash on falls removed, level titles softened.

## How to play diagrams match the game (2026-12-16)
- Example boards draw stone (petrified) and pinned (red pulse) pieces exactly as the game does, via "stone"/"pinned" flags in GUIDE; all X marks removed; Spear pieces replaced with current army pieces.

## Big center countdown (2026-12-16)
- Last 5 full moves before the collapse: a huge violet number (5..1) slams into the center (~0.15 s), board shakes, rock thud, fades by 1.2 s. Fires when White is to move (PYRE_AT - ply even, <= 10).
- Corner counter now counts full moves too, so both agree.

## End card, scoring, buttons, Wall feet (2026-12-16)
- Scoring: anything into the Spyre is x3 (was x2; Empress already x3). Pinning the enemy Empress = 100 (EMPRESS PINNED).
- Sides are Dawn / Dusk (no more "The Darkness prevails").
- End card: VICTORY/DEFEAT/DRAW banner, level badge, XP breakdown counting up (points, victory +300, battle +50), bar fills, LEVEL UP! with badge pop and ascend sound, gold PLAY AGAIN with shine; stats folded under "Battle stats". Old Ascended! callout removed.
- Action buttons sit right above the tapped piece (below if that would cover your selected piece or leave the screen).
- Wall has stubby legs and big flat feet (no base).

## All big moments full size (2026-12-16)
- Callouts no longer shrink when it happens to the opponent: same size, full hold time, board quake and full hit sound for both sides (cornering their Empress plays a strike instead of your dread).

## Callouts centered, title only; angelic Recall (2026-12-16)
- Big-moment text is centered on the board (vertically and horizontally), with no subtitle line.
- Recall: own white-gold callout, light columns on both squares (fxBeam), and an angelic sound (angelLight: soft major-chord swell, airy shimmer, rising bells) instead of the war horn.

## Holy Recall (2026-12-16)
- Recalled! is gold with a radiant pulsing glow over a white-gold halo and slow spinning light rays (no dark band), plus rising gold light-dust.
- Both squares: pillar of light, gold dust, and a glowing light outline on the square edges (~2.4 s).
- Teleport: no slide. Each piece flashes white, thins to a sliver of light and vanishes, then re-forms on the other square from a sliver (~0.5 s total).

## Recall polish, readable taken pieces (2026-12-16)
- Recalled!: no big sun rays (faint slow rays hug the word only, so the light columns show), dark-gold outline plus an outer white outline.
- Taken pieces in the name bars: dark ones get a crisp white outline, no glow; icons squeeze to fit instead of being cut off.

## Recall sound: blade ring (2026-12-16)
- angelLight is now a fast holy blade-ring: bright noise slice sweeping up, inharmonic steel ring, short bright D-major flash, 2.6 s hall. User picked it over a two-harp-note option.

## Fast callouts (2026-12-16)
- Big moments now work like the countdown: no dark band, slam in, drift up and vanish in ~1.25 s (Recall 1.6 s; the long "Cast the Empress into the Spyre!" keeps 3.4 s).

## Premoves (2026-12-16)
- During the computer's or online opponent's turn: tap your piece (blue outline + its moves), tap a square (both squares tint blue). Choice buttons work for push/pull etc. Fires ~0.3 s after it becomes your turn if still legal (samePre match), else "Premove dropped". Tap anywhere to cancel. One at a time. Cleared on reset, undo, review, game over. Not in pass-and-play.

## Premoves removed (2026-12-16)
- Rolled back to before premoves at the user's request ("until we figure it out"). The premove build is kept as Helmfall_with_premove.html in the work folder (commit aab151c on GitHub has it too).

## Pin vs petrify fix, faster callouts (2026-12-16)
- A shot that pins a piece AND knocks it next to a Wraith now says Pinned! (it said Petrified!) and scores both.
- Callouts a bit faster: ~0.95 s on screen.

## Bigger floating callouts (2026-12-16)
- Callout text much bigger (up to ~104px; longer words ~72px), slams in once with no wobble, floats ~120px up while fading. Board no longer shakes on callouts.

## Callout timing: slam, hold, float (2026-12-16)
- Old coShake on the text removed (it was still winning over the override). Callouts: slam in 0.15 s, hold still ~0.4 s, then float up ~110px while fading; 1.45 s total.

## Gargoyle callout: Taken! (2026-12-16)
- The Gargoyle's last stand now flashes "Taken!" (points pop-up "TAKEN"). The move is still called Last stand on its button and in How to play.

## Puzzles + brain features (2026-12-16)
- Title > Puzzles: 6 engine-checked puzzles (The Charge, Brute Force, Arrow of Fate, Taken!, Feed the Spyre, Recall!). You play White; bar under the board with Hint / Retry / Next / All; solved ones get a check (localStorage spyre_puzzles). No XP, untimed, no over card, taken-pieces strip hidden.
- AI features 26-33 added (Brute, Wraith material split out, stones, Wraith petrify reach, unused Recalls, Empress pinned, Empress / pieces next to the lit Spyre). Weights for the new ones start at 0 (Wraith kept at the old Gargoyle value) until round 6 training finishes.

## Piece puzzles (2026-12-16)
- Puzzles grouped by piece (Vanguard, Brute, Archer, Gargoyle, Wraith, Templar, Wall), big icon + solved count, Easy/Medium/Hard: 19 puzzles, all engine-checked (train6/pp.js + pz2.js). Goal types: win, fall (knock a piece off), stone:N, pinq (pin the Empress), save (survive the reply).

## Puzzle dropdowns (2026-12-16)
- Each piece is a tap-to-open dropdown with its puzzles inside. Purple "New here? Learn the moves first" button at the top opens How to play. Title order: How to play above Puzzles.

## Brain round 6 (2026-12-16)
- 34 features (8 new for current rules). Self-play 1,500 games depth 2 -> fit -> round 6 brain. Beat round 4 69-27-4 (100 games, depth 2). Now built in. brains/helmfall_brain_round6.json.

## Archer B + stone tiles (2026-12-16)
- Archer icon: hooded archer in side view holding an upright bow (no arrow pointing anywhere), on a base; no 180 rotation for Black. Used everywhere pieceSvg is (board, bars, How to play, puzzles, menus).
- Petrified: the tile under the piece becomes a cracked grey slab (.sq.stoneTile, also in How to play diagrams), piece keeps stone texture plus a thin white outline.

## Danger look-ahead (2026-12-16)
- SEARCH_EXT: at search leaves, if the side to move can throw the enemy Empress off right now (only moves near her, skipped when no drop within 2 squares), score it as a win. Beat the same brain without it 43-24-13 (80 games, depth 2). ~3x slower per move, so the bot now counts its real thinking time toward its human-feeling pause.

## Easy/Hard + arrow blink fix (2026-12-16)
- Title: Easy / Hard toggle (localStorage spyre_diff, default Easy). Hard = 3 deep + danger look-ahead. Easy = 2 deep, no look-ahead, window 35 (30% of moves 120) so it often settles for a decent move. Easy lost 10-30 to a 2-deep Hard stand-in.
- Arrow: the white path flash no longer lights the target square (it covered the hit piece, which looked like a blink).

- Edge ring: kept the original glow (pulsing test reverted). While the ring is lit, the last move's two squares are redrawn on top of it with a gold fill and gold frame (svg#lastMark, z 5) so the last move is always visible.

- Shot lag fix: the bot search (synchronous) started 60 ms after the player move and froze the rAF-driven arrow on phones. scheduleBot now waits animWait() (arrow flight + 450 ms, else 500 ms) before searching; total pause unchanged. 6x CPU-throttle test: arrow frames 3 -> 12.

- Last stand pop-up button is now a skull (ACT_ICON.sacrifice). How to play "The buttons that pop up" lists only the buttons the pop-up can actually show (survey of 12,000 positions: shove, pull, swap, last stand). Removed Move/Shoot/Jump/Recall rows; those are single-tap moves explained in the piece cards.

- Pop-up icons: shove = arrow up off a bar, pull = arrow down onto a bar, swap = up/down arrows (user design, filled). Rotation offset +90/-90 so they point the way the piece goes. Skull got teeth. "Last stand" renamed back to "Sacrifice" everywhere (button, card, hints, stats, log).

- Recall target: spinning, glowing gold dashed ring (.ring.recallMark) on the Empress when a Templar can Recall (not adjacent; adjacent stays the normal swap marker).

- Target markers: pieces you can act on get one plain ring + small badges (same icons as pop-up: shove/pull rotated to direction, swap, sacrifice, shoot) in the square's bottom corners. Replaces dotted-square / dashed-inner-ring code.
- Empress glow toned down (3-5px + 6-11px) with a crisp white outline between crown and glow.

- Empress white outline halved (0.6px).

- Empress outline: replaced 4 chained offset drop-shadows (uneven) with an SVG dilate filter #qOut (radius 0.75), even on all sides.

- Comeback callouts (tideCheck after each move, state in gstats.tide so undo restores it): a side that has been 2+ pieces down (non-Empress pieces on board) gets "Balance restored!" (silver, harp stinger) on reaching even, and "The tide has turned!" (sea blue, level stinger) on going 1+ ahead. Each once per side per game.

- Petrify flash: on the "Petrified!" callout, a full-screen white double-flicker (0.55s, z 34 under the callout) with a large slate Wraith silhouette looming through it. Skipped with reduced motion.

- Announcer voice (Bobby): Pinned / Petrified / Sacrifice lines, trimmed, pitched to 0.9, lowpassed, light grit, ~0.75s dark convolution reverb; 64k mono mp3 base64 in VO_SRC, played via voice(kind) in showCallout at gain 0.5 (pin, stone, sac). Pin now gets a red flash with a looming Archer (mirrors the petrify flash).

- Voice lines leveled (30 ms RMS envelope gain, so quiet syllables like "-trified" are not lost); playback gain 0.38.

- Callouts with a voice line (pin, stone, sac) skip the stinger: voice only.

- "Forsaken!" renamed "Banished!" (piece off the edge). Voice lines added: Banished (fall) and Cornered (queen callout titled Cornered!, keyed "corner"). Voice-only on those too.

- Cornered wins for the Empress: a shot that pins an Empress and leaves her cornered skips the "Pinned!" callout (and its red flash/voice); only "Cornered!" plays.

- Reverted target badges: back to the soft grey ring on every actionable piece; the pop-up menu (with the new bar/swap/skull icons) only appears when a square has 2+ actions. Single actions happen on tap.

- Gargoyle sacrifice callout and points label now say "Sacrifice!" / "SACRIFICE" (match the voice line).

- Last-move marker during the collapse countdown is now square styling (.sq.lastHot: gold fill + gold/white inset frame) under the pieces, instead of an svg over them (which tinted and covered the piece). svg#lastMark retired.

- Gold last-move frame (.sq.lastHot) now shows all game, not just during the collapse countdown.

- Last-move highlight two-tone: faint yellow (.sq.lastFrom) where it started, bold gold frame (.sq.lastHot) where it ended. Shots: Archer + target's old square faint, knocked-to square bold.
- Screen flashes (pin red, petrify white-blue) no longer show a silhouette.
- pinTrail(): a pinned piece knocked back leaves 3 fading red glowing silhouettes along its path.

- Spyre lightning (spyreStrike): once the Spyre is open, violet-white jagged bolts strike down into it with a board flash and synthesized thunder. Big 3-bolt strike on Banished, Into the Spyre and Empress falls; small strikes at random every 9-25s. Off with reduced motion.

- Lightning strikes shortened to 0.2s with a lighter flash.

- Endings: Empress lost off the edge/collapse -> "VICTORY." / "DEFEAT." / "<SIDE> WINS." with "The Empress is lost to the void... but the Spyre will wake again." (Spyre flares then goes dark). Empress into the Spyre -> same headline with "The Empress was devoured by the Spyre. It sleeps... until it hungers for another." (Spyre dims after). Both hold ~4.8s and the stats card waits 6.2s (voidEnding flag).

- Ending lines shortened: "Lost to the void. The Spyre will wake again." / "Devoured by the Spyre. It sleeps... for now."

- New Wraith art: Bobby's vector hooded ghost (art_Wraith_source.svg) fitted into the piece icon (ICONS.wraith). Colors are mapped to side variables: body = --fill (Dawn cream #fcf1d4), outline/face = --line, trim = --wacc/--wacc2 (Dawn gold, Dusk violet #8d4cc0/#4e1f7a), highlights = --wlite. No base (it floats).

- Wraith outer outline thickened (stroke 30 source units on the silhouette and wisp paths only, not the face).

- Voice lines: 1.4x time-stretched copies (atempo, same pitch) in VO_FAST; used when a line starts within 1.8s of the previous one.

- Rule: a petrified piece cannot be shot or pinned (stone blocks the arrow). All 19 puzzles still solvable.
- Spyre pillar breathes: core opacity 0.28-0.85 and scaleX 0.7-1.08 over 2.6s, glow 0.25-0.75; see-through; lightning kept.
- Performance (iPad stutter in the collapse countdown): removed SVG blur filter on the doom-ring halo, removed crawling dash sparks, flicker now animates the whole svg layer (composited), removed mix-blend-mode on the full-board Spyre light layers and pillar, added will-change.
- iPad portrait: board fills the width (main max-width min(94vw, 100dvh-300px)); the side-by-side layout is now landscape only.

- Friendly push (Archer): an Archer can shoot a blunt arrow at the first ally in a line, nudging it 1 square along the line. No pin, no points. Not onto an occupied square, off the edge or into the Spyre; not a Wall, pinned ally or petrified ally. Move = kind "shoot" with friendly:true (dist 1). Visuals: light-blue dotted aim line ending in a flat bar (PUSH_COLOR #6fd0ff), dotted blue target ring (.ring.nudge), flat-headed light-blue arrow and trail. All 19 puzzles still solvable.

- Friendly push can now move petrified allies (knocked away from the Wraith = free again) and pinned allies (they move but stay pinned this turn). Puzzles still all solvable.

- Friendly push aim line: straight, stops at the near edge of the ally square with the flat bar on that edge.

- Friendly push only at range: the ally must be at least one empty square away (no push on adjacent allies).

- Removed the sped-up voice takes; every voice line plays at its normal speed.

- Spyre pit: dark crust with jagged crack network (SVG mask) showing flowing orange/violet lava (animated gradient), a soft blurred under-glow along the cracks, and slow churning blobs beneath. Pit no longer hue-shifted (embers still are). Light column fades less (core 0.6-0.95, glow 0.5-0.85).

## Army change: Mage replaces the Wall (Dec 17)
- Wall removed from the standard formation; the **Mage** stands front-centre (layout A). Test formation "hauntB" (Templar front-centre, Mage beside the Empress) kept in FORMATIONS.
- **Mage**: steps 1 any direction; never shoves. Ranged pull (move kind "draw"): first piece in any of 8 lines, at least 1 empty square away, moves 1 square toward him. Not a Mage, not a Templar, not a petrified piece. Enemies can be drawn into a drop (the Spyre); allies never. Visuals: jagged lightning aim line (zigPath, MAGE_COLOR #b98bff), dashed violet target ring (.ring.draw), lightning zap on cast (mageZap). Icon: hooded figure with a gem-topped staff (--mgem: cyan Dawn, violet Dusk). AI features map the Mage to the old Wall slots.
- **Templar**: unbreakable shield (shielded()): can't be pushed, pulled, charged, dragged over or knocked back; an arrow pins him in place (dist 0). Swaps only with his own Empress; Recall once each, unchanged.
- **Archer**: friendly push removed (own pieces block the arrow again).
- Puzzles: Walls replaced by Templars; Brute Force and Through the Ranks redesigned; new Mage group (Draw Them In, Rescue, Into the Fire). All 21 checked solvable. How to play: Templar and Archer diagrams updated, Mage section added, Wall section removed.
- Balance (70-80 bot games each): old army median 69 moves, 8 capped draws; layout A median 55, 4 draws, W37/B29; layout B median 64, 12 draws. Removing the Mage: short side 48%; removing a Templar: 42%.

- Mage pull range limited to 4 squares.

- Archer can shove the piece beside him 1 square like other pieces (friend or enemy). Frees petrified allies by moving them off the Wraith line. How to play updated.

- Mage can pull petrified allies (frees them); enemy stone still unpullable. Recall ring spin fixed (keyframes keep translate(-50%,-50%) so it stays centered).

- Vanguard blocks arrows: cannot be shot, pinned or knocked back by an arrow; still shoved/pulled. Archer guide examples switched to Brute; Vanguard guide line added.

- Spyre look reverted to the original: blurred violet pillar glow (with screen blend) and the plain glowing pit; magma cracks and see-through breathing beam removed. Lightning strikes kept.

- Mage can body-shove the piece beside him 1 square (friend or enemy), like the others. How to play updated.

- Templar unbreakable shield removed: anyone can shove, pull, charge or drag him. He only blocks arrows now (like the Vanguard): no shot, no pin. Blocked-shot X also shows on Templars/Vanguards. Text/guide updated.

- Mage protection spell: allies orthogonally beside an active Mage (not pinned/petrified) cannot be petrified or pinned. Shown as a glowing blue plus outline (outer edge only; same-side Mages merge). Two adjacent Mages protect each other. Guide/tooltips updated.

- Protection spell is petrify-only now: warded allies can still be pinned by arrows.

- Protection spell now covers only the squares directly left and right of the Mage (3-square blue bar outline). Mage keeps shove and pull.

- Protection spell visuals: bar outline only while the Mage is selected; otherwise a blue frame appears only on an ally the spell is currently saving from an adjacent enemy Wraith.

- Front rank swapped: Archer, Brute, Vanguard, Mage, Vanguard, Brute, Archer (Vanguards in front of the Templars). Old opening book disabled (built for the previous rank). 120 bot games: W57 B53 D10, median ~55 moves.

- Vanguards no longer block arrows (only Templars do). Vanguard text/guide reverted.

- Blocked shots (Templar/Wall first in line) no longer draw a dotted line or X: no shot option is shown there.

## Project split into folders (Dec 18)
The single-file game is now split. Edit these files directly in this repo (the old /home/claude/m/Helmfall_Prototype.html is retired; last single-file copy: Helmfall_before_split.html):
- `index.html` page markup; `css/style.css` all styles (asset paths are `../assets/...`).
- `js/engine.js` rules + bots (globals, "use strict"); `js/game.js` screen/input/animation/sound (wrapped in `if (typeof document !== "undefined") { ... }`, loaded after engine.js).
- `assets/fonts` (Grenze 700/900), `assets/art` (app-icon.png, studio-logo.png, title-art.webp, source/wraith.svg), `assets/voice` (pinned, petrified, sacrifice, banished, cornered .mp3, fetched at load into voRaw and decoded on first play), `assets/music` (title-song.mp3, end-theme.mp3 fetched at load as END_THEME_RAW; guitar layers go here later, see its README).
- `tools/art` art helper scripts; `brains/` bot brains.
Workflow: local server `python3 -m http.server 8766 --directory /home/claude/helmfall`; `python3 /home/claude/m/terr.py` checks page errors; `sh /home/claude/m/mkeng.sh` rebuilds eng_mage.js for node tests (puzzles: train6/pzm.js).
Artifact: publish_files with every game file (index.html, css, js, assets) in mode "replace".

- Gameplay music: 6 guitar loops (assets/music/layers, 25.6 s each, synced on one clock). 1 from start, 2 at random move 2-6, 3 at move 10, war at move 20/collapse: 3 finishes its loop then 4+4b+5 take over. Fades out on game over, off on title/setup. Menu has Music: on/off (spyre_music).

- Game-start backwards intro song off (INTRO_ON=false). On game over the gameplay music fades out (2.5 s) before the end theme starts.

- Fix: voice lines silent after the split (voBuf declaration was lost); restored.

- Intro "Tap to begin": Space or Enter also starts it (and skips the intro) on a computer.

- index.html now loads css/js with ?v=<stamp> so browsers pick up new versions (GitHub Pages caches ~10 min). Bump the stamp on each release.

- Collapse callout ("Cast the Empress into the Spyre!") now plays smashHit (stone smash) instead of the warHorn synth chord. Bump ?v= stamp each release.

- Protection spell back to the 4 orthogonal squares (petrify only). Mage keeps shove + 4-square pull.

- Mage pull: own pieces only (incl. petrified allies and the Empress), whole-board range, first piece in line, >=2 squares away. Puzzles Draw Them In/Rescue/Into the Fire replaced by Pull Back / Long Reach / Stone Shield (all save-goal, unique solutions). 120 bot games: W54 B51 D15, median ~65 moves (longer than before).

- Petrified pieces: only the lower half turns to stone (jagged clip, svg.stoneHalf overlay copy), top keeps side colors. Mage protection shown as white wisps + motes (#wardLayer, renderWards) from Mage to each protected orthogonal ally, behind pieces; brighter when saving from an adjacent Wraith. Blue squares/plus removed.

- Protection spell replaced by Spell Break (move kind "cleanse"): Mage targets the closest piece in any of 8 lines (any distance, through the Spyre), if own & pinned/petrified. Pin removed; target gets bless token, Mage gets link {r,c,token}; linkedMage() checks link + clear line; warded() = linked. Link ends when target or Mage moves (applyMove strips bless/link from moved pieces), line blocked, or recast. UI: ring cleanse marker, sparkle menu icon, white preview line, spellBurst + "Spell broken!" callout + chime, lasting wisp from staff jewel (renderWards).

- Mage pull removed (draw generation disabled). Spell Break renamed Cleanse in all text; callout "Cleansed!". Cleanse line = crooked zigPath, white core + pulsing blue glow (.sbGlow/.sbCore), from the staff jewel. New Mage icon: staff held upright in front, gem at square center. Puzzles now: Staff Strike (shove, Easy), Shoulder Him (shove save, Medium), Break the Pin (cleanse a pinned Wraith, Hard; puzzle pieces support a 4th "pinned" flag).

- Mage: Cleanse retired (generation disabled). New Foresight (UI-level, useForesight in game.js): on your turn, select your Mage (not pinned/petrified) right after an enemy move -> eye button (#foresightBtn). Mage evaporates (fsGhost + motes), music plays reversed with a tape speed-up (musicRewind), reverse-swell + boom + chimes, blue rewind wash (body.rewinding); after 1.5 s the last undo snapshot is restored minus that Mage; FORESIGHT_BAN (engine playableMoves) blocks the same move from that position until the next move. Not available on the first move, after a collapse move, online, in puzzles, or once the game is over. Bot uses it when your move knocks off one of its non-Vanguard pieces. Puzzle Break the Pin replaced by Spyre Strike (Mage shove into the Spyre).

- Voice line "Recall" (assets/voice/recall.mp3, same processing as the others) plays on the Recalled! callout. Foresight callout now has its own kind "foresight" so it does not say Recall.

- Foresight: sound effects removed (no rewindSound, no callout stinger); only the reversed soundtrack plays.

- Foresight not available on either side's first turn (ply < 2).

- Fix: Foresight froze the game (callout kind "foresight" had no CO_GRAD colors -> crash mid-rewind). Unknown callout kinds now borrow the recall style, and the Foresight callout is wrapped so it can never stop the rewind. Tested vs bot: rewind, bot replies, play continues.

- Recall and Foresight sounds replaced with generic synth sounds. Recall: voice line dropped (recall.mp3 kept in assets but no longer loaded) and the blade-ring swapped for recallWarp (airy whoosh up + quick 4-note sparkle). Foresight: the reversed soundtrack (musicRewind, still in code, unused) swapped for timeWarp (reversed noise swell + falling wobbling tone, snaps into a 2-note shimmer), played as the Foresight callout stinger. Balance restored still uses angelLight (stinger "angel"). Stamp ?v=12181200.

- Recall now costs the Templar his life: the Empress takes his square and he is removed (engine applyMoveRaw swap+recall -> next[to] = null). Being gone is the record that it was used. Adjacent swap unchanged. Guide, piece card and the Recall! puzzle hint reworded; all 21 puzzles solvable (Recall! still unique). 40 bot games: W24 B12 D4, median 57.
- Recall animation (recallFx, CSS .rcCol/.rcUp/.rcDown): a column of light comes down onto both squares and stops exactly on each (square frame + floor glow); both pieces turn white, flicker and are pulled up about 2 squares into the light; the empty column fades; then only the Empress comes down out of the light onto his square (~1.1-2.0 s). rcLand keeps the rcDown class through re-renders. "Recalled!" callout waits until she lands (fxDelay 1450); sound split into recallBeamUp (rising hum, with the beam) and recallWarp (down-whoosh + sparkle, the callout). animWait = 2400 ms after a Recall so the bot waits. Flipped board uses mirrored column keyframes (untested visually). Stamp ?v=12181215.
- Mage teleport idea rejected by Bobby (not built).

## Mage: Raise the dead replaces Foresight (Dec 18)
- Rule: on his turn (not pinned/petrified) the Mage brings back one of his side's fallen pieces onto his own square and is gone himself. Any fallen piece except the Empress (her fall ends the game) and the Mage. Engine: move kind "raise" {fromR,fromC,toR=fromR,toC=fromC,raise:type}; fallenTypes(board,color) = starting army (BACK_ROW+GUARD_ROW) minus what's on the board; RAISE_POOL overrides it (puzzles set pz.fallen or {w:[],b:[]}; null otherwise). Raised piece gets id "rz<n>". moveId includes ^type. Notation: Me5^e5=R.
- Foresight retired: FORESIGHT_ON=false in foresightOk (code kept; bot never uses it).
- UI: small pulsing violet arrow button on the selected Mage's top-right corner (#raiseBtn, renderRaiseBtn) when raise moves exist; tap opens the action bar with one simple glyph per fallen kind (ACT_ICON.raise_<type>: shield Templar, sword Vanguard, hammer Brute, bow Archer, wing Gargoyle, ghost Wraith, spear, wall).
- Effect (raiseFx, CSS .rdBox/.rdGlow/.rdRune/.rdPillar/.rdDis/.rdMote/.rdRubble/.rdRise, ~2.3 s): violet glow + spinning rune circle on the floor; the Mage turns violet and dissolves top-down into drifting violet motes; a low dark swell (darkRaise sound); then the fallen piece rises out of the ground (slides up from below the floor line, clipped), dark violet first, then its own colors, with rubble and a short violet pillar; rumble + chime. "Risen!" callout (violet, kind raise, no stinger) when it is up. rcLand carries the rdRise class through re-renders. animWait = RAISE_MS+300.
- Puzzle: "Shoulder Him" (Mage, Medium) replaced by "Rise of Stone" (raise a Wraith next to three enemies: stone:3, unique). All 21 puzzles solvable.
- Bots: 60 games W28 B25 D7 median 61; 30 games: 47 raises (~0.8 per side per game), mostly Gargoyle/Archer/Wraith.
- Known nit: stone on pieces next to a raised Wraith shows at the start of the effect, before the Wraith is up.
- Stamp ?v=12181235.
- Soundtrack swapped to 6 string loops (assets/music/layers/strings-1..6.mp3, 24 s): 1 start, 2 move 10, 3 move 15, 4-6 at move 20 on the loop line. Guitar loops moved to assets/music/guitar-v1 (unused).

- Strings layer 6 lowered (gain 0.8 -> 0.5).

- "You have no chance..." taunt (hopeCheck/hopeShow in game.js): after the collapse, if simEvalFor(board, side) < -1500 on 4 own turns in a row, that side's human player gets Forfeit / Fight on (vs bot, pass-and-play, online on own screen; once per side). Fight on + win = "Defied the odds!" +250. Calibrated on 80 bot games (~9 in 10 such sides lost).
- Soundtrack trimmed to strings 1-3: 1 start, 2 at move 10, 3 at move 20. Layers 4-6 removed.

- Music start: layer 1 at full level from the first beat (no 2.5 s master fade), so the first chord is not cut off.

- Mage is immune to petrify (haunted() and stoneable() skip mage). How to play + description + Wraith text updated.

- Wraith gaze tendrils (#gazeLayer, renderGaze): stone-mist links from each unpinned Wraith to every piece it petrifies, root dot in the Wraith side color.

- Wraith gaze tendrils now drawn behind the pieces (z-index 1).

- Menu redesigned (index.html #menuSheet, styles at end of style.css): dark bottom sheet, 3x2 icon tiles (Resume, New game, How to play, Your army, Moves, Main menu), Settings with switches (Music, Sound, Clock, Mode; msFormat() turns "Name: value" text into label + switch/pill), Developer tools tucked in a collapsible section. Old duplicate Music button (retired built-in ambient music) removed; musicEl now a detached element.
- How to play refreshed: Swap = Templar with Empress only, Shoot button added, Wall leftovers removed (Vanguard/Brute), Wraith mist + half-stone line, Wraith summary, Empress-in-danger save line.

- Raise the dead choices now show the real piece silhouettes (pieceSvg) instead of the raise_* icons.

- Audio pauses when the page is hidden (lock/app switch): audioAway() suspends the AudioContext and pauses the title song on visibilitychange/pagehide, resumes on return; sfxCtx() and musicTick() never resume while hidden.

- App icon recut from title-art.webp (crop 85,149 690px) so the whole SPYRE word sits inside the rounded square; 180px app-icon.png (+512px copy).

- Blocked arrows shown again: faint dotted path to the edge of the Templar/Wall square, a white shield bar where it stops, and a red X.

- Recall no longer costs the Templar his life (replaces the earlier rule). Engine swap+recall: the Empress and Templar trade places and the Templar gets recalled:true, so each Templar has one Recall per game. Only the Mage trades a life (Raise the dead). UI: selecting a used Templar shows a grey, still ring on his Empress (.ring.recallMark.used) and the label says "Recall used". recallFx now lands both pieces.

- Second soundtrack "Orchestra" (Gameplay 2): 9 parts in assets/music/layers/gameplay2-*.mp3, each a 46.27 s (64-bar) cycle exported in sync. TRACKS table in game.js; part enters at its move number on the next boundary of its own clip length (Ableton clip lengths: 1=32, 5=64, 8/15/18/20-1=16, 20-2/27/30=32 bars). Menu row #trackBtn "Soundtrack: Strings/Orchestra" (localStorage spyre_track) switches and reloads. Strings unchanged.

- Orchestra: parts 5 and 8 now come in on the next bar after their move (1 and 8 are percussive; 5 can overlap right away). Others still wait for their own loop line.

- Orchestra is now the default soundtrack (a saved spyre_track choice still wins).

- Orchestra: 20-2, 27 and 30 lowered from 0.7 to 0.45 (about -4 dB).

- Orchestra drama (musicDrama in game.js): from move 15 the last five parts (18, 20-1, 20-2, 27, 30) follow a drama level, not fixed moves. Level = slow base by move (19:1, 23:2, 27:3, 33:4) + heat from momentum (score swing over a full move >250 or lead flip past +/-100 = +2 for 3 moves; >120 = +1 for 2 moves) + 1 if an Empress is cornered + 1 during the collapse. Rises at once, falls one part per full move (2 s fade). Parts still enter/leave on their own loop lines. Thresholds from bot games: full-move swing p95 ~110, p99 ~245.

- How to play: Templar Recall line now says once per game, trade places, grey ring when used (was: he dies). Archer Templar-block line mentions the faint line with an X. Added Recall to the button list.

- Orchestra after move 25: musicEvolve picks a new scene every 16 bars (SCENES: strip/pulse/breath at 1, mid/glide at 2, rise/soar at 3, full at 4), target intensity from the drama level +/- a little randomness, never the same scene twice. Changes land on the 16-bar line; entering parts hit on the downbeat or swell over 4 bars; leaving parts fade over 1 or 4 bars. 20-2/27/30 lowered again to 0.3.

## Orchestra take 2: new Gameplay 2 stems (Dec 19)
- Bobby's new 10 stems replace the old Gameplay 2 set: assets/music/layers/gameplay2-{1,5,8,12,15,20,22,25,30,random}.mp3 (160 kbps, from 46.265 s WAVs, 166 BPM, loop = 64 Ableton bars, bar 0.723 s). Removed gameplay2-18, -20-1, -20-2, -27. Exports were normalized (all 0 dB peak), so TRACKS.orchestra.gain follows his Ableton faders relative to part 1 (g1 0.7, g5 1.29, g8 0.95, g12 0.19, g15 0.23, g20 1.38, g22 0.33, g25 0.29, g30 0.27, Random 1.8 capped). Full stack peaks about -5 dB after the 0.32 master; a gentle DynamicsCompressor now sits on the music bus.
- Build: part 1 the whole time; 5 at move 5 (next 8-bar line), 8 at move 8 and 12 at move 12 (next 16-bar line, 2-bar fade).
- From move 15 the music no longer waits for moves: musicEvolve runs on the music clock, a new scene every 16 bars (35% chance to hold 32). Part 1 always on. Moves 15-19: SCENES_A (parts up to 15, first scene brings 15 in, hovers mid intensity). Move 20+: SCENES_B (all parts, first scene brings 20 in), intensity from the drama level +/- randomness, 15% chance to breathe down to 1 + one part. Entering parts hit the downbeat or swell over 4 bars; leaving parts fade 1 or 4 bars.
- Random (harp hits at bars ~24-44 of each 64): from move 20, at a 32-bar line, 35% chance of one full 32-bar pass, at least 6 scenes apart.
- Big-moment reverb: musicVerb(amount) swells a 3.6 s convolver send on the music (0.25 s up, holds 2 bars, dries out over 6). Fired from callout(): fall .45, sac .55, queen .75, crumble .45, spyre .6, recall .4, raise .5, tide .35; plus a big momentum swing (musicDrama) .35.
- Stamp ?v=12190730.

## Guitar soundtrack + Random pick (Dec 19)
- Gameplay music is now only Orchestra and Guitar; Strings removed (strings-*.mp3 deleted, TRACKS.strings gone).
- Guitar: 7 stems in assets/music/layers/guitar-{rhythm,lead,anywhere,anywhere2,7,8,9}.mp3 (160 kbps from 40.32 s WAVs, 125 BPM, 84 beats). TRACKS.guitar bar = loop/21 (4 beats); phrase = 3 bars = 12 beats (anywhere riffs repeat every 12; 84 = 7 phrases). Normalized exports, so gains balance by loudness (rhythm 0.7, lead 0.94, anywhere 0.72, anywhere2 1.4, 7 0.43, 8 0.68, 9 0.94); full blend peaks about -5 dB.
- musicGuitar(S, moveNo, lv), decided once per phrase line: rhythm always. Leads (lead/anywhere/anywhere2) free from move 3: each phrase a lead may enter (0.18 + 0.07*drama), stays at least 2 phrases then 55% to stay; max 2 at once unless serious. Backing builds 8 at move 5, 9 at 8, 7 at 11; from move 12 a new backing set every 1-3 phrases (none/one/two/all, from drama +/- randomness; 18% breath-down from move 19). Serious (drama 4+, momentum heat 2, cornered Empress, collapse) -> full blend of all 7 for 2-4 phrases with a reverb bloom, then at least 6 phrases before another. Drops from move 14 (10%, 6+ phrases apart): one phrase of rhythm alone, then all backing slams back with a reverb bloom. Entries hit the downbeat or swell over a phrase; exits fade a bar or a phrase. musicVerb(amount, when) can now schedule on the line.
- Soundtrack menu: Random (default) / Orchestra / Guitar (localStorage spyre_track). Random picks a song for each new game (mus.picked resets on a new game); buffers cached per track (mus.bufs/readyT/loadingT), so switching doesn't reload. Choosing a song in the menu switches now; choosing Random keeps the current song until the next game.
- Stamp ?v=12191005.

## Epic soundtrack + music effects (Dec 20)
- Guitar: anywhere2 lowered 1.4 -> 0.55.
- New TRACKS.epic ("Epic"): assets/music/layers/epic-{2..6}.mp3 (160 kbps from 32.0 s WAVs, 90 BPM, 12 bars, phrase = 6 bars/16 s; 3/4/5 repeat every 16 s). Gains e2 .6, e3 .6, e4 .65, e5 .65, e6 1.0 (e6 is 8 dB quieter in the export). eS = Simple Guitar opener: its first export was silent, so it is not in files yet; part 2 opens until it arrives (add files.eS: "epic-simple").
- musicEpic per phrase line: eS alone, at a random move 5-8 it drops with an echo throw and 2 comes in; 3 on the next loop line (even phrase) so 2 and 3 line up; 4 at move 11-14 (or drama 3); 5+6 together at move 20 (16 if tense) with filter snap + reverb. Then evolving sets every 1-2 phrases by drama, 13% filtered drop (low-pass to 650 Hz over a phrase) then full slam, 12% breath to eS/2 alone with echo throw, full blast when tense.
- Music FX bus on every track: mus.lp low-pass (open at 20 kHz) before the compressor, and a delay send (dotted-1/8th of a bar, feedback .42, darkened) via musicSweep(freq, when, dur) / musicThrow(amount, when). Guitar drops now also filter down and snap open.
- Menu cycles Random / Orchestra / Guitar / Epic. Random still picks only Orchestra or Guitar.

## Gargoyle rework + Epic pacing (Dec 20)
- Gargoyle jump: exactly 2 squares in any straight line onto an empty square, over a piece or an empty square; never over (or onto) the lit Spyre (it would swallow him). Old jump-over-1 and pyre-jump code disabled with if (false).
- Gargoyle sacrifice: whenever he stands on an edge (any neighbour off the board), or with the edge/Spyre directly behind, he can drag any adjacent enemy down with him, whichever side it is on. Pull still offered too when there is room behind (UI shows a choice). Empress-danger eval: an enemy Gargoyle beside her on the edge = 950 threat.
- Epic: Simple Guitar opener holds to move 8 (file still silent, so part 2 opens until it arrives); 3 waits a full loop after 2; 4 at move 14-17; 5+6 at move 22 (19 if tense); after that one part in/out at a time, holding 2-3 phrases; swells over half or a full phrase; fades over a phrase; 20% chance of a reverb wash on a phrase line from move 6.

- Epic gains x1.5 (+3.5 dB) so its full stack (~-14.2 dB RMS) matches Guitar (-14.9) and Orchestra (-14.1).

- Epic opener added: assets/music/layers/epic-simple.mp3 (from the re-exported ePIC_Simple_Guitar.wav, 32 s, -16 dB RMS), files.eS, gain 0.6 so it starts at the same level as Guitar's opener. Plays alone until move 8, then hands off to part 2.

## Piece card + popup placement (Dec 20)
- #pieceCard (after #nav): select a piece and it shows a 20x20 pixel-art portrait (PX_MAP left halves mirrored, PX_PAL light/dark palettes, PX_BG; cached canvas data URLs via portraitURL), name, role (PIECE_ROLE) + army, and that piece's How to play lines (GUIDE). Empty state: "Tap a piece...". Phone: under the board; desktop grid: right column (bigger portrait). renderPieceCard() runs at the start of render(). Portrait source maps: /home/claude/m/px/maps.py (preview with prev.py).
- Choice popup (word bar): tries above, below, right, left of the tapped square; keeps the first fully on screen (visualViewport) that does not cover the selected piece, then clamps to the screen.

- Piece card: Wall portrait dropped (the Mage replaced it). New stone Gargoyle portrait (no horns: pointed ears, bat wings, glowing eyes, fangs; PX_GARG stone palette). Tapping any piece, enemy included, now shows its card (cardAt); your selected piece wins.

- Portrait animation (Punch-Out style): portraitURL(type,color,{bob,blink,glint}) frames, cached; pxAnimTick every 120 ms: head dips 1 px every 600 ms, blink 240 ms every ~2-4 s (eyes to shade, or dark for visors/wraith), gold/gem glint every ~2.5-5 s. Card portrait pops in with a stepped slide (pcIn). Off with prefers-reduced-motion.

- Piece card restyled after Bobby's mock: ornate gold (light) / violet (dark) frame with diamond studs, portrait framed, header = piece silhouette + NAME (Grenze, uppercase) + role, then 2-3 short rows (CARD_MOVES: [icon, title, one line]; icons from ACT_ICON + CARD_ICON shield/stone/noshove). Phones: compact (76 px portrait, title · text inline), fits above the toolbar on an iPhone; short phones (<760 px tall) show titles only with a 58 px portrait. Desktop: right column, rows full width under the portrait.

- Archer portrait: no hood; light army has feathered angel-wing ears (PX_MAP.archer), dark army bat-wing ears (PX_MAP.archer_b). portraitURL uses <type>_b for the dark army when it exists.

- Epic: Simple Guitar (eS) and part 2 never overlap: 2 starts on a loop line (even phrase) after move 8, the switch is a straight cut (0.01 s) with no fade; an eS breath later plays a full loop (sHold) and only starts on a loop line.
- Music effects: reverb only. musicSweep and musicThrow are now no-ops (filter and delay off, nodes left in place).
- Archer portrait is a woman: long hair framing the face, lashes, small mouth (both armies).
- Gargoyle 8-way drag was discussed and NOT built (Bobby: these changes are enough).

- Choice pop-ups end with a red cancel button (.choiceCancel, data-i -1): closes the pop-up, the piece stays selected.
- Epic: Simple Guitar replaced with Bobby's fixed export (epic-simple.mp3, -18.4 dB RMS); gain 0.6 -> 0.8 to keep the same starting level.

- Epic: part 2 now takes over from Simple Guitar at move 3 (was 8), still on the next loop line with a clean cut.

- Epic: Simple Guitar plays its 32 s loop once, then part 2 takes over on the next loop line (idx 2), whatever the move count. Clean cut, never both.

## Performance + voice delay fix (Dec 20)
- Voice lines were landing ~5 s late (on the next move): their first decode was queued behind the big music decodes. voWarm(S) now decodes every voice line before musicLoad starts any music.
- Lag: removed the unused low-pass and delay nodes from the music graph; the 3.6 s reverb convolver is only wired in while a swell is sounding (musicVerb connects master->wet, unplugs ~8 bars + 4 s later); the reverb IR is built once (mus.ir). Only the playing song stays decoded in memory (others freed on load). Headless test: two 65-80 ms main-thread stalls at music start gone.

- Tap fix: the clock calls render() every 250 ms and renderChoice rebuilt the pop-up buttons each time, so a press that spanned a tick lost its click (felt like needing a double click). renderChoice now only rewrites the buttons when their HTML changes (choiceEl._html).

## Bot in a Web Worker (Dec 20)
- The computer's search (simPickMove) used to run on the main thread and froze animations ~0.5-1 s after every move. Now js/botworker.js importScripts engine.js (same ?v stamp, from BOT_VER) and runs the search; game.js botThink(depth, win, ext, cb) posts board, color, seen, depth, window and the engine globals the game changes (EVAL_W, FORESIGHT_BAN, PYRE_LIT, RAISE_POOL, RING, SEARCH_EXT, SEARCH_PLY, SHOVE_BAN with current-board flag, since the engine matches it by board identity). Falls back to thinking on the main thread if workers fail or time out (15 s). Opening book still on the main thread. Headless: the 50-90 ms stall per bot reply is gone.
- Add new engine globals the game mutates to the worker message.

- Piece card titles match the voice lines: Wraith "Petrify" (was Stone gaze), Mage "Petrify-proof".
- The red cancel button now cancels the whole move: deselects the piece (and the card), so you pick again.

- Templar shield now carries a small crown (.hgCrown, detail colour) = his Recall. Board pieces get class "recalled" when p.recalled, which hides it.

## Spyre Trainer (Dec 20)
- trainer/spyre-trainer.js: offline desktop trainer (Node 18+, no deps). Loads js/engine.js in a vm, worker_threads pool (all cores but one). Round = self-play (depth 1, 1200 games) -> logistic fit of EVAL_W in JS (feature 19, the collapse-doom term, kept fixed) -> test match vs current (depth 2, 300 games) -> keep if new wins >= 53% of decisive games. Kept brains: brains/trained/round-N.json + latest.json, EVAL_W line rewritten in js/engine.js, index.html ?v bumped, then git add/commit/pull --rebase/push if Auto-sync. Control page on http://localhost:4747 (Start/Stop/Sync now/settings/rounds/log). Launchers: trainer/Spyre Trainer.command (Mac), .bat (Windows). Game timing mirrored: collapse at ply 40 (both Empresses fall = draw), Spyre lit from ply 40, 300-ply cap. State in trainer/state.json (gitignored).
- When Bobby says a new brain was pushed: pull, then update the artifact with js/engine.js + index.html.

- Trainer page: "Strongest pieces" panel ranks the current brain's material weight per piece (EVAL_W slots: archer 0, gargoyle 1, templar 2, mage 4 (old wall slot), vanguard 5, brute 26, wraith 27) with change since the trainer started. Current brain (pre-training): Wraith 528, Brute 450, Gargoyle 382, Templar 314, Vanguard 290, Archer 264, Mage -126 (stale: trained before the Mage had his current rules).

## Play style (Dec 20)
- Engine FEAT_N 34 -> 36: f[34] STYLE_DEV (pieces out of their home rows: Black r>2, White r<6), f[35] STYLE_AGGR (pieces within 2 of the enemy Empress). EVAL_W[34]=24 (use all pieces 30), [35]=0 by default. The trainer never fits 34+; its Play style settings (Use all pieces 0-100, Aggression 0-100 -> weight x0.8, Opening variety = random first plies) write them into js/engine.js. Old 34-weight brains get padded with the current style on import.

- Trainer sync is now self-healing: aborts any half-done rebase/merge, fetches, resets to origin/main, restores brains/trained, re-applies latest.json onto the current engine (only slots 0-33 except 19; style 34/35 from settings), commits and pushes HEAD:main. Tested against the exact conflict Bobby hit (diverged brain commit vs upstream engine change).

- Applied Bobby's trainer Round 1 brain (won 201-74 vs the old brain) to js/engine.js slots 0-33 (19 kept), style 34/35 kept (24, 0).

- Easy mode (botDiff "easy", the default) now plays with EASY_W in game.js: the brain from before Bobby's trainer (git 97eb770~1), style 0. botBrain() feeds it to the worker (g.EVAL_W) and the main-thread fallback. Hard keeps the trained EVAL_W from engine.js. Bot-usage check (12 games, Round 2 brain): Mage moved 55/708 times, Raise the dead played 21 times, so the Mage IS used; his negative value means an unspent Mage, not an unused one.

- Three computer modes on the title screen: Squire (easy: EASY_W pre-training brain, depth 2, loose window), Knight (med: trained brain, depth 2, window 15), Sovereign (hard: trained brain, depth 3, window 2). spyre_diff stores easy/med/hard. Game now has Bobby's Round 3 brain (synced by his trainer).

- Clock modes: 10 | 5+3 (data-timed 1), 10 | 10+3 (data-timed 2), Untimed (0), on the title screen and the online room picker. END_CLOCK_MIN is now a variable (5 or 10); spyre_timed stores 0/1/2; online start message carries endMin. How to play lists both.

- Phones in landscape (touch, max-height 500px) get #rotateCover: "Turn your phone upright" over the game (web pages cannot lock rotation on iPhone; a CSS counter-rotation would break the phone layout media queries and the popup/drag coordinates). Tablets and desktops unaffected. The game keeps running underneath.

- Orchestra is the default and only song unless the player changes it (musicPref "orchestra"; new key spyre_track2 so the old Random default resets). Menu cycle: Orchestra, Guitar, Epic, Random.

## Board skin: Frozen (Dec 20)
- Menu row #skinBtn "Board: Classic/Frozen" (localStorage spyre_skin). body.skin-frozen restyles every square state in ice (frost + cracks + glint, edge stripes, last/selected, stone tiles; corners stay black). #snowFx canvas on the board: 70 flakes, requestAnimationFrame, skips work while the page is hidden, off with prefers-reduced-motion. Cosmetic only; candidate for a $1 skin.

- Trainer: rounds 4-8 were rejected (plateau). Added Learning step (default 0.35): new brain = current + step x (fit - current) instead of jumping all the way to the fit, so it improves in small steps instead of learning noise. Fixed the phase label sticking on "Syncing to GitHub" after Sync now.

## Mage ward (Dec 21)
- engine mageWard(board,r,c): an ally straight beside an unpinned friendly Mage cannot be petrified (warded() = old link OR mageWard). Pins unaffected (Bobby unsure; ask before adding).
- renderGaze draws repelled gazes: a faint short gaze from the Wraith breaking on a bright gold shield arc at the edge of the warded square, with sparks (.gzWard, .gzSpark). No square colours.
- Mage card: Raise the dead / Ward / Petrify-proof. How to play: new Ward line with a diagram; DESC updated.
- Puzzles: all 21 still solvable; hints for Sacrifice! and Recall! updated to the new rules.
- Note: the trainer brain was trained without the ward; let it run a few rounds so it learns it.

- Ward indicator simplified (Bobby: arcs were confusing): no arcs/sparks; a piece the Mage is protecting gets a small shield badge (.piece.warded::before, gold light / violet dark) only while an enemy Wraith is beside it. pieceKey now also tracks :ward and :rc (Recall crown).

## New ending song with random reverb (Dec 21)
- assets/music/end-theme.mp3 replaced with Bobby's End.wav (10 s, 160 kbps; old one in git history). It is ~7 dB quieter than the old one, so endTheme() lifts it (gain 1.4) into a fast limiter (DynamicsCompressor -4 dB, 12:1).
- Each game over rolls its reverb at random (1 in 4 each): none; some (wet 0.3, ~2.4 s); a lot (dry 0.85, wet 0.65, ~4.5 s); drenched (dry 0.45, wet 1.05, ~8 s long tail). Hall length +/-15% and its brightness (low-pass 4.5-8.5 kHz) vary too. Rendered levels: all four within ~2.5 dB RMS, peaks below 0 dB; drenched rings ~3 s past the song.
- stopEndTheme() now also fades the output (endOut) over 0.3 s, so a drenched tail doesn't ring on into the menu.
- Note: the reversed game-start intro (INTRO_ON=false) also uses this file if it is ever turned back on.
- Stamp ?v=12210840.
- (Dec 21, later) Bobby heard a fade-in on the ending: it came from the reverb rolls lowering the dry signal (0.85 / 0.45), so the opening hit soft while the hall built up. Dry now stays full (none/some/a lot 1.0, drenched 0.9); only the wet amount varies (0 / 0.3 / 0.6 / 0.95). No fade-in anywhere on the ending. Stamp ?v=12210845.

## Mage Ward removed (Dec 21, later)
- Bobby asked to remove the Mage's Ward. engine: MAGE_WARD = false makes mageWard() return null, so allies beside a Mage can be petrified again (warded() still covers the old Spell Break link, which is unused). The shield badge (.piece.warded) and repelled-gaze effects key off mageWard(), so they no longer appear; their code is left in place behind the switch.
- Text reverted: Mage card back to Raise the dead / Petrify-proof ("A Wraith can't petrify him.") / Step & shove; DESC back to "Immune to petrify."; How-to-play Ward line removed. The Mage himself is still immune to petrify.
- All 21 puzzles still solvable; bot game runs with no errors. Stamp ?v=12210950.

## Piece card: instant, special + weakness; Orchestra part 5 entry (Dec 21)
- Piece card appears instantly when you select a piece (pcIn slide/fade disabled). Move dots were already instant.
- Each card's first row is the piece's special (CARD_SPECIAL; Empress has none): a glowing band in the side colour with a small SPECIAL tag. Rows reordered so the special is first: Templar Recall, Vanguard Charge, Brute Heavy shove, Archer Shot, Mage Raise the dead, Wraith Petrify, Gargoyle Sacrifice.
- One short weakness per piece (CARD_WEAK), muted red-grey with a cracked-shield icon, in the header to the right of the name (so the card keeps its height): Empress can't move on her own; Templar slow, can still be shoved; Vanguard straight lines only; Brute slow, arrows and Wraiths stop him; Archer blocked by Templars and his own pieces; Mage raising costs his life; Wraith never shoves or pulls; Gargoyle Sacrifice costs his life. The old Archer "Templar block" and Wraith "No hands" rows became their weaknesses. Templar row text shortened.
- Card fit checked at 430x860, 390x844 (all fit) and 390x780 (same four cards clip under the toolbar as before this change; pre-existing).
- Orchestra: part 5 (Bobby: it seemed to fade in and cut off the first guitar chord). Its strums start ~35 ms before the bar line and the old entry ramped up 40 ms before the line over 50 ms. Now it enters on the next 4-bar line after move 5 (was 8), fully on 80 ms before the line (5 ms ramp). Hard entries in the evolving scenes use the same 80 ms / 5 ms timing.
- Stamp ?v=12211125.

## Ideas file (Dec 21)
- IDEAS.md holds designs Bobby wants kept but not built: Chaos mode with champion select, the Hellfire cannon and the Grappling goblin. Read it before building any of them, and ask Bobby first.

## Spyre fire arrows (Dec 21)
- Bobby: an arrow shot through the open Spyre turns purple and knocks back 2.
- engine (archer shots): the arrow notes viaSpyre when it crosses the lit center (PYRE_LIT, 4,4) before reaching its target. A normal 1-square knockback becomes 2 (dist 2): it stops after 1 if the second square is occupied; goes off the edge / into a drop if either square is one. Pinned where it ends (applyMove pin placement now uses target + dist * dir). Move carries fire: true. Templar block, shielded and stone rules unchanged.
- UI: target ring and aim line purple for fire shots (.ring.shoot.spyreFire, shotCol); in flight the arrow bursts into purple flame as it crosses the Spyre (bigger purple arrow, purple trail and lit squares, burst on the Spyre, hiss + growl), then the 2-square knockback animation (already existed).
- How to play (Archer): "Spyre fire" line added.
- Bots, 40 games: W19 B21, 4 fire shots (2 knocked a piece off); rare because most games end before the Spyre opens.
- Stamp ?v=12211200.
- (Dec 21) Move markers on stone squares: the faint grey ring/dot (rgba(0,0,0,0.16)) vanished on the grey .stoneTile, so Bobby couldn't see that his Brute could push a row starting with his own petrified Gargoyle. On .sq.stoneTile markers are now a dark ring/dot with a pale outline. (The push was always legal.) Wobbling pieces = "danger": the enemy can knock them off next move (findDanger). Stamp ?v=12211205.
- (Dec 21) Danger wobble removed (DANGER_HINT = false): Bobby wants players to spot threats themselves; the Empress's red "cornered" warning is the only danger hint. A red "!" badge was tried and dropped. Stamp ?v=12211210.

## Repo renamed to lowercase (Dec 22)
- Bobby renamed the repo UNMXD/Spyre -> UNMXD/spyre so the site is unmxd.github.io/spyre (the old /Spyre address no longer works; GitHub Pages does not redirect). Online-play message and notes updated. Stamp ?v=12221240.
- (Dec 22) Online bug (Bobby and Dam ended up "each playing bots"): the menu's "Mode: online" line is the vs-computer / 2-player toggle; tapping it mid-online-game flipped vsComputer on, reset that board only (no reset sent), and let the bot play that side while the room stayed connected, so the two boards split. Fix: modeEl click ignored when online or in a puzzle; botTurnNow() returns false whenever online. Verified with two localnet players. Stamp ?v=12221310.

## Shared brief for other AIs (Dec 22)
- SPYRE_BRIEF.md (repo root) is the plain-English source of truth that Bobby gives ChatGPT and Muse. EVERY chat that changes the game must also update it: rules, modes, features, and a line in "Recent changes". Keep it short and current; it is read by other AIs, not by code.


## Dec 22: Notion is the shared workspace
- Notion Spyre page has Start here (for AIs), AI Handoff (database), Assets (database), Rulebook, Decision log, Idea parking lot. Claude: on every game change, also update the Rulebook / Decision log / Assets as relevant, and check AI Handoff for rows For Claude with Status New.

## Shield Block: Archers can shoot Templars (Dec 23)
- Design direction (Bobby): turn Spyre's character exceptions into named, recognizable abilities with their own animations, sounds and voice lines; design the experience of playing and watching, not just the rule. First one: the Templar's arrow immunity becomes **Shield Block**.
- Rule: an enemy Templar is now a legal Archer target (engine: shoot move with blocked: true, dist 0). The hit changes nothing: no pin, no knockback; the Archer's turn is spent. Own pieces still block the shot. A blocked shot is effectively a waiting move; bots used it 3 times in 30 games (all late), balance W14 B14 D2.
- UI: no faint "X" blocked line for Templars any more (still for Walls); the Templar gets a normal target ring. The arrow flies, and on impact a white flash blooms on the shield and fades (.fxShieldFlash), with Bobby's laugh + chink clip (assets/voice/shield-block.mp3, temporary sound, VO kind "shield", gain 0.55). No callout, no pin trail.
- Text: How to play, Archer weakness ("Templars shrug off his arrows."), Templar Shield row ("Arrows can't pin or push him."), rules list, SPYRE_BRIEF.md.
- Stamp ?v=12230915.

## Heavy Shove: the Brute's row-of-2 shove (Dec 23)
- Second named ability (after Shield Block). No rule change: when a Brute shoves a row of 2 that includes an enemy piece (move.heavy, set in doMove), it plays as a heavy moment instead of a normal push.
- Choreography (HEAVY_HIT = 260 ms): the Brute leans back a third of a square and swells 8% (heave), then drives through (300 ms); the shoved row grinds along slowly (420 ms, heavy ease) from the hit. At the hit: heavyquake board shake (0.55 s, deeper and slower than quake; flipped variant), 14 dust puffs per shoved piece (.fxDust), and heavySound (deep boom, grinding scrape, stone rattle). Bobby's "Move please" clip (assets/voice/heavy-shove.mp3, VO kind "heave", gain 0.5) plays as he heaves. A falling piece's sound waits for the hit. Bot reply waits HEAVY_HIT + 650 ms.
- Normal shoves (one piece, or a row of only your own pieces) are unchanged.
- Stamp ?v=12230925.

## Raise the dead: green, Rise clip, sparkles, skull (Dec 23)
- The Mage's Raise effect is now green (was purple): glow, rune rings, light column, the Mage's dissolve and motes, the rising piece's tint, the raise button, the picker icons and the "Risen!" callout (CSS block "Raise the dead (Mage)" recoloured; filters hue-rotate(95deg)).
- Sound: Bobby's Rise clip (assets/voice/rise.mp3, 1.75 s, peaks at 0.3-0.6 s) through its own 3.2 s reverb (dry 0.55, wet 0.5, low-passed 6.5 kHz), started 0.75 s in so the peak lands as the piece breaks the ground. Replaces the darkRaise synth (function kept, unused).
- Added: 22 tiny white magic sparkles (.rdSpark) that twinkle and drift up around the rising piece (0.85-1.95 s), and a little glowing skull (.rdSkull, on its own layer above the dissolving Mage) that rises off him and fades (0.25-1.75 s).
- Stamp ?v=12231115.

## Dec 23 — Renames + Fear Me (?v=12231335)
- Display names: Wraith → **The Neverbourne** (Bobby's spelling; card title shows "The Neverbourne", NAME map "Neverbourne"; plural also "the Neverbourne"), Brute → **Broth** (plural Broths), Archer → **Birdsong** (plural Birdsong). Internal type ids (wraith/brute/archer), CSS classes, notation letters and puzzle titles (e.g. "Brute Force", progress is keyed by title) unchanged.
- assets/voice/fear-me.mp3 (FearMe.wav, 3.6 s) plays right when the "Petrified" voice line ends (src.onended in voice(), VO kind "fear").

- Fear Me gain lowered 0.38 → 0.12 (~10 dB) after Bobby: "way too loud". (?v=12231340)
- Fear Me now starts 0.4 s before the Petrified line ends (setTimeout, slight overlap) instead of onended. (?v=12231345)
- Dec 23 (?v=12231405): Signature abilities + titles. Cards: role line now the title (Broth "The Last Dimlit", Birdsong "The Heartstring", Neverbourne "of the Eldspoke"; others keep roles). Special rows: Broth **Light Touch** (was Heavy shove), Birdsong **Perfect Pitch** (shot + knockback + pin in one row; second row now Step & shove), Neverbourne **Stilltongue** (passive). Weakness line hidden on cards (SHOW_WEAK = false; CARD_WEAK kept). Birdsong shots play assets/voice/birdsong.mp3 (Birdsong.wav, guitar pluck) instead of the synth bowstring (bowstring() kept, unused for shots). Petrify is fear: callout/stuck-note text reworded; fearFaces() pops a small terrified face (.fxFear, CSS) over each newly petrified piece.
- Fear face removed at Bobby's ask (fearFaces() call dropped; function and .fxFear CSS left unused). (?v=12231410)
- Dec 23 (?v=12231425): **Fat Foot** for Broth (Bobby's design; Toss was built, then dropped for this). Once per game per Broth (piece flag `stomped`), move kind "stomp", toR/toC = the hole, any of 8 neighbours, empty, inside, not 4,4. Holes live in a hidden 10th row: board[9] = [r*9+c, ...] (cloneBoard/undo/worker/JSON carry it). Engine global HOLES via useHoles(board), called at the top of baseMoves, applyMove(Raw), crumble, evaluate, simEmpressThreat, simFeatures, canWinNow and game.js render(); isCorner() returns true for holes, so steps/jumps/pushes/shots treat a hole as a drop. boardKey includes holes. UI: tap an empty square beside him → picker "Fat Foot"/"move"; callout "Fat Foot!"; quake + dust (fx.heavy) + tile cracks into 4 falling shards (holeFx) + heavySound + crashSound (rubble). Hole renders as a gone (black) square; .sq.gone.lastHot kept black. Card: Broth has 2 special rows (CARD_SPECIAL brute: 2): Light Touch (row-of-2 shove, unchanged) and Fat Foot (shows "Used" after). FAT_FOOT flag in engine. Checks: 21 puzzles unchanged; 30 bot games W14 B13 D3, 42 stomps.
- Dec 23 (?v=12231435): Fat Foot switched OFF (FAT_FOOT = false; card row and help text removed). Bobby: holes ruin the terrain; a temporary-wall version was built and rejected unshipped; Toss also tried. Hole/stomp code kept dormant. Broth = Light Touch (row-of-2 shove) only while his 2nd special is redesigned.

## Dec 24 (?v=12241240)
- **Spyre VFX** (ChatGPT's Notion handoff, approved by Bobby via a preview artifact): js/spyre-vfx.js (global SpyreVFX). Two canvases in #board: .vfxLow (z1: board darkening + purple bounce light clipped to standing squares, and the centre pit with swirling cloud + rare blinking eyes) and .vfxHigh (z6: beam, smoke, energy dots, sparks; fades toward the top). Driven from the existing pillarFollow rAF loop; pillarKick surge calls SpyreVFX.surge(). Replaces #pillar, #spyreLight and the #pyreFx volcano/embers (hidden via #board.vfxSpyre); spyreStrike lightning untouched (z7, on top). Reference space 700 = active 7x7 (b2..h8). Canvases counter-rotate on #board.flipped so the beam always rises up-screen. Perf: shadowBlur replaced by cached glow sprites, rows drawn 2 px at a time, canvas capped ~760 px across. SPYRE_VFX flag in game.js.
- **Pin pillar** (Perfect Pitch): pinBeam(sq,on) adds span.pinBeam (red pillar from the board top down to the piece, z5, screen blend, drops in at --pin-delay, flickers) + span.pinShadow on pinned squares; .piece.pinned floats (--lift -13%, registered) and jitters (pinStatic on the `translate` property; --dir flips for #board.flipped). Lasts while p.pinned.
- **Birdsong is she/her** (blind, mask; Bobby's sketch). Two texts fixed.
- **Gargoyle Sacrifice**: straight back only (enemy in front, drop directly behind). The Dec 20 "from any edge, any side" (gEdge) case removed; SACRIFICE flag. Bot threat term updated to match. 21 puzzles unchanged; 30 bot games W17 B11 D2, 11 sacrifices (was 30), 2 Empress kills (was 6).
- Raise callout now says "Rise!" (was "Risen!"). (?v=12241242)
- New Broth voice line for Light Touch (row-of-2 shove on an enemy): New_Recording_106 trimmed to 0.86-2.52 s, high-passed, 12 ms fade in / 160 ms fade out, peak -1 dB; replaces assets/voice/heavy-shove.mp3 (same VO key "heave"); heave gain 0.5 -> 0.8. (?v=12241420)
- Renamed the Broth line to assets/voice/broth-light-touch.mp3 so phones drop the cached old heavy-shove.mp3 (voice files carry no ?v). Rule: give a replaced audio file a NEW name. (?v=12241425)
