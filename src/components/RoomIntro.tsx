import { SUIT_SYMBOLS, getEnemy, getEvent, type Room } from '@hearty22/deckbound-engine'

import { cardsLabel, ROOM_ICONS, ROOM_LABELS, SUIT_COLORS, SUIT_NAMES } from '../lib/labels'

interface RoomIntroProps {
  room: Room
  onEnter: () => void
}

export function RoomIntro({ room, onEnter }: RoomIntroProps) {
  const enemy = room.enemy ?? (room.enemyId ? getEnemy(room.enemyId) : null)
  const event = room.type === 'event' && room.eventId ? getEvent(room.eventId) : null

  return (
    <section className="rounded-xl border border-white/10 bg-black/30 p-4">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-pixel text-xs tracking-[0.2em] text-amber-200/70">
            {ROOM_LABELS[room.type].toUpperCase()}
          </p>
          <h2 className="mt-1 text-4xl font-black leading-none">{room.name}</h2>
          {enemy ? (
            <p className="mt-4 max-w-2xl text-slate-300">
              Te espera <span className="font-bold text-[#f5efe6]">{enemy.name}</span>. Tiene{' '}
              {enemy.maxHp} HP y ataca quitando {cardsLabel(enemy.attack)}. Su debilidad es{' '}
              <span className={SUIT_COLORS[enemy.weakSuit]}>
                {SUIT_NAMES[enemy.weakSuit]} {SUIT_SYMBOLS[enemy.weakSuit]}
              </span>
              .
            </p>
          ) : event ? (
            <div className="mt-4 max-w-2xl text-slate-300">
              <p className="text-lg font-bold text-[#f5efe6]">{event.title}</p>
              <p className="mt-2">{event.body}</p>
            </div>
          ) : (
            <p className="mt-4 max-w-2xl text-slate-300">
              {room.type === 'shop'
                ? 'Una tienda con cartas, reliquias y un vendaje. Entrá para ver el inventario.'
                : room.type === 'rest'
                  ? 'Un respiro. Entrá para curarte una vez.'
                  : 'Una sala sin combate.'}
            </p>
          )}
        </div>
        <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-amber-200/20 bg-black/40 text-3xl text-amber-200/80 sm:flex">
          {ROOM_ICONS[room.type]}
        </div>
      </div>
      <button
        type="button"
        onClick={onEnter}
        className="mt-4 rounded-full bg-amber-300 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-amber-200"
      >
        Entrar a la sala
      </button>
    </section>
  )
}
