import type { CombatResult } from '../lib/types'

const TITLES: Record<CombatResult['kind'], string> = {
  won: 'Combate ganado',
  retreated: 'Te retiraste',
  lost: 'Run terminada',
}

const SUBTITLES: Record<CombatResult['kind'], string> = {
  won: 'La mesa queda limpia.',
  retreated: 'Avanzás sin recompensa, pero con vida.',
  lost: 'La run termina acá.',
}

interface ResultOverlayProps {
  result: CombatResult
  onContinue: () => void
}

export function ResultOverlay({ result, onContinue }: ResultOverlayProps) {
  const title = result.actComplete ? 'Acto completado' : TITLES[result.kind]
  const subtitle = result.actComplete ? 'La casa queda en pie. Por ahora.' : SUBTITLES[result.kind]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="combat-result-title"
    >
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0f141a] p-5 text-center shadow-2xl">
        <p className="font-pixel text-xs tracking-[0.2em] text-amber-200/70">RESULTADO</p>
        <h2 id="combat-result-title" className="mt-1 text-3xl font-black">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-300">{subtitle}</p>

        <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-3">
          <p className="text-sm text-slate-400">{result.enemyName}</p>
          {result.kind === 'won' ? (
            <p className="mt-0.5 text-2xl font-black text-amber-300">+{result.reward} fichas</p>
          ) : (
            <p className="mt-1 text-lg font-bold text-slate-300">Sin recompensa</p>
          )}
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="mt-4 w-full rounded-full bg-amber-300 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-amber-200"
        >
          Continuar
        </button>
      </div>
    </div>
  )
}
