import { SUIT_SYMBOLS, type Enemy } from '@hearty22/deckbound-engine'

import { cardsLabel, SUIT_COLORS, SUIT_NAMES } from '../lib/labels'

interface EnemyPanelProps {
  enemy: Enemy
  hp: number
}

export function EnemyPanel({ enemy, hp }: EnemyPanelProps) {
  const percentage = Math.max(0, Math.min(100, (hp / enemy.maxHp) * 100))

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(190,18,60,0.18),transparent_60%)]" />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-4 border-rose-900/60 bg-[#120b0d] shadow-[0_0_40px_rgba(190,18,60,0.3)]">
          <span className={`text-6xl ${SUIT_COLORS[enemy.weakSuit]}`}>
            {SUIT_SYMBOLS[enemy.weakSuit]}
          </span>
        </div>
        <div className="flex-1">
          <p className="font-pixel text-xs tracking-widest text-amber-200/70">ENEMIGO</p>
          <h2 className="mt-1 text-3xl font-black">{enemy.name}</h2>
          <div
            className="mt-3 h-4 overflow-hidden rounded-full border border-white/10 bg-black/50"
            role="progressbar"
            aria-label={`Vida de ${enemy.name}`}
            aria-valuemin={0}
            aria-valuemax={enemy.maxHp}
            aria-valuenow={hp}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-700 to-rose-400 transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-300">
            <span>
              {hp} / {enemy.maxHp} HP
            </span>
            <span>
              Debilidad:{' '}
              <span className={SUIT_COLORS[enemy.weakSuit]}>
                {SUIT_NAMES[enemy.weakSuit]} {SUIT_SYMBOLS[enemy.weakSuit]}
              </span>
            </span>
            <span>Ataque: -{cardsLabel(enemy.attack)}</span>
            <span>Recompensa: {enemy.rewardChips} fichas</span>
          </div>
        </div>
      </div>
    </section>
  )
}
