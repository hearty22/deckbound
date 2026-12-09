# Deckbound

[![CI](https://github.com/hearty22/deckbound/actions/workflows/ci.yml/badge.svg)](https://github.com/hearty22/deckbound/actions/workflows/ci.yml)

Cliente web de **Deckbound**, un roguelite de blackjack donde el mazo es tu vida y tu shoe.

**Demo:** [deckbound-game.vercel.app](https://deckbound-game.vercel.app)

Este repo consume el motor compartido desde GitHub:

```json
"@hearty22/deckbound-engine": "github:hearty22/deckbound-engine#v0.7.0"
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

Vercel usa `pnpm build` y publica `dist`.

## Deploy

Producción: [deckbound-game.vercel.app](https://deckbound-game.vercel.app)

```bash
vercel --prod
```

## Estado

La run es infinita: mapa ramificado de 9 pisos por acto, jefes procedurales de 3 fases, mazo inicial de 24 cartas, armadura, escena 3D de jugador y jefe, recompensas, tienda, descanso y eventos. El balance está en una primera pasada.

Al terminar, podés guardar el puntaje en el [leaderboard en vivo](https://deckbound-game.vercel.app). La API reproduce la run con el mismo motor antes de aceptarla.

<p align="center">
  <img src="./docs/combat.png" alt="Pantalla de combate de Deckbound" width="360" />
  <img src="./docs/shop.png" alt="Tienda de Deckbound" width="360" />
</p>

### Cómo se juega

1. Elegí una sala en el plano del acto.
2. Entrá a la sala.
3. Elegí hasta cinco cartas de la mano.
4. Jugá la mano para dañar al enemigo. La armadura enemiga absorbe daño primero.
5. Si el enemigo sobrevive, ataca: tu armadura absorbe descartes antes que el mazo.
6. Si el mazo se vacía, perdés.
7. Elegí una recompensa después de ganar.
8. Gastá fichas en la tienda, curate en el descanso o resolvé un evento.
9. Al ganar el jefe, subí de acto y seguí la run.

## Leaderboard

La web envía `{ log, score }` a `POST /api/runs`. La API valida la versión del motor, reproduce la run y rechaza cualquier puntaje que no coincida.

Variables:

```bash
VITE_API_URL=http://localhost:3001
```

En producción, Vercel inyecta `VITE_API_URL=https://deckbound-api.vercel.app` desde las variables del proyecto.

## Documentación

- [Deckbound docs](https://github.com/hearty22/deckbound-docs)
- [Motor](https://github.com/hearty22/deckbound-engine)
- [API](https://github.com/hearty22/deckbound-api)

## Licencia

MIT.
