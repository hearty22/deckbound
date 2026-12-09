import type { CombatState, RunState } from '@hearty22/deckbound-engine'
import { useEffect } from 'react'

import type { CombatResult } from '../lib/types'
import { BattleStage } from './BattleStage'

interface CombatResolutionProps {
  run: RunState
  combat: CombatState
  result: CombatResult
  onDone: () => void
}

export function CombatResolution({ run, combat, result, onDone }: CombatResolutionProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 2300)
    return () => window.clearTimeout(timer)
  }, [onDone])

  const title = result.actComplete
    ? 'Acto completado'
    : result.kind === 'lost'
      ? 'Run terminada'
      : result.kind === 'retreated'
        ? 'Te retiraste'
        : 'Combate ganado'

  return (
    <div className="space-y-2">
      <BattleStage run={run} combat={combat} />
      <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-2">
        <p className="text-sm font-bold text-slate-200">{title}</p>
        <button
          type="button"
          onClick={onDone}
          className="rounded-full bg-amber-300 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-amber-200"
        >
          Continuar
        </button>
      </div>
    </div>
  )
}
