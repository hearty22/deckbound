# Deckbound

[![CI](https://github.com/hearty22/deckbound/actions/workflows/ci.yml/badge.svg)](https://github.com/hearty22/deckbound/actions/workflows/ci.yml)

Cliente web de **Deckbound**, un roguelite de póker donde el mazo es tu vida.

**Demo:** [deckbound-game.netlify.app](https://deckbound-game.netlify.app)

Este repo consume el motor compartido desde GitHub:

```json
"@hearty22/deckbound-engine": "github:hearty22/deckbound-engine#v0.4.0"
```

## Stack

- Vite
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint + Prettier

## Desarrollo

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

La app corre en `http://localhost:5173`. Para el leaderboard local, levantá la API en `http://localhost:3001` y dejá `VITE_API_URL` apuntando ahí.

## Build

```bash
pnpm format:check
pnpm typecheck
pnpm lint
pnpm build
```

Netlify usa `pnpm build` y publica `dist`.

## Estado

La run completa ya es jugable: mapa de 8 salas, combate con mazo como vida, recompensas después de cada combate, tienda con cartas, reliquias y curación, descanso y jefe. El balance está en una primera pasada.

Al terminar, podés guardar el puntaje en el [leaderboard en vivo](https://deckbound-game.netlify.app). La API reproduce la run con el mismo motor antes de aceptarla.

<p align="center">
  <img src="./docs/combat.png" alt="Pantalla de combate de Deckbound" width="360" />
  <img src="./docs/shop.png" alt="Tienda de Deckbound" width="360" />
</p>

### Cómo se juega

1. Entrá a una sala.
2. Elegí hasta cinco cartas de la mano.
3. Jugá la mano para dañar al enemigo.
4. Si el enemigo sobrevive, ataca y descarta cartas de tu mazo.
5. Si el mazo se vacía, perdés.
6. Elegí una recompensa después de ganar.
7. Gastá fichas en la tienda o curate en el descanso.
8. Avanzá hasta el jefe del acto.

## Leaderboard

La web envía `{ log, score }` a `POST /api/runs`. La API valida la versión del motor, reproduce la run y rechaza cualquier puntaje que no coincida.

Variables:

```bash
VITE_API_URL=http://localhost:3001
```

En producción, `.env.production` apunta a `https://deckbound-api.vercel.app`. El workflow de deploy construye con ese valor.

## Documentación

- [Deckbound docs](https://github.com/hearty22/deckbound-docs)
- [Motor](https://github.com/hearty22/deckbound-engine)
- [API](https://github.com/hearty22/deckbound-api)

## Licencia

MIT.
