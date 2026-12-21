# Spyre: ideas not built yet

Design notes Bobby wants kept for later. Nothing here is in the game. Ask Bobby before building any of it.

## Chaos mode and champion select (Dec 21)

- Two modes: **Normal** (the fixed core army, unchanged, for competitive play) and **Chaos**.
- In Chaos, each side picks its loadout before the game. The computer (or the other player) does the same.
- Long-term: a new free champion every few months, League of Legends style. Players choose their loadouts.
- Bobby's direction on structure: champions replace a slot. "The cannon would replace the Mage, so it's only one piece."
- Working assumption (Bobby didn't answer these yet):
  - Choices go slot by slot. Mage slot: Mage or Hellfire cannon. Each Gargoyle slot: Gargoyle or Grappling goblin. Other slots fixed for now; future champions add options to slots.
  - Empress and both Templars always fixed (Recall ties them to her).
- Open questions: fixed slots vs a point budget; whether both loadouts are shown before the game or there's a draft/ban step; whether champions are free on release or unlocked by playing.

### Champion: Hellfire cannon (takes the Mage's slot)
- Ranged piece that throws hellfire / wildfire. The target burns for a whole turn. Think of it like a pin.
- Bobby: it can shoot at angles (straight or diagonal).
- Bobby floated a cannon version: can't move on his own and must be moved by your pieces. Undecided.
- Ideas to make it different from the Archer (not decided):
  - lobs over pieces, up to about 3 squares, instead of needing a clear line;
  - the square itself burns for a turn: a piece on it can't act, and nobody can step into it (space control);
  - softer cannon: steps 1 or fires, but can't fire two turns in a row.
- Question Bobby asked: is it too strong? Straight-only would be weaker than the Archer; with angles it needs a downside (no knockback, limited range, or the cannon movement rule).

### Champion: Grappling goblin (likely a Gargoyle-slot option)
- Has a grappling hook: pulls himself to other pieces, landing on the square next to them.
- He can only shove (no pulling other pieces).
- Can't hook toward a Templar. Can't hook through the Spyre.
- Open: hooks friend or enemy? Straight only or diagonal too? Max range?
- Bobby's message cut off here ("for t...") and he sent a sketch of the goblin's landing squares; ask what the rest was.

### Notes for whoever builds it
- Big build: two new pieces (rules, pixel portrait, board icon, card with special + weakness, sounds, effects, How to play, puzzles), a loadout screen, teaching the bot the new pieces (trainer rounds), and syncing loadouts in online games.
- Suggested first step: restructure each piece into a self-contained definition (moves, card, art, sounds, bot features) so a champion is one new file. Then a loadout screen with today's pieces. Then one champion at a time.
