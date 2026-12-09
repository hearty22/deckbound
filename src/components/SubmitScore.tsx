import { useState } from 'react'
import {
  ENGINE_VERSION,
  scoreRun,
  type RunAction,
  type RunLog,
  type RunState,
} from '@hearty22/deckbound-engine'

import { apiConfigured, createSession, submitRun } from '../lib/api'

interface SubmitScoreProps {
  run: RunState
  actions: readonly RunAction[]
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export function SubmitScore({ run, actions }: SubmitScoreProps) {
  const [nickname, setNickname] = useState(() => localStorage.getItem('deckbound.nickname') ?? '')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const score = scoreRun(run).score

  async function handleSubmit() {
    const cleanNickname = nickname.trim()
    if (cleanNickname.length < 2) {
      setStatus('error')
      setMessage('Elegí un nickname de al menos 2 caracteres.')
      return
    }

    setStatus('loading')
    setMessage('')

    try {
      const session = await createSession(cleanNickname)
      localStorage.setItem('deckbound.nickname', session.player.nickname)

      const log: RunLog = {
        version: 1,
        seed: run.seed,
        engineVersion: ENGINE_VERSION,
        actions: [...actions],
      }
      const response = await submitRun(session.token, log, score)
      setStatus('success')
      setMessage(`Guardado. Puntaje: ${response.run.score}`)
    } catch (cause) {
      setStatus('error')
      setMessage(cause instanceof Error ? cause.message : 'No se pudo guardar el puntaje.')
    }
  }

  return (
    <section className="rounded-xl border border-amber-200/15 bg-amber-200/5 p-4">
      <p className="font-pixel text-[10px] tracking-[0.2em] text-amber-200/70">LEADERBOARD</p>
      <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-3xl font-black">Guardá tu puntaje</h2>
          <p className="mt-0.5 text-xs text-slate-400">
            La API reproduce tu run con el mismo motor antes de aceptar el puntaje.
          </p>
        </div>
        <p className="text-3xl font-black text-amber-300">{score}</p>
      </div>

      {!apiConfigured ? (
        <p className="mt-5 text-sm text-slate-400">
          Leaderboard no configurado. Falta `VITE_API_URL` en el build.
        </p>
      ) : (
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <label className="flex flex-col gap-1 text-sm text-slate-300">
            Nickname
            <input
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              maxLength={24}
              disabled={status === 'success'}
              placeholder="tu-nickname"
              className="rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-sm text-[#f5efe6] outline-none focus:border-amber-300 disabled:opacity-50"
            />
          </label>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={status === 'loading' || status === 'success' || nickname.trim().length < 2}
            className="rounded-full bg-amber-300 px-4 py-2 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {status === 'loading'
              ? 'Guardando...'
              : status === 'success'
                ? 'Guardado'
                : 'Guardar puntaje'}
          </button>
          {message && (
            <p
              className={`text-sm ${status === 'error' ? 'text-rose-300' : 'text-emerald-300'}`}
              role={status === 'error' ? 'alert' : undefined}
            >
              {message}
            </p>
          )}
        </div>
      )}
    </section>
  )
}
