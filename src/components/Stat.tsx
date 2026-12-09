type StatTone = 'gold' | 'red' | 'green' | 'muted'

const TONE_CLASSES: Record<StatTone, string> = {
  gold: 'text-amber-300',
  red: 'text-rose-300',
  green: 'text-emerald-300',
  muted: 'text-slate-300',
}

interface StatProps {
  label: string
  value: string | number
  tone?: StatTone
}

export function Stat({ label, value, tone = 'muted' }: StatProps) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/25 px-2 py-1.5">
      <p className="font-pixel text-[8px] uppercase tracking-[0.15em] text-slate-500">{label}</p>
      <p className={`mt-0.5 text-base font-black ${TONE_CLASSES[tone]}`}>{value}</p>
    </div>
  )
}
