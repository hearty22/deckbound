import type { CombatEvent, RoomType, RunEvent, Suit } from '@hearty22/deckbound-engine'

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
    case 'card-hit':
      return { text: `Pediste una carta. Total: ${event.total}.`, tone: 'neutral' }
    case 'cards-mulliganed':
      return { text: 'Cambiaste tu mano por dos cartas nuevas.', tone: 'neutral' }
    case 'player-stood':
      return { text: `Te plantaste con ${event.total}.`, tone: 'neutral' }
    case 'player-doubled':
      return { text: `Doblaste la apuesta. Total: ${event.total}.`, tone: 'good' }
    case 'player-busted':
      return { text: `Te pasaste de 21 con ${event.total}.`, tone: 'bad' }
    case 'dealer-revealed':
      return { text: `El dealer muestra su carta. Total: ${event.total}.`, tone: 'neutral' }
    case 'dealer-hit':
      return { text: `El dealer pide otra carta. Total: ${event.total}.`, tone: 'bad' }
    case 'dealer-busted':
      return { text: `El dealer se pasó con ${event.total}.`, tone: 'good' }
    case 'round-won':
      return {
        text: `Ganaste la ronda ${event.playerTotal}-${event.dealerTotal} por ${event.score.damage} de daño${
          event.critical ? ` con crítico x${event.score.critMultiplier}` : ''
        }.`,
        tone: 'good',
      }
    case 'round-pushed':
      return {
        text: `Empate ${event.playerTotal}-${event.dealerTotal}. Nadie ataca.`,
        tone: 'neutral',
      }
    case 'round-lost':
      return { text: `Perdiste la ronda ${event.playerTotal}-${event.dealerTotal}.`, tone: 'bad' }
    case 'enemy-attacked': {
      const armor = event.armorLost ?? 0
      const cards = cardsLabel(event.cardsLost.length)
      return {
        text:
          armor > 0
            ? `El dealer atacó. La armadura absorbió ${armor}. Perdiste ${cards}.`
            : `El dealer atacó. Perdiste ${cards}.`,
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
