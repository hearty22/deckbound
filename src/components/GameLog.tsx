import type { CombatEvent } from '@hearty22/deckbound-engine'

import { describeEvent } from '../lib/labels'

const TONE_CLASSES = {
  good: 'text-emerald-300',
  bad: 'text-rose-300',
  neutral: 'text-slate-400',
} as const

export function GameLog({ events }: { events: readonly CombatEvent[] }) {
  const recent = events.slice(-7)

  return (
    <section className="rounded-2xl border border-white/10 bg-black/25 p-4">
      <p className="font-pixel text-[10px] tracking-[0.2em] text-amber-200/70">REGISTRO</p>
      {recent.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Todavía no pasó nada.</p>
      ) : (
        <ul className="mt-3 space-y-2 text-sm">
          {recent.map((event, index) => {
            const { text, tone } = describeEvent(event)
            return (
              <li key={`${event.type}-${index}`} className={TONE_CLASSES[tone]}>
                {text}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
