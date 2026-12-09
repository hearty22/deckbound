import type { RunState } from '@hearty22/deckbound-engine'

import { ROOM_ICONS, ROOM_LABELS } from '../lib/labels'

type RoomState = 'done' | 'current' | 'future' | 'lost'

const ROOM_STATE_CLASSES: Record<RoomState, string> = {
  done: 'border-emerald-400/25 bg-emerald-400/5 text-emerald-200/70',
  current:
    'border-amber-300 bg-amber-300/10 text-amber-100 shadow-[0_0_20px_rgba(251,191,36,0.15)]',
  future: 'border-white/10 bg-black/20 text-slate-500',
  lost: 'border-rose-400/40 bg-rose-400/10 text-rose-200',
}

export function MapStrip({ run }: { run: RunState }) {
  return (
    <section aria-label="Mapa del acto" className="overflow-x-auto pb-2">
      <ol className="flex min-w-max items-center gap-2">
        {run.rooms.map((room, index) => {
          const state: RoomState =
            run.status === 'won'
              ? 'done'
              : run.status === 'lost' && index === run.roomIndex
                ? 'lost'
                : index < run.roomIndex
                  ? 'done'
                  : index === run.roomIndex
                    ? 'current'
                    : 'future'

          return (
            <li key={room.id} className="flex items-center gap-2">
              <div
                aria-current={state === 'current' ? 'step' : undefined}
                className={`flex h-16 w-24 flex-col items-center justify-center rounded-lg border text-center ${ROOM_STATE_CLASSES[state]}`}
              >
                <span className="text-lg leading-none">{ROOM_ICONS[room.type]}</span>
                <span className="font-pixel mt-1 text-[8px] uppercase tracking-wider">
                  {ROOM_LABELS[room.type]}
                </span>
                <span className="mt-0.5 max-w-[5.5rem] truncate text-[10px] text-slate-400">
                  {room.name}
                </span>
              </div>
              {index < run.rooms.length - 1 && <span className="h-px w-3 bg-white/15" />}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
