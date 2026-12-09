import type { CombatEvent, HandRank, RoomType, RunEvent, Suit } from '@hearty22/deckbound-engine'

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
    case 'enemy-attacked': {
      const armor = event.armorLost ?? 0
      const cards = cardsLabel(event.cardsLost.length)
      return {
        text:
          armor > 0
            ? `El enemigo atacó. La armadura absorbió ${armor}. Perdiste ${cards}.`
            : `El enemigo atacó. Perdiste ${cards}.`,
        tone: 'bad',
      }
    }
    case 'boss-phase':
      return {
        text: `${event.name}: el jefe activa ${event.modifiers.join(', ') || 'una nueva fase'}.`,
        tone: 'bad',
      }
    case 'enemy-healed':
      return { text: `El jefe recuperó ${event.amount} HP.`, tone: 'bad' }
    case 'deck-shuffled':
      return { text: 'La baraja se mezcló.', tone: 'neutral' }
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

export function describeRunEvent(event: RunEvent): {
  text: string
  tone: 'good' | 'bad' | 'neutral'
} {
  switch (event.type) {
    case 'run-started':
      return { text: 'La run empezó.', tone: 'neutral' }
    case 'room-entered':
      return { text: `Entraste a ${event.roomName}.`, tone: 'neutral' }
    case 'shop-entered':
      return { text: 'Abriste la tienda.', tone: 'neutral' }
    case 'item-bought':
      return { text: 'Compraste un ítem.', tone: 'good' }
    case 'reward-claimed':
      return { text: 'Reclamaste una carta.', tone: 'good' }
    case 'reward-skipped':
      return { text: 'Salteaste la recompensa.', tone: 'neutral' }
    case 'rest-used':
      return { text: `Descansaste: +${event.healed} cartas.`, tone: 'good' }
    case 'combat-won':
      return { text: `Ganaste ${event.rewardChips} fichas.`, tone: 'good' }
    case 'combat-retreated':
      return { text: 'Te retiraste del combate.', tone: 'neutral' }
    case 'room-chosen':
      return { text: 'Elegiste la próxima sala.', tone: 'neutral' }
    case 'event-resolved':
      return { text: 'Resolviste un evento.', tone: 'neutral' }
    case 'act-completed':
      return { text: `Acto ${event.act} completado.`, tone: 'good' }
    case 'run-won':
      return { text: 'Acto completado.', tone: 'good' }
    case 'run-lost':
      return { text: 'La run terminó.', tone: 'bad' }
  }
}
