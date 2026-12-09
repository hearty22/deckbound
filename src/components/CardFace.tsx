import { SUIT_SYMBOLS, cardChips, type Card } from '@hearty22/deckbound-engine'

import { SUIT_COLORS } from '../lib/labels'

interface CardFaceProps {
  card: Card
  selected?: boolean
  compact?: boolean
}

export function CardFace({ card, selected = false, compact = false }: CardFaceProps) {
  return (
    <div
      className={[
        'relative flex flex-col justify-between rounded-lg border-2 text-left',
        compact ? 'h-20 w-14 p-1.5' : 'h-20 w-14 p-1.5 sm:h-28 sm:w-20 sm:p-2',
        selected
          ? 'border-amber-300 bg-[#20252c] shadow-[0_0_18px_rgba(251,191,36,0.22)]'
          : 'border-white/10 bg-[#141a21]',
      ].join(' ')}
    >
      <div className="flex w-full items-start justify-between">
        <span
          className={`font-black leading-none ${compact ? 'text-lg' : 'text-lg sm:text-2xl'} ${SUIT_COLORS[card.suit]}`}
        >
          {card.rank}
        </span>
        <span className="font-pixel text-[9px] text-slate-500">{cardChips(card)}</span>
      </div>
      <span
        className={`self-end leading-none ${compact ? 'text-xl' : 'text-xl sm:text-3xl'} ${SUIT_COLORS[card.suit]}`}
      >
        {SUIT_SYMBOLS[card.suit]}
      </span>
      {selected && <span className="absolute inset-x-3 bottom-1 h-1 rounded-full bg-amber-300" />}
    </div>
  )
}
