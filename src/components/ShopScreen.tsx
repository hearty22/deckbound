import { SUIT_SYMBOLS, getCurrentRoom, type RunState } from '@hearty22/deckbound-engine'

import { SUIT_COLORS } from '../lib/labels'
import { CardFace } from './CardFace'

interface ShopScreenProps {
  run: RunState
  onBuy: (itemId: string) => void
  onContinue: () => void
}

export function ShopScreen({ run, onBuy, onContinue }: ShopScreenProps) {
  const room = getCurrentRoom(run)
  const items = run.shop ?? []

  return (
    <section className="rounded-2xl border border-white/10 bg-black/30 p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-pixel text-[10px] tracking-[0.2em] text-amber-200/70">TIENDA</p>
          <h2 className="mt-1 text-4xl font-black">{room.name}</h2>
          <p className="mt-2 text-sm text-slate-400">
            Comprá cartas, reliquias o un vendaje. El inventario es fijo para esta sala.
          </p>
        </div>
        <p className="rounded-full border border-amber-200/20 bg-amber-200/5 px-4 py-2 font-bold text-amber-200">
          {run.chips} fichas
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const affordable = run.chips >= item.price
          return (
            <article
              key={item.id}
              className={`flex gap-4 rounded-2xl border p-4 ${
                item.sold ? 'border-white/5 bg-black/20 opacity-50' : 'border-white/10 bg-black/25'
              }`}
            >
              <div className="flex h-24 w-16 shrink-0 items-center justify-center">
                {item.kind === 'card' && item.card ? (
                  <CardFace card={item.card} compact />
                ) : (
                  <span
                    className={`text-3xl ${
                      item.kind === 'relic' ? 'text-amber-300' : 'text-emerald-300'
                    }`}
                  >
                    {item.kind === 'relic' ? '◆' : '✚'}
                  </span>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold">{item.name}</h3>
                  {item.kind === 'card' && item.card && (
                    <span className={`text-lg ${SUIT_COLORS[item.card.suit]}`}>
                      {SUIT_SYMBOLS[item.card.suit]}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <span className="font-pixel whitespace-nowrap text-[10px] tracking-widest text-amber-200/80">
                    {item.price} FICHAS
                  </span>
                  <button
                    type="button"
                    onClick={() => onBuy(item.id)}
                    disabled={item.sold || !affordable}
                    className="rounded-full bg-amber-300 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {item.sold ? 'Vendido' : 'Comprar'}
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-7 rounded-full border border-white/15 px-8 py-3 text-sm font-bold uppercase tracking-widest text-slate-200 transition hover:border-white/35 hover:bg-white/5"
      >
        Continuar
      </button>
    </section>
  )
}
