import { SUIT_SYMBOLS, cardValue, type Card } from '@hearty22/deckbound-engine'

import { SUIT_COLORS } from '../lib/labels'

interface CardFaceProps {
  card: Card
  compact?: boolean
  dimmed?: boolean
}

export function CardFace({ card, compact = false, dimmed = false }: CardFaceProps) {
  return (
    <div
      className={[
        'relative flex flex-col justify-between rounded-lg border-2 text-left',
        compact ? 'h-20 w-14 p-1.5' : 'h-20 w-14 p-1.5 sm:h-28 sm:w-20 sm:p-2',
        dimmed
          ? 'border-white/5 bg-[#10141a] opacity-60'
          : 'border-white/10 bg-[#141a21] shadow-[0_2px_10px_rgba(0,0,0,0.35)]',
      ].join(' ')}
    >
      <div className="flex w-full items-start justify-between">
        <span
          className={`font-black leading-none ${compact ? 'text-lg' : 'text-lg sm:text-2xl'} ${SUIT_COLORS[card.suit]}`}
        >
          {card.rank}
        </span>
        <span className="font-pixel text-[9px] text-slate-500">{cardValue(card)}</span>
      </div>
      <span
        className={`self-end leading-none ${compact ? 'text-xl' : 'text-xl sm:text-3xl'} ${SUIT_COLORS[card.suit]}`}
      >
        {SUIT_SYMBOLS[card.suit]}
      </span>
    </div>
  )
}

/** Face-down card used for the dealer hole card. */
export function CardBack({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-label="Carta oculta"
      className={[
        'relative flex items-center justify-center rounded-lg border-2 border-amber-200/25 bg-[#1b1410]',
        compact ? 'h-20 w-14' : 'h-20 w-14 sm:h-28 sm:w-20',
      ].join(' ')}
    >
      <span className="font-pixel text-lg text-amber-200/40 sm:text-2xl">?</span>
    </div>
  )
}
