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
      : 'Te quedaste sin rondas'
  const body = won
    ? 'Sobreviviste al primer acto. El siguiente piso todavía no existe, pero el motor ya está listo para más contenido.'
    : deckEmpty
      ? 'Cada carta era poder y salud. El mazo se vació.'
      : bossRoom
        ? 'The House aguantó tus últimas rondas. La run termina en la mesa del jefe.'
        : 'El combate terminó antes de que pudieras cerrar la mesa.'

  return (
    <section className="rounded-xl border border-white/10 bg-black/30 p-4 text-center sm:p-6">
      <p className="font-pixel text-xs tracking-[0.25em] text-amber-200/70">
        {won ? 'ACTO COMPLETADO' : 'RUN PERDIDA'}
      </p>
      <h2 className="mt-2 text-4xl font-black leading-none sm:text-5xl">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">{body}</p>

      <div className="mx-auto mt-5 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-5">
        <div className="rounded-lg border border-white/10 bg-black/30 p-3">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">ACTO</p>
          <p className="mt-0.5 text-xl font-black text-amber-300">{run.act}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 p-3">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">FICHAS</p>
          <p className="mt-0.5 text-xl font-black text-amber-300">{run.chips}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 p-3">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">CARTAS</p>
          <p className="mt-0.5 text-xl font-black text-slate-200">{run.deck.length}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 p-3">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">ARMADURA</p>
          <p className="mt-0.5 text-xl font-black text-sky-300">{run.armor}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 p-3">
          <p className="font-pixel text-[9px] tracking-widest text-slate-500">SALAS</p>
          <p className="mt-0.5 text-xl font-black text-slate-200">{run.clearedRoomIds.length}</p>
        </div>
      </div>

      <p className="mt-4 font-mono text-xs text-slate-500">seed: {run.seed}</p>

      <button
        type="button"
        onClick={onNewRun}
        className="mt-5 rounded-full bg-amber-300 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-amber-200"
      >
        Nueva run
      </button>
    </section>
  )
}
