import { useMemo, useState } from 'react'
import {
  createRng,
  createStandardDeck,
  evaluateHand,
  scoreHand,
  SUIT_SYMBOLS,
  type Card,
} from '@hearty22/deckbound-engine'

const SUIT_COLORS: Record<Card['suit'], string> = {
  hearts: 'text-rose-300',
  diamonds: 'text-orange-300',
  clubs: 'text-emerald-300',
  spades: 'text-slate-200',
}

const HAND_LABELS: Record<string, string> = {
  'high-card': 'Carta alta',
  pair: 'Par',
  'two-pair': 'Doble par',
  'three-of-a-kind': 'Trío',
  straight: 'Escalera',
  flush: 'Color',
  'full-house': 'Full',
  'four-of-a-kind': 'Póker',
  'straight-flush': 'Escalera de color',
}

function CardView({ card }: { card: Card }) {
  return (
    <div
      className={`flex h-28 w-20 flex-col justify-between rounded-lg border-2 border-amber-100/20 bg-[#151a21] p-3 shadow-xl shadow-black/40 ${SUIT_COLORS[card.suit]}`}
    >
      <span className="text-2xl font-bold">{card.rank}</span>
      <span className="self-end text-3xl">{SUIT_SYMBOLS[card.suit]}</span>
    </div>
  )
}

function App() {
  const [seed, setSeed] = useState('deckbound-demo')

  const demo = useMemo(() => {
    const rng = createRng(seed)
    const deck = rng.shuffle(createStandardDeck())
    const hand = deck.slice(0, 5)
    const result = evaluateHand(hand)
    const score = scoreHand(result, { weakSuit: 'spades' })
    return { hand, result, score }
  }, [seed])

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0d10] px-6 py-10 text-[#f5efe6]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(190,30,45,0.35),transparent_45%),radial-gradient(circle_at_80%_100%,rgba(20,120,90,0.22),transparent_45%)]" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 border-b border-amber-100/15 pb-6">
          <p className="text-xs font-bold tracking-[0.35em] text-amber-200/70">POKER ROGUELITE</p>
          <h1 className="text-6xl font-black tracking-tight text-[#f5efe6] sm:text-8xl">
            DECK<span className="text-rose-500">BOUND</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            El mazo es tu vida. Jugás manos para atacar, los enemigos descartan tus cartas y cada
            sala cambia las reglas.
          </p>
        </header>

        <section className="grid gap-6 rounded-2xl border border-amber-100/15 bg-black/30 p-6 shadow-2xl shadow-black/40 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-amber-200/70">
                MANO DE PRUEBA
              </p>
              <h2 className="mt-1 text-3xl font-bold">{HAND_LABELS[demo.result.rank]}</h2>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-200/70">DAÑO</p>
              <p className="text-4xl font-black text-rose-400">{demo.score.damage}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {demo.hand.map((card) => (
              <CardView key={card.id} card={card} />
            ))}
          </div>

          <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <p>
              <span className="text-slate-500">Chips</span> {demo.score.chips}
            </p>
            <p>
              <span className="text-slate-500">Multiplicador</span> x{demo.score.mult}
            </p>
            <p>
              <span className="text-slate-500">Debilidad</span> picas
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setSeed(`hand-${Math.floor(Math.random() * 1_000_000)}`)}
              className="rounded-full bg-rose-600 px-6 py-3 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-rose-500"
            >
              Nueva mano
            </button>
            <p className="text-xs text-slate-500">
              seed: <span className="font-mono text-slate-400">{seed}</span>
            </p>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-amber-100/15 pt-6 text-sm text-slate-500">
          <p>Motor determinístico · Vite + React + TypeScript</p>
          <a
            className="text-amber-200/80 hover:text-amber-100"
            href="https://github.com/hearty22/deckbound-engine"
          >
            deckbound-engine ↗
          </a>
        </footer>
      </div>
    </main>
  )
}

export default App
