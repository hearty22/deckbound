import type { Room, RunState } from '@hearty22/deckbound-engine'

import { ROOM_ICONS, ROOM_LABELS } from '../lib/labels'

type RoomState = 'cleared' | 'current' | 'available' | 'visited' | 'future'

const ROOM_STATE_CLASSES: Record<RoomState, string> = {
  cleared: 'border-emerald-400/20 bg-emerald-400/5 text-emerald-200/60',
  current: 'border-amber-300 bg-amber-300/10 text-amber-100',
  available: 'border-amber-300/60 bg-amber-300/5 text-amber-100 hover:bg-amber-300/15',
  visited: 'border-sky-400/25 bg-sky-400/5 text-sky-200/70',
  future: 'border-white/5 bg-black/20 text-slate-600',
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

interface RunRailProps {
  run: RunState
  onChoose: (roomId: string) => void
}

export function RunRail({ run, onChoose }: RunRailProps) {
  const current = run.rooms[run.roomIndex]
  const currentRow = current?.row ?? 0
  const totalRows = new Set(run.rooms.map((room) => room.row ?? 0)).size
  // One layer of silhouettes ahead of the available choices.
  const revealRow = currentRow + (run.pendingChoice ? 2 : 1)
  const rows = [...new Set(run.rooms.map((room) => room.row ?? 0))]
    .sort((a, b) => a - b)
    .filter((row) => row <= revealRow)
    .map((row) => ({
      row,
      rooms: run.rooms
        .filter((room) => (room.row ?? 0) === row)
        .sort((a, b) => (a.column ?? 0) - (b.column ?? 0)),
    }))
    .filter(({ rooms }) => rooms.length > 0)

  return (
    <section
      aria-label="Mapa del acto"
      className="flex max-h-[calc(100vh-6.5rem)] flex-col overflow-hidden rounded-xl border border-white/10 bg-black/25"
    >
      <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-3 py-2">
        <p className="font-pixel text-[9px] tracking-[0.25em] text-amber-200/70">MAPA</p>
        <span className="text-[10px] text-slate-500">
          P{Math.min(currentRow + 1, totalRows)}/{totalRows}
        </span>
      </header>

      {run.pendingChoice && (
        <p className="shrink-0 border-b border-amber-300/20 bg-amber-300/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200">
          Elegí una sala
        </p>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        <div className="space-y-1">
          {rows.map(({ row, rooms }) => {
            const visible = rooms
              .map((room) => {
                const state = roomState(run, room)
                if (state === 'future' && row !== revealRow) {
                  return null
                }
                return { room, state }
              })
              .filter((entry): entry is { room: Room; state: RoomState } => entry !== null)

            if (visible.length === 0) {
              return null
            }

            return (
              <div key={row} className="flex items-stretch gap-1.5">
                <span className="flex w-5 shrink-0 items-center justify-center font-pixel text-[8px] text-slate-600">
                  P{row + 1}
                </span>
                <div className="flex min-w-0 flex-1 gap-1">
                  {visible.map(({ room, state }) => {
                    const available = state === 'available'
                    const unknown = state === 'future'
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => onChoose(room.id)}
                        disabled={!available}
                        aria-current={state === 'current' ? 'step' : undefined}
                        aria-label={
                          unknown
                            ? 'Sala desconocida'
                            : `${ROOM_LABELS[room.type]}: ${room.name}${available ? '. Disponible' : ''}`
                        }
                        title={
                          unknown ? 'Sala desconocida' : `${ROOM_LABELS[room.type]} · ${room.name}`
                        }
                        className={`flex h-11 min-w-0 flex-1 flex-col items-center justify-center rounded-md border px-1 text-center transition ${ROOM_STATE_CLASSES[state]} ${
                          available ? 'cursor-pointer' : 'cursor-default'
                        }`}
                      >
                        <span className="text-sm leading-none">
                          {unknown ? '?' : ROOM_ICONS[room.type]}
                        </span>
                        <span className="mt-0.5 w-full truncate text-[9px] leading-tight opacity-80">
                          {unknown ? '' : room.name}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
