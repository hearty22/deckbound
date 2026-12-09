import type { Room } from '@hearty22/deckbound-engine'

import { ROOM_ICONS, ROOM_LABELS } from '../lib/labels'

interface RoomScreenProps {
  room: Room
  onContinue: () => void
}

export function RoomScreen({ room, onContinue }: RoomScreenProps) {
  const isShop = room.type === 'shop'

  return (
    <section className="rounded-2xl border border-white/10 bg-black/30 p-8 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-200/30 bg-amber-200/5 text-4xl text-amber-200/80">
        {ROOM_ICONS[room.type]}
      </div>
      <p className="font-pixel mt-4 text-xs tracking-[0.2em] text-amber-200/70">
        {ROOM_LABELS[room.type].toUpperCase()}
      </p>
      <h2 className="mt-2 text-4xl font-black">{room.name}</h2>
      <p className="mx-auto mt-3 max-w-xl text-slate-300">
        {isShop
          ? 'La tienda todavía no está abierta. En la próxima fase vas a poder comprar cartas y reliquias. Por ahora, seguí.'
          : 'Un respiro antes del próximo combate. La curación llega en la próxima fase. Por ahora, seguí.'}
      </p>
      <button
        type="button"
        onClick={onContinue}
        className="mt-8 rounded-full bg-amber-300 px-8 py-3 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-amber-200"
      >
        Continuar
      </button>
    </section>
  )
}
