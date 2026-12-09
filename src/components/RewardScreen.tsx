import type { Reward } from '@hearty22/deckbound-engine'

import { SUIT_NAMES } from '../lib/labels'
import { CardFace } from './CardFace'

interface RewardScreenProps {
  rewards: readonly Reward[]
  onClaim: (rewardId: string) => void
  onSkip: () => void
}

export function RewardScreen({ rewards, onClaim, onSkip }: RewardScreenProps) {
  return (
    <section className="rounded-xl border border-white/10 bg-black/30 p-4 text-center">
      <p className="font-pixel text-[10px] tracking-[0.2em] text-amber-200/70">RECOMPENSA</p>
      <h2 className="mt-1 text-3xl font-black">Elegí una carta</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
        La carta se agrega a tu mazo. Podés saltarla si no te sirve.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {rewards.map((reward) => (
          <button
            key={reward.id}
            type="button"
            onClick={() => onClaim(reward.id)}
            className="group flex flex-col items-center gap-2 transition hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <CardFace card={reward.card} />
            <span className="font-pixel text-[9px] tracking-[0.2em] text-amber-200/80">
              {reward.card.rank} DE {SUIT_NAMES[reward.card.suit].toUpperCase()}
            </span>
            <span className="rounded-full border border-amber-200/30 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200 group-hover:bg-amber-200 group-hover:text-black">
              Elegir
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onSkip}
        className="mt-5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-200 transition hover:border-white/35 hover:bg-white/5"
      >
        Saltar recompensa
      </button>
    </section>
  )
}
