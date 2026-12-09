import { getCurrentRoom, type RunState } from '@hearty22/deckbound-engine'

interface RestScreenProps {
  run: RunState
  onRest: () => void
  onContinue: () => void
}

export function RestScreen({ run, onRest, onContinue }: RestScreenProps) {
  const room = getCurrentRoom(run)

  return (
    <section className="rounded-xl border border-white/10 bg-black/30 p-5 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-emerald-300/30 bg-emerald-300/5 text-2xl text-emerald-300">
        ♥
      </div>
      <p className="font-pixel mt-4 text-[10px] tracking-[0.2em] text-emerald-200/70">DESCANSO</p>
      <h2 className="mt-1 text-3xl font-black">{room.name}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
        {run.restUsed
          ? 'Ya descansaste en esta sala. Sumaste cartas a tu mazo.'
          : 'Un respiro antes del próximo combate. Podés curarte una vez: agregás 3 cartas a tu mazo y 1 de armadura.'}
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {!run.restUsed && (
          <button
            type="button"
            onClick={onRest}
            className="rounded-full bg-emerald-300 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-emerald-200"
          >
            Curar 3 cartas + 1 armadura
          </button>
        )}
        <button
          type="button"
          onClick={onContinue}
          className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-200 transition hover:border-white/35 hover:bg-white/5"
        >
          {run.restUsed ? 'Continuar' : 'Saltar descanso'}
        </button>
      </div>
    </section>
  )
}
