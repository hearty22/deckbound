import { SUIT_SYMBOLS, cardChips, type Card } from '@hearty22/deckbound-engine'

import { SUIT_COLORS, SUIT_NAMES } from '../lib/labels'

interface CardViewProps {
  card: Card
  selected: boolean
  onToggle: (id: string) => void
}

export function CardView({ card, selected, onToggle }: CardViewProps) {
  return (
    <button
      type="button"
      aria-label={`Carta ${card.rank} de ${SUIT_NAMES[card.suit]}`}
      aria-pressed={selected}
      onClick={() => onToggle(card.id)}
      className={[
        'group relative flex h-36 w-24 shrink-0 flex-col justify-between rounded-xl border-2 p-3 text-left transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300',
        selected
          ? '-translate-y-3 border-amber-300 bg-[#20252c] shadow-[0_0_28px_rgba(251,191,36,0.28)]'
          : 'border-white/10 bg-[#141a21] hover:-translate-y-1 hover:border-white/30',
      ].join(' ')}
    >
      <div className="flex w-full items-start justify-between">
        <span className={`text-3xl font-black leading-none ${SUIT_COLORS[card.suit]}`}>
          {card.rank}
        </span>
        <span className="font-pixel text-[10px] text-slate-500">{cardChips(card)}</span>
      </div>
      <span className={`self-end text-4xl leading-none ${SUIT_COLORS[card.suit]}`}>
        {SUIT_SYMBOLS[card.suit]}
      </span>
      {selected && <span className="absolute inset-x-3 bottom-1 h-1 rounded-full bg-amber-300" />}
    </button>
  )
}
