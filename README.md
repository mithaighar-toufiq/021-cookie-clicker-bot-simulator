# #021 Cookie Clicker Bot Simulator — Intermediate

A playable cookie-clicker game with a clearly labelled **SIMULATION** bot mode. The bot only clicks inside this page; it does not automate any real website, game, or account.

## Features
- Click the cookie to bake; floating +N feedback, per-click and per-second rates.
- 5 upgrades (Auto Cursor, Grandma, Brick Oven, Cookie Factory, Stronger Click) with 15% price growth per purchase.
- Bot simulation: adjustable 1–50 clicks/sec with validation, start/stop, bot-click stats and bot-vs-manual efficiency comparison.
- Stats (total baked, manual clicks, bot clicks, play time), achievements at 100 / 1,000 / 10,000 / 100,000 cookies.
- Pause/resume and full reset. Progress auto-saves to `localStorage` and reloads on open.
- Empty state for achievements; error messages for insufficient cookies, paused actions, and invalid bot speed.

## How to run
Open `index.html` in any browser (works from `file://`). No server, no internet, no build step.

## Tech
Three files (index.html, style.css, script.js): vanilla JavaScript, inline SVG cookie/logo, `localStorage` only. No CDN, external assets, APIs, or network calls.

## Honest limits
- This is a simulation for learning how clicker games and auto-clicker rates behave. It cannot and does not control anything outside this page.
- Bot clicks are applied as a rate (clicks/sec / 10 per 100 ms tick), not as real mouse events.
- Save data lives only in this browser's `localStorage`; clearing site data erases progress.

Built by MITHAIGHAR TOUFIQ
