import type { CombatEvent, HandRank, RoomType, Suit } from '@hearty22/deckbound-engine'

export const HAND_LABELS: Record<HandRank, string> = {
  'high-card': 'Carta alta',
  pair: 'Par',
  'two-pair': 'Doble par',
  'three-of-a-kind': 'Trío',
  straight: 'Escalera',
  flush: 'Color',
  'full-house': 'Full',
  'four-of-a-kind': 'Póker',
  'straight-flush': 'Escalera de color',
}

export const SUIT_COLORS: Record<Suit, string> = {
  hearts: 'text-rose-300',
  diamonds: 'text-orange-300',
  clubs: 'text-emerald-300',
  spades: 'text-slate-200',
}

export const SUIT_NAMES: Record<Suit, string> = {
  hearts: 'corazones',
  diamonds: 'diamantes',
  clubs: 'tréboles',
  spades: 'picas',
}

export const ROOM_LABELS: Record<RoomType, string> = {
  combat: 'Combate',
  elite: 'Élite',
  shop: 'Tienda',
  rest: 'Descanso',
  event: 'Evento',
  boss: 'Jefe',
}

export const ROOM_ICONS: Record<RoomType, string> = {
  combat: '♠',
  elite: '♦',
  shop: '$',
  rest: '♥',
  event: '?',
  boss: '♛',
}

export function cardsLabel(count: number): string {
  return `${count} carta${count === 1 ? '' : 's'}`
}

export function describeEvent(event: CombatEvent): {
  text: string
  tone: 'good' | 'bad' | 'neutral'
} {
  switch (event.type) {
    case 'combat-started':
      return { text: 'La mesa está servida.', tone: 'neutral' }
    case 'hand-played':
      return {
        text: `Jugaste ${HAND_LABELS[event.handRank]} por ${event.score.damage} de daño.`,
        tone: 'good',
      }
    case 'enemy-attacked':
      return {
        text: `El enemigo atacó. Perdiste ${cardsLabel(event.cardsLost.length)}.`,
        tone: 'bad',
      }
    case 'cards-discarded':
      return {
        text: `Descartaste ${cardsLabel(event.cardIds.length)}.`,
        tone: 'neutral',
      }
    case 'combat-won':
      return { text: 'Combate ganado.', tone: 'good' }
    case 'combat-retreated':
      return { text: 'Te retiraste de la mesa.', tone: 'neutral' }
    case 'combat-lost':
      return { text: 'El mazo se vació.', tone: 'bad' }
  }
}
