import { useEffect, useState } from 'react'

import { apiConfigured, fetchLeaderboard, type LeaderboardEntry } from '../lib/api'

interface LeaderboardOverlayProps {
  onClose: () => void
}

export function LeaderboardOverlay({ onClose }: LeaderboardOverlayProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!apiConfigured) {
      setError('La API del leaderboard no está configurada.')
      return
    }

    fetchLeaderboard()
      .then((response) => setEntries(response.entries))
      .catch((cause: unknown) =>
        setError(cause instanceof Error ? cause.message : 'No se pudo cargar el leaderboard.'),
      )
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="leaderboard-title"
    >
      <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#0f141a] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-pixel text-[10px] tracking-[0.2em] text-amber-200/70">TEMPORADA 1</p>
            <h2 id="leaderboard-title" className="mt-1 text-4xl font-black">
              Leaderboard
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-300 transition hover:border-white/35 hover:bg-white/5"
          >
            Cerrar
          </button>
        </div>

        {error && <p className="mt-6 text-sm text-rose-300">{error}</p>}
        {!error && !entries && <p className="mt-6 text-sm text-slate-400">Cargando...</p>}
        {entries && entries.length === 0 && (
          <p className="mt-6 text-sm text-slate-400">Todavía no hay runs enviadas.</p>
        )}

        {entries && entries.length > 0 && (
          <ol className="mt-6 space-y-2">
            {entries.map((entry) => (
              <li
                key={entry.rank}
                className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3"
              >
                <span className="font-pixel text-lg text-amber-200/80">#{entry.rank}</span>
                <div className="min-w-0">
                  <p className="truncate font-bold">{entry.nickname}</p>
                  <p className="text-xs text-slate-500">
                    {entry.roomsCleared} salas · {entry.deckSize} cartas · {entry.relics} reliquias
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-amber-300">{entry.score}</p>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500">
                    {entry.status === 'won' ? 'Victoria' : 'Derrota'}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}
