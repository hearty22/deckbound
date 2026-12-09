import { useEffect, useRef, useState } from 'react'
import {
  cardValue,
  rankValue,
  scoreRun,
  SUIT_SYMBOLS,
  type Card,
  type RunState,
} from '@hearty22/deckbound-engine'

import { describeEvent, describeRunEvent, SUIT_COLORS } from '../lib/labels'

type Tab = 'log' | 'deck' | 'run'

const TONE_CLASSES = {
  good: 'text-emerald-300',
  bad: 'text-rose-300',
  neutral: 'text-slate-400',
} as const

const SUIT_ORDER = { hearts: 0, diamonds: 1, clubs: 2, spades: 3 } as const

function sortCards(cards: readonly Card[]): Card[] {
  return [...cards].sort((a, b) => {
    if (a.suit !== b.suit) {
      return SUIT_ORDER[a.suit] - SUIT_ORDER[b.suit]
    }
    return rankValue(a.rank) - rankValue(b.rank)
  })
}

function LogPanel({ run }: { run: RunState }) {
  const ref = useRef<HTMLDivElement>(null)
  const combatEvents = run.currentCombat?.events ?? []

  useEffect(() => {
    const element = ref.current
    if (element) {
      element.scrollTop = element.scrollHeight
    }
  }, [run.events.length, combatEvents.length])

  return (
    <div ref={ref} className="min-h-0 flex-1 overflow-y-auto p-3">
      <p className="font-pixel text-[8px] uppercase tracking-[0.2em] text-slate-500">Run</p>
      <ul className="mt-2 space-y-1.5 text-[11px] leading-snug">
        {run.events.slice(-24).map((event, index) => {
          const { text, tone } = describeRunEvent(event)
          return (
            <li key={`run-${index}`} className={TONE_CLASSES[tone]}>
              {text}
            </li>
          )
        })}
      </ul>

      <p className="mt-4 font-pixel text-[8px] uppercase tracking-[0.2em] text-slate-500">
        Combate
      </p>
      {combatEvents.length === 0 ? (
        <p className="mt-2 text-[11px] text-slate-500">Sin combate activo.</p>
      ) : (
        <ul className="mt-2 space-y-1.5 text-[11px] leading-snug">
          {combatEvents.slice(-16).map((event, index) => {
            const { text, tone } = describeEvent(event)
            return (
              <li key={`combat-${index}`} className={TONE_CLASSES[tone]}>
                {text}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function DeckPanel({ run }: { run: RunState }) {
  const cards = sortCards(run.deck)

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-3">
      <div className="flex items-center justify-between">
        <p className="font-pixel text-[8px] uppercase tracking-[0.2em] text-slate-500">Mazo</p>
        <span className="text-[10px] text-slate-500">{cards.length} cartas</span>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex h-11 flex-col items-center justify-center rounded-md border border-white/10 bg-black/30"
            title={`${card.rank} de ${card.suit} · ${cardValue(card)} puntos`}
          >
            <span className={`text-xs font-black leading-none ${SUIT_COLORS[card.suit]}`}>
              {card.rank}
              {SUIT_SYMBOLS[card.suit]}
            </span>
            <span className="mt-0.5 text-[8px] leading-none text-slate-500">{cardValue(card)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RunPanel({ run }: { run: RunState }) {
  const room = run.rooms[run.roomIndex]
  const score = scoreRun(run)

  const rows = [
    ['Acto', String(run.act)],
    ['Piso', room?.row !== undefined ? `${room.row + 1} / 9` : '—'],
    ['Sala', room?.name ?? '—'],
    ['Fichas', String(run.chips)],
    ['Cartas', String(run.deck.length)],
    ['Armadura', String(run.armor)],
    ['Reliquias', String(run.relics.length)],
    ['Puntaje', String(score.score)],
  ]

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-3">
      <p className="font-pixel text-[8px] uppercase tracking-[0.2em] text-slate-500">Run</p>
      <dl className="mt-2 space-y-1.5 text-[11px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-3">
            <dt className="text-slate-500">{label}</dt>
            <dd className="text-right font-bold text-slate-200">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 font-pixel text-[8px] uppercase tracking-[0.2em] text-slate-500">
        Reliquias
      </p>
      {run.relics.length === 0 ? (
        <p className="mt-2 text-[11px] text-slate-500">Todavía no tenés reliquias.</p>
      ) : (
        <ul className="mt-2 space-y-1 text-[11px] text-amber-200/80">
          {run.relics.map((relic) => (
            <li key={relic.id}>◆ {relic.name}</li>
          ))}
        </ul>
      )}

      <p className="mt-4 truncate font-mono text-[9px] text-slate-600" title={run.seed}>
        seed: {run.seed}
      </p>
    </div>
  )
}

export function RunSidebar({ run }: { run: RunState }) {
  const [tab, setTab] = useState<Tab>('log')

  const tabs: { id: Tab; label: string }[] = [
    { id: 'log', label: 'REGISTRO' },
    { id: 'deck', label: 'MAZO' },
    { id: 'run', label: 'RUN' },
  ]

  return (
    <section className="flex max-h-[calc(100vh-6.5rem)] flex-col overflow-hidden rounded-xl border border-white/10 bg-black/25">
      <div
        role="tablist"
        aria-label="Panel de la run"
        className="flex shrink-0 border-b border-white/10"
      >
        {tabs.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={tab === entry.id}
            onClick={() => setTab(entry.id)}
            className={`flex-1 px-1 py-2 font-pixel text-[8px] tracking-[0.15em] transition ${
              tab === entry.id
                ? 'bg-amber-300/10 text-amber-200'
                : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="flex min-h-0 flex-1 flex-col">
        {tab === 'log' && <LogPanel run={run} />}
        {tab === 'deck' && <DeckPanel run={run} />}
        {tab === 'run' && <RunPanel run={run} />}
      </div>
    </section>
  )
}
