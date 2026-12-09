import {
  evaluateHand,
  scoreHand,
  type CombatState,
  type HandResult,
  type RunState,
  type ScoreResult,
} from '@hearty22/deckbound-engine'

import { HAND_LABELS } from '../lib/labels'
import { CardView } from './CardView'
import { lazy, Suspense } from 'react'

const BattleStage = lazy(() =>
  import('./BattleStage').then((module) => ({ default: module.BattleStage })),
)
import { Stat } from './Stat'

interface CombatScreenProps {
  run: RunState
  combat: CombatState
  selectedIds: readonly string[]
  onToggleCard: (id: string) => void
  onPlay: () => void
  onDiscard: () => void
  onRetreat: () => void
  error: string | null
  locked?: boolean
}

export function CombatScreen({
  run,
  combat,
  selectedIds,
  onToggleCard,
  onPlay,
  onDiscard,
  onRetreat,
  error,
  locked = false,
}: CombatScreenProps) {
  const selectedCards = combat.hand.filter((card) => selectedIds.includes(card.id))
  let preview: { hand: HandResult; score: ScoreResult } | null = null

  if (selectedCards.length > 0) {
    try {
      const hand = evaluateHand(selectedCards)
      preview = {
        hand,
        score: scoreHand(hand, {
          weakSuit: combat.enemy.weakSuit,
          relics: combat.relics,
        }),
      }
    } catch {
      preview = null
    }
  }

  return (
    <div className="space-y-3">
      <Suspense
        fallback={
          <div className="flex h-[190px] items-center justify-center rounded-xl border border-white/10 bg-black/30 text-xs text-slate-500 sm:h-[240px]">
            Cargando mesa…
          </div>
        }
      >
        <BattleStage run={run} combat={combat} />
      </Suspense>

      <div className="grid grid-cols-4 gap-2">
        <Stat label="Manos" value={combat.handsLeft} tone="gold" />
        <Stat label="Descartes" value={combat.discardsLeft} tone="gold" />
        <Stat label="Mazo" value={combat.deck.length} />
        <Stat label="Fichas" value={run.chips} tone="gold" />
      </div>

      <section className="rounded-2xl border border-white/10 bg-black/25 p-3 sm:p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-pixel text-[10px] tracking-[0.2em] text-amber-200/70">TU MANO</p>
            <p className="mt-1 text-sm text-slate-400">
              Elegí hasta cinco cartas. El mazo es tu vida: si se vacía, perdés.
            </p>
          </div>
          <p className="font-pixel text-[9px] tracking-[0.2em] text-slate-500">
            {selectedCards.length} / 5
          </p>
        </div>

        {combat.hand.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            No te quedan cartas en la mano.
          </p>
        ) : (
          <div className="mt-4 flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {combat.hand.map((card) => (
              <CardView
                key={card.id}
                card={card}
                selected={selectedIds.includes(card.id)}
                onToggle={onToggleCard}
              />
            ))}
          </div>
        )}

        <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-3">
          {preview ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-pixel text-[9px] tracking-[0.2em] text-slate-500">PROYECCIÓN</p>
                <p className="mt-1 text-xl font-black">{HAND_LABELS[preview.hand.rank]}</p>
                <p className="text-sm text-slate-400">
                  {preview.score.chips} chips x {preview.score.mult} mult
                </p>
              </div>
              <div className="text-right">
                <p className="font-pixel text-[9px] tracking-[0.2em] text-slate-500">DAÑO</p>
                <p className="text-3xl font-black text-rose-300">{preview.score.damage}</p>
                {preview.score.weakCards > 0 && (
                  <p className="text-xs text-amber-200">
                    +{preview.score.weakCards} mult por debilidad
                  </p>
                )}
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Elegí cartas para ver la mano y el daño antes de jugar.
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={onPlay}
            disabled={locked || selectedCards.length === 0 || combat.handsLeft === 0}
            className="rounded-full bg-amber-300 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Jugar mano
          </button>
          <button
            type="button"
            onClick={onDiscard}
            disabled={locked || selectedCards.length === 0 || combat.discardsLeft === 0}
            className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-200 transition hover:border-white/35 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Descartar
          </button>
          <button
            type="button"
            onClick={onRetreat}
            disabled={locked}
            className="rounded-full border border-rose-400/30 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-rose-200 transition hover:border-rose-300/60 hover:bg-rose-400/10"
          >
            Retirarse
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-center text-sm text-rose-300">
            {error}
          </p>
        )}
      </section>
    </div>
  )
}
