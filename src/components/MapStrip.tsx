import type { Room, RunState } from '@hearty22/deckbound-engine'

import { ROOM_ICONS, ROOM_LABELS } from '../lib/labels'

type RoomState = 'cleared' | 'current' | 'available' | 'visited' | 'future'

const ROOM_STATE_CLASSES: Record<RoomState, string> = {
  cleared: 'border-emerald-400/25 bg-emerald-400/5 text-emerald-200/70',
  current:
    'border-amber-300 bg-amber-300/10 text-amber-100 shadow-[0_0_20px_rgba(251,191,36,0.15)]',
  available: 'border-amber-300/70 bg-amber-300/5 text-amber-100 hover:bg-amber-300/15',
  visited: 'border-sky-400/30 bg-sky-400/5 text-sky-200/80',
  future: 'border-white/10 bg-black/20 text-slate-500',
}

function roomState(run: RunState, room: Room): RoomState {
  const current = run.rooms[run.roomIndex]
  if (room.id === current?.id && !run.pendingChoice) {
    return 'current'
  }
  if (run.pendingChoice && current?.next?.includes(room.id)) {
    return 'available'
  }
  if (run.clearedRoomIds.includes(room.id)) {
    return 'cleared'
  }
  if (run.visitedRoomIds.includes(room.id)) {
    return 'visited'
  }
  return 'future'
}

interface MapStripProps {
  run: RunState
  onChoose: (roomId: string) => void
}

export function MapStrip({ run, onChoose }: MapStripProps) {
  const rows = [...new Set(run.rooms.map((room) => room.row ?? 0))]
    .sort((a, b) => a - b)
    .map((row) => ({
      row,
      rooms: run.rooms.filter((room) => (room.row ?? 0) === row),
    }))
  const current = run.rooms[run.roomIndex]

  return (
    <section
      aria-label="Mapa del acto"
      className="rounded-2xl border border-white/10 bg-black/20 p-3 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="font-pixel text-[10px] tracking-[0.25em] text-amber-200/70">PLANO DEL ACTO</p>
        <p className="text-xs text-slate-400">
          {run.pendingChoice
            ? 'Elegí una sala disponible'
            : current
              ? `Piso ${(current.row ?? 0) + 1} · ${current.name}`
              : ''}
        </p>
      </div>

      <div className="mt-3 space-y-1">
        {rows.map(({ row, rooms }, rowIndex) => (
          <div key={row}>
            <div className="flex items-stretch gap-2">
              <span className="flex w-9 shrink-0 items-center justify-center font-pixel text-[9px] tracking-widest text-slate-600">
                P{row + 1}
              </span>
              <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1">
                {rooms.map((room) => {
                  const state = roomState(run, room)
                  const available = state === 'available'
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => onChoose(room.id)}
                      disabled={!available}
                      aria-current={state === 'current' ? 'step' : undefined}
                      aria-label={`${ROOM_LABELS[room.type]}: ${room.name}${
                        available ? '. Disponible' : ''
                      }`}
                      className={`flex h-16 w-24 shrink-0 flex-col items-center justify-center rounded-lg border text-center transition ${ROOM_STATE_CLASSES[state]} ${
                        available ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <span className="text-lg leading-none">{ROOM_ICONS[room.type]}</span>
                      <span className="font-pixel mt-1 text-[7px] uppercase tracking-wider">
                        {ROOM_LABELS[room.type]}
                      </span>
                      <span className="mt-0.5 max-w-[5.5rem] truncate text-[10px] opacity-80">
                        {room.name}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
            {rowIndex < rows.length - 1 && (
              <div className="ml-[2.75rem] h-2 border-l border-dashed border-white/15" />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
