import type { RunState } from '@hearty22/deckbound-engine'

interface RunEndScreenProps {
  run: RunState
  onNewRun: () => void
}

export function RunEndScreen({ run, onNewRun }: RunEndScreenProps) {
  const won = run.status === 'won'
  const deckEmpty = run.deck.length === 0
  const bossRoom = run.rooms[run.roomIndex]?.type === 'boss'
  const title = won
    ? 'La casa queda en pie'
    : deckEmpty
      ? 'El mazo se vació'
      : 'Te quedaste sin manos'
  const body = won
    ? 'Sobreviviste al primer acto. El siguiente piso todavía no existe, pero el motor ya está listo para más contenido.'
    : deckEmpty
      ? 'Cada carta era poder y salud. El mazo se vació.'
      : bossRoom
        ? 'The House aguantó tus últimas manos. La run termina en la mesa del jefe.'
        : 'El combate terminó antes de que pudieras cerrarlo.'

  return (
    <section className="rounded-2xl border border-white/10 bg-black/30 p-8 text-center sm:p-12">
      <p className="font-pixel text-xs tracking-[0.25em] text-amber-200/70">
        {won ? 'ACTO COMPLETADO' : 'RUN PERDIDA'}
      </p>
      <h2 className="mt-3 text-5xl font-black leading-none sm:text-6xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-slate-300">{body}</p>

      <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-black/30 p-4">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">FICHAS</p>
          <p className="mt-1 text-2xl font-black text-amber-300">{run.chips}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/30 p-4">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">GANADAS</p>
          <p className="mt-1 text-2xl font-black text-amber-300">{run.totalChipsEarned}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/30 p-4">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">CARTAS</p>
          <p className="mt-1 text-2xl font-black text-slate-200">{run.deck.length}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/30 p-4">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">SALAS</p>
          <p className="mt-1 text-2xl font-black text-slate-200">{run.clearedRoomIds.length}</p>
        </div>
      </div>

      <p className="mt-4 font-mono text-xs text-slate-500">seed: {run.seed}</p>

      <button
        type="button"
        onClick={onNewRun}
        className="mt-8 rounded-full bg-amber-300 px-8 py-3 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-amber-200"
      >
        Nueva run
      </button>
    </section>
  )
}
