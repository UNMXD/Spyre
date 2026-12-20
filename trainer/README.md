# Spyre Trainer

Teaches Spyre's computer opponent on your own Mac or PC, offline. It plays thousands of games against itself, learns a better brain, tests it against the current one, and keeps it only if it wins. Each kept brain is written into the game (`js/engine.js`) and, with Auto-sync on, pushed to GitHub.

## One-time setup
1. Install **Node** (free): https://nodejs.org (the LTS button).
2. Install **Git** and sign in to GitHub. Easiest: **GitHub Desktop** (https://desktop.github.com), sign in, then *File > Clone repository > UNMXD/Spyre*.
3. On a Mac, the first time you double-click the launcher macOS may block it: right-click it, choose **Open**, then **Open** again.

## Run it
- **Mac:** double-click `trainer/Spyre Trainer.command`
- **Windows:** double-click `trainer/Spyre Trainer.bat`

A control page opens in your browser (http://localhost:4747). Press **Start training**. Leave it running (overnight is ideal). Close the terminal window to quit; it picks up where it left off next time.

## The page
- **Rounds:** each round = self-play games, learning, then a test match (new brain vs current). Kept only if the new brain wins at least 53% of decisive games.
- **Auto-sync:** when a brain is kept, it commits `js/engine.js`, `index.html` and `brains/trained/` and pushes to GitHub. **Sync now** pushes by hand.
- **Settings:** games per round, search depths, CPU cores (default: all but one), the keep threshold.

A round takes roughly 30-60 minutes on a recent laptop. The live Claude artifact doesn't change by itself: tell Claude "pull the new brain" and it'll update it.
