#!/bin/bash
# Mac: double-click to start the Spyre Trainer.
cd "$(dirname "$0")/.."
if ! command -v node >/dev/null 2>&1; then
  echo "Node isn't installed. Get it (free) from https://nodejs.org, then double-click this again."
  read -n 1; exit 1
fi
git pull --rebase --autostash -q 2>/dev/null
node trainer/spyre-trainer.js
