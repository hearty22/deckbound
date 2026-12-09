import { getCurrentRoom, type RunState } from '@hearty22/deckbound-engine'

interface RestScreenProps {
  run: RunState
  onRest: () => void
  onContinue: () => void
}

export function RestScreen({ run, onRest, onContinue }: RestScreenProps) {
  const room = getCurrentRoom(run)

  return (
    <section className="rounded-2xl border border-white/10 bg-black/30 p-8 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-emerald-300/30 bg-emerald-300/5 text-4xl text-emerald-300">
        ♥
      </div>
      <p className="font-pixel mt-4 text-[10px] tracking-[0.2em] text-emerald-200/70">DESCANSO</p>
      <h2 className="mt-2 text-4xl font-black">{room.name}</h2>
      <p className="mx-auto mt-3 max-w-xl text-slate-300">
        {run.restUsed
          ? 'Ya descansaste en esta sala. Sumaste cartas a tu mazo.'
          : 'Un respiro antes del próximo combate. Podés curarte una vez: agregás 3 cartas a tu mazo.'}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {!run.restUsed && (
          <button
            type="button"
            onClick={onRest}
            className="rounded-full bg-emerald-300 px-8 py-3 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-emerald-200"
          >
            Curar 3 cartas
          </button>
        )}
        <button
          type="button"
          onClick={onContinue}
          className="rounded-full border border-white/15 px-8 py-3 text-sm font-bold uppercase tracking-widest text-slate-200 transition hover:border-white/35 hover:bg-white/5"
        >
          {run.restUsed ? 'Continuar' : 'Saltar descanso'}
        </button>
      </div>
    </section>
  )
}
