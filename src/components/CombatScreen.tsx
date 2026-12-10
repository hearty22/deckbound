import {
  handValue,
  scoreBlackjackHand,
  type CombatState,
  type RunState,
} from '@hearty22/deckbound-engine'
import { lazy, Suspense } from 'react'

import { SUIT_NAMES } from '../lib/labels'
import { CardBack, CardFace } from './CardFace'
import { Stat } from './Stat'

const BattleStage = lazy(() =>
  import('./BattleStage').then((module) => ({ default: module.BattleStage })),
)

interface CombatScreenProps {
  run: RunState
  combat: CombatState
  onHit: () => void
  onStand: () => void
  onDouble: () => void
  onMulligan: () => void
  onDeal: () => void
  onRetreat: () => void
  error: string | null
  locked?: boolean
  resolving?: boolean
}

const OUTCOME_LABELS = {
  won: { text: 'Ganaste la ronda', tone: 'text-emerald-300' },
  pushed: { text: 'Empate', tone: 'text-slate-300' },
  lost: { text: 'Perdiste la ronda', tone: 'text-rose-300' },
} as const

export function CombatScreen({
  run,
  combat,
  onHit,
  onStand,
  onDouble,
  onMulligan,
  onDeal,
  onRetreat,
  error,
  locked = false,
  resolving = false,
}: CombatScreenProps) {
  const player = handValue(combat.hand)
  const dealer = handValue(combat.dealerHand)
  const holeHidden = combat.dealerHole !== null
  const busted = player.total > 21
  const natural = combat.hand.length === 2 && player.total === 21
  const canAct = combat.status === 'active' && combat.roundPhase === 'player' && !locked
  const canDouble = canAct && combat.hand.length === 2
  const canMulligan = canAct && combat.hand.length === 2 && combat.mulligansLeft > 0
  const roundResolved = combat.roundPhase === 'resolved' && combat.status === 'active'

  const preview = scoreBlackjackHand(combat.hand, {
    weakSuit: combat.enemy.weakSuit,
    relics: combat.relics,
    bet: combat.bet,
    stake: combat.stake,
  })
  const lastRound = combat.lastRound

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
        <Stat label="Rondas" value={combat.roundsLeft} tone="gold" />
        <Stat label="Cambios" value={combat.mulligansLeft} tone="gold" />
        <Stat label="Apuesta" value={`x${combat.bet}`} />
        <Stat label="Mazo" value={combat.deck.length} />
      </div>

      <section className="rounded-2xl border border-white/10 bg-black/25 p-3 sm:p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-pixel text-[10px] tracking-[0.2em] text-amber-200/70">LA MESA</p>
            <p className="mt-1 text-sm text-slate-400">
              Tu mazo es tu vida y tu shoe. Si se vacía, perdés la run.
            </p>
          </div>
          <div className="text-right text-[11px] text-slate-400">
            <p>
              Mesa x{combat.stake} · Apuesta x{combat.bet}
            </p>
            <p className="text-amber-200/70">Debilidad: {SUIT_NAMES[combat.enemy.weakSuit]}</p>
          </div>
        </div>

        <div className="mt-3 space-y-2 rounded-xl border border-white/10 bg-black/30 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-pixel text-[9px] tracking-[0.2em] text-slate-500">DEALER</p>
            <p className="text-sm text-slate-300">
              {holeHidden ? `${dealer.total} + ?` : dealer.total}
              {!holeHidden && dealer.total > 21 && (
                <span className="ml-2 text-xs font-bold text-emerald-300">se pasó</span>
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {combat.dealerHand.map((card) => (
              <CardFace key={card.id} card={card} compact />
            ))}
            {holeHidden && <CardBack compact />}
            {combat.dealerHand.length === 0 && !holeHidden && (
              <p className="text-xs text-slate-500">Sin cartas.</p>
            )}
          </div>
        </div>

        <div className="mt-2 space-y-2 rounded-xl border border-amber-200/15 bg-amber-200/5 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-pixel text-[9px] tracking-[0.2em] text-amber-200/70">TU MANO</p>
            <p className="text-sm font-bold text-slate-100">
              {player.total}
              {player.soft && <span className="ml-1 text-[10px] text-amber-200">blanda</span>}
              {busted && <span className="ml-2 text-xs font-bold text-rose-300">te pasaste</span>}
              {natural && (
                <span className="ml-2 text-xs font-bold text-amber-200">¡blackjack!</span>
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {combat.hand.map((card) => (
              <CardFace key={card.id} card={card} />
            ))}
            {combat.hand.length === 0 && <p className="text-xs text-slate-500">Sin cartas.</p>}
          </div>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="rounded-xl border border-white/10 bg-black/30 p-3">
            <p className="font-pixel text-[9px] tracking-[0.2em] text-slate-500">
              {roundResolved ? 'RONDA CERRADA' : 'PROYECCIÓN'}
            </p>
            {roundResolved ? (
              <p className="mt-1 text-sm text-slate-400">
                Repartí la siguiente mano o retirate de la mesa.
              </p>
            ) : (
              <>
                <p className="mt-1 text-sm text-slate-400">
                  <span className="text-lg font-black text-slate-100">{preview.chips}</span> chips x{' '}
                  <span className="text-lg font-black text-slate-100">{preview.mult}</span> mult
                  {preview.weakCards > 0 && (
                    <span className="ml-1 text-amber-200">
                      (+{preview.weakCards * 2} por debilidad)
                    </span>
                  )}
                </p>
                <p className="text-xs text-slate-500">
                  Daño si ganás la ronda:{' '}
                  <span className="font-bold text-rose-300">{preview.damage}</span>
                </p>
              </>
            )}
          </div>

          {lastRound ? (
            <div className="rounded-xl border border-white/10 bg-black/30 p-3 text-right">
              <p className="font-pixel text-[9px] tracking-[0.2em] text-slate-500">ÚLTIMA RONDA</p>
              <p className={`text-sm font-bold ${OUTCOME_LABELS[lastRound.outcome].tone}`}>
                {OUTCOME_LABELS[lastRound.outcome].text}
              </p>
              <p className="text-xs text-slate-400">
                {lastRound.playerTotal} vs {lastRound.dealerTotal}
                {lastRound.score ? ` · ${lastRound.score.damage} daño` : ''}
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-white/10 bg-black/30 p-3 text-right text-xs text-slate-500">
              Pedí, plantate o doblá.
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {resolving ? (
            <div className="flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-200/10 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-amber-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-300" />
              Resolviendo ronda…
            </div>
          ) : roundResolved ? (
            <button
              type="button"
              onClick={onDeal}
              disabled={locked}
              className="rounded-full bg-amber-300 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente ronda
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onHit}
                disabled={!canAct || busted}
                className="rounded-full bg-amber-300 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Pedir
              </button>
              <button
                type="button"
                onClick={onStand}
                disabled={!canAct}
                className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-200 transition hover:border-white/35 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Plantarse
              </button>
              <button
                type="button"
                onClick={onDouble}
                disabled={!canDouble}
                className="rounded-full border border-emerald-300/30 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-emerald-200 transition hover:border-emerald-300/60 hover:bg-emerald-400/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Doblar
              </button>
              <button
                type="button"
                onClick={onMulligan}
                disabled={!canMulligan}
                className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-200 transition hover:border-white/35 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Cambiar mano
              </button>
            </>
          )}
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
