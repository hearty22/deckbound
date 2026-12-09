import { getEvent, type RunState } from '@hearty22/deckbound-engine'

interface EventScreenProps {
  run: RunState
  onChoose: (optionId: string) => void
  onContinue: () => void
}

export function EventScreen({ run, onChoose, onContinue }: EventScreenProps) {
  const current = run.currentEvent
  if (!current) {
    return null
  }
  const event = getEvent(current.eventId)

  if (current.resolved) {
    return (
      <section className="rounded-2xl border border-emerald-300/20 bg-emerald-300/5 p-6 sm:p-8">
        <p className="font-pixel text-[10px] tracking-[0.25em] text-emerald-200/70">
          EVENTO RESUELTO
        </p>
        <h2 className="mt-2 text-4xl font-black leading-none">{event.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-200">
          {current.outcome?.message ?? 'La decisión quedó registrada.'}
        </p>
        {current.outcome && current.outcome.effects.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {current.outcome.effects.map((effect, index) => (
              <li
                key={`${effect}-${index}`}
                className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-300"
              >
                {effect}
              </li>
            ))}
          </ul>
        )}
        <button
          type="button"
          onClick={onContinue}
          className="mt-7 rounded-full bg-amber-300 px-8 py-3 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-amber-200"
        >
          Continuar
        </button>
      </section>
    )
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-black/30 p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-pixel text-[10px] tracking-[0.25em] text-amber-200/70">EVENTO</p>
          <h2 className="mt-1 text-4xl font-black leading-none">{event.title}</h2>
        </div>
        <p className="rounded-full border border-amber-200/20 bg-amber-200/5 px-4 py-2 font-bold text-amber-200">
          {run.chips} fichas
        </p>
      </div>

      <p className="mt-4 max-w-3xl text-lg leading-snug text-slate-300">{event.body}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {event.options.map((option) => {
          const locked = option.requiresChips !== undefined && run.chips < option.requiresChips
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChoose(option.id)}
              disabled={locked}
              className="group flex h-full flex-col rounded-2xl border border-white/10 bg-black/25 p-5 text-left transition hover:border-amber-300/60 hover:bg-amber-300/5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <h3 className="text-xl font-black leading-tight">{option.label}</h3>
              <p className="mt-2 text-sm leading-snug text-slate-300">{option.description}</p>
              <span className="mt-auto pt-5 text-xs font-bold uppercase tracking-widest text-amber-200 group-hover:text-amber-100">
                {locked ? `Necesitás ${option.requiresChips} fichas` : 'Elegir →'}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
