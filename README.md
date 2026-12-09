# Deckbound

[![CI](https://github.com/hearty22/deckbound/actions/workflows/ci.yml/badge.svg)](https://github.com/hearty22/deckbound/actions/workflows/ci.yml)

Cliente web de **Deckbound**, un roguelite de póker donde el mazo es tu vida.

**Demo:** [deckbound-game.netlify.app](https://deckbound-game.netlify.app)

Este repo consume el motor compartido desde GitHub:

```json
"@hearty22/deckbound-engine": "github:hearty22/deckbound-engine#v0.2.0"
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
pnpm dev
```

La app corre en `http://localhost:5173`.

## Build

```bash
pnpm format:check
pnpm typecheck
pnpm lint
pnpm build
```

Netlify usa `pnpm build` y publica `dist`.

## Estado

La pantalla de combate ya es jugable: mapa de 8 salas, enemigo con HP y debilidad, mano de cartas, selección, proyección de daño, descartes, retirada y resultado. La tienda y el descanso son placeholders hasta la próxima fase.

<img src="./docs/combat.png" alt="Pantalla de combate de Deckbound" width="560" />

### Cómo se juega

1. Entrá a una sala.
2. Elegí hasta cinco cartas de la mano.
3. Jugá la mano para dañar al enemigo.
4. Si el enemigo sobrevive, ataca y descarta cartas de tu mazo.
5. Si el mazo se vacía, perdés.
6. Ganá fichas y avanzá hasta el jefe del acto.

## Documentación

- [Deckbound docs](https://github.com/hearty22/deckbound-docs)
- [Motor](https://github.com/hearty22/deckbound-engine)
- [API](https://github.com/hearty22/deckbound-api)

## Licencia

MIT.
