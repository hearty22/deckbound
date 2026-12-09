import type { Card } from '@hearty22/deckbound-engine'

import { SUIT_NAMES } from '../lib/labels'
import { CardFace } from './CardFace'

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
        'group shrink-0 text-left transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300',
        selected ? '-translate-y-3' : 'hover:-translate-y-1',
      ].join(' ')}
    >
      <CardFace card={card} selected={selected} />
    </button>
  )
}
