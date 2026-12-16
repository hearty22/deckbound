<div align="center">

# Deckbound

**A blackjack roguelite where your deck is both your life and your shoe.**

[![CI](https://github.com/hearty22/deckbound/actions/workflows/ci.yml/badge.svg)](https://github.com/hearty22/deckbound/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Engine](https://img.shields.io/badge/engine-v0.8.0-1f4f46)](https://github.com/hearty22/deckbound-engine/releases)

[Play the demo](https://deckbound-game.vercel.app) · [Case study](https://escalantefacundo-portfolio.vercel.app/en/proyectos/deckbound) · [Documentation](https://github.com/hearty22/deckbound-docs)

<img src="docs/combat.png" alt="Deckbound combat: the player faces a procedural boss on a 3D stage while the deck doubles as health" width="820" />

</div>

## What is Deckbound?

Deckbound mixes **blackjack with a roguelite deckbuilder**. You hit, stand, double or mulligan against the dealer while your cards are also your health: every enemy attack discards cards from the same 24-card deck you draw from. If the deck runs out, the run is over.

- **Endless acts**: every act builds a random branching map of 7–10 layers with fog of war ahead of you.
- **Procedural bosses**: three phases, each with its own rules and a weak suit that pays extra chips when you exploit it.
- **Rooms that change the run**: shops, rewards, rest sites and 14 events with real trade-offs.
- **A living table**: armor cards, stakes, a 3D stage built with React Three Fiber and a live HUD.
- **A leaderboard that cannot be cheated**: the API replays every run with the exact engine version before accepting a score.

| Shop                   | Leaderboard                          |
| ---------------------- | ------------------------------------ |
| ![Shop](docs/shop.png) | ![Leaderboard](docs/leaderboard.png) |

## How it plays

1. Pick a room on the act map. One layer beyond the frontier is hidden by fog.
2. Choose up to five cards from your hand and play them to damage the enemy. Enemy armor absorbs damage first.
3. If the enemy survives, it attacks: your armor absorbs discarded cards before the deck does.
4. Clear the room and pick a reward, visit the shop, rest or solve an event.
5. Beat the three-phase boss to move to the next act. The run has no final floor.
6. When you finish (or fall), submit your run to the leaderboard.

## Architecture

Deckbound is split into four repositories that share one deterministic engine:

```mermaid
flowchart LR
  Web["deckbound<br/>React 19 · Vite · R3F"] -->|run log + score| API["deckbound-api<br/>Fastify · Drizzle"]
  Web -->|local rules| Engine["deckbound-engine<br/>pure TypeScript"]
  API -->|replayRun| Engine
  API --> DB[(Postgres / Neon)]
  Docs["deckbound-docs"] -.-> Web
  Docs -.-> API
  Docs -.-> Engine
```

The engine is pure TypeScript with no DOM, React or Node dependencies, so the browser and the server execute exactly the same rules. The web client pins a versioned engine, and the API replays the submitted log before trusting a score.

| Repository                                                         | What it does                                                                                           |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| [`deckbound`](https://github.com/hearty22/deckbound)               | Web client: Vite, React 19, Tailwind CSS 4, React Three Fiber. This repo.                              |
| [`deckbound-engine`](https://github.com/hearty22/deckbound-engine) | Deterministic rules and content: cards, blackjack, combat, run, map, bosses, events, replay. 98 tests. |
| [`deckbound-api`](https://github.com/hearty22/deckbound-api)       | Fastify + Postgres API: sessions, run validation, leaderboard. 11 tests.                               |
| [`deckbound-docs`](https://github.com/hearty22/deckbound-docs)     | Game design, architecture, roadmap and decision records.                                               |

## Stack

- **Web**: Vite, React 19, TypeScript, Tailwind CSS 4, React Three Fiber
- **Engine**: TypeScript, tsup, Vitest (imported as `@hearty22/deckbound-engine#v0.8.0`)
- **API**: Fastify 5, Drizzle ORM, Postgres/Neon, JWT
- **Deploy**: Vercel (web and API) + Neon, with CI on GitHub Actions

## Run locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The app runs at `http://localhost:5173`. For a local leaderboard, start [`deckbound-api`](https://github.com/hearty22/deckbound-api) at `http://localhost:3001` and point `VITE_API_URL` to it.

```bash
pnpm format:check
pnpm typecheck
pnpm lint
pnpm build
```

## Leaderboard

The client submits `{ log, score }` to `POST /api/runs`. The API checks the engine version, replays the run with the shared engine and rejects invalid logs, unfinished runs or mismatched scores. Production injects `VITE_API_URL=https://deckbound-api.vercel.app`.

## Documentation

- [Deckbound docs](https://github.com/hearty22/deckbound-docs)
- [Engine](https://github.com/hearty22/deckbound-engine)
- [API](https://github.com/hearty22/deckbound-api)

## License

MIT
