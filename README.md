# Deckbound

[![CI](https://github.com/hearty22/deckbound/actions/workflows/ci.yml/badge.svg)](https://github.com/hearty22/deckbound/actions/workflows/ci.yml)

Cliente web de **Deckbound**, un roguelite de póker donde el mazo es tu vida.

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
pnpm lint
pnpm build
```

Netlify usa `pnpm build` y publica `dist`.

## Estado

La primera pantalla muestra una mano de prueba generada por el motor: cartas, mano detectada, chips, multiplicador y daño. La UI de combate, el mapa y la tienda vienen en las próximas fases.

## Documentación

- [Deckbound docs](https://github.com/hearty22/deckbound-docs)
- [Motor](https://github.com/hearty22/deckbound-engine)
- [API](https://github.com/hearty22/deckbound-api)

## Licencia

MIT.
