import {
  SUIT_SYMBOLS,
  getEnemy,
  getEvent,
  getNextRooms,
  type Room,
  type RunState,
} from '@hearty22/deckbound-engine'

import { ROOM_ICONS, ROOM_LABELS, SUIT_NAMES } from '../lib/labels'

function describeRoom(room: Room): string {
  if (room.enemyId || room.enemy) {
    const enemy = room.enemy ?? getEnemy(room.enemyId!)
    return `${enemy.name} · ${enemy.maxHp} HP · débil a ${SUIT_NAMES[enemy.weakSuit]} ${
      SUIT_SYMBOLS[enemy.weakSuit]
    } · +${enemy.rewardChips} fichas`
  }
  if (room.type === 'shop') {
    return 'Cartas, reliquias y curación.'
  }
  if (room.type === 'rest') {
    return 'Un respiro: curás 3 cartas.'
  }
  if (room.type === 'event') {
    return room.eventId ? getEvent(room.eventId).title : 'Una decisión con consecuencias.'
  }
  return 'Seguí avanzando.'
}

interface RoomChoiceProps {
  run: RunState
  onChoose: (roomId: string) => void
}

export function RoomChoice({ run, onChoose }: RoomChoiceProps) {
  const rooms = getNextRooms(run)

  return (
    <section className="rounded-xl border border-amber-200/20 bg-amber-200/5 p-4">
      <p className="font-pixel text-[10px] tracking-[0.25em] text-amber-200/70">MAPA</p>
      <h2 className="mt-0.5 text-2xl font-black leading-none">Elegí la próxima sala</h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-300">
        El plano se abre en varios caminos. Cada ruta tiene riesgos y recompensas distintas.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {rooms.map((room) => (
          <button
            key={room.id}
            type="button"
            onClick={() => onChoose(room.id)}
            className="group flex h-full flex-col rounded-xl border border-white/10 bg-black/30 p-3 text-left transition hover:border-amber-300/60 hover:bg-amber-300/5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-pixel text-[9px] uppercase tracking-[0.2em] text-amber-200/70">
                  {ROOM_LABELS[room.type]}
                </p>
                <h3 className="mt-0.5 text-2xl font-black leading-none">{room.name}</h3>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-200/20 bg-black/40 text-lg text-amber-200/80">
                {ROOM_ICONS[room.type]}
              </span>
            </div>
            <p className="mt-2 text-xs leading-snug text-slate-300">{describeRoom(room)}</p>
            <span className="mt-auto pt-3 text-[10px] font-bold uppercase tracking-widest text-amber-200 transition group-hover:text-amber-100">
              Ir a esta sala →
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
