<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=021%20COOKIE%20CLICKER%20BOT%20SIMULATOR%20%E2%80%94%20INTERMEDIATE&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Cookie-clicker%20game%20with%20simulation%20bot%20mode&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Click%20the%20cookie%20to%20bake%3B%20floating%20%2BN%20feedback%2C%20per-click%20an;5%20upgrades%20%28Auto%20Cursor%2C%20Grandma%2C%20Brick%20Oven%2C%20Cookie%20Factory;Bot%20simulation%3A%20adjustable%201%E2%80%9350%20clicks%2Fsec%20with%20validation%2C%20)](https://github.com/mithaighar-toufiq/021-cookie-clicker-bot-simulator)

![Language](https://img.shields.io/badge/Web-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/021-cookie-clicker-bot-simulator?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

Cookie-clicker game with simulation bot mode

## Features

| Feature | Details |
|---|---|
| **Feature** | Click the cookie to bake; floating +N feedback, per-click and per-second rates. |
| **Feature** | 5 upgrades (Auto Cursor, Grandma, Brick Oven, Cookie Factory, Stronger Click) with 15% price growth per purchase. |
| **Bot simulation** | Bot simulation: adjustable 1–50 clicks/sec with validation, start/stop, bot-click stats and bot-vs-manual efficiency comparison. |
| **Feature** | Stats (total baked, manual clicks, bot clicks, play time), achievements at 100 / 1,000 / 10,000 / 100,000 cookies. |
| **Feature** | Pause/resume and full reset. Progress auto-saves to localStorage and reloads on open. |
| **Feature** | Empty state for achievements; error messages for insufficient cookies, paused actions, and invalid bot speed. |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[021 Cookie Clicker Bot Simulator — Intermediate]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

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

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
