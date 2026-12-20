@echo off
rem Windows: double-click to start the Spyre Trainer.
cd /d "%~dp0.."
where node >nul 2>nul || (echo Node isnt installed. Get it free from https://nodejs.org, then double-click this again. & pause & exit /b)
git pull --rebase --autostash -q 2>nul
node trainer\spyre-trainer.js
pause
