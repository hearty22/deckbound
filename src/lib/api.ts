import type { RunLog } from '@hearty22/deckbound-engine'

const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

export const apiConfigured = API_URL.length > 0

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_URL) {
    throw new Error('La API del leaderboard no está configurada.')
  }

  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json')

  const response = await fetch(`${API_URL}${path}`, { ...init, headers })
  const payload = (await response.json().catch(() => null)) as unknown

  if (!response.ok) {
    const message =
      payload && typeof payload === 'object' && 'error' in payload
        ? String((payload as { error: unknown }).error)
        : `Error ${response.status}`
    throw new Error(message)
  }

  return payload as T
}

export interface SessionResponse {
  token: string
  player: { id: string; nickname: string }
}

export interface RunResponse {
  run: { id: string; score: number; status: string; seed: string }
}

export interface LeaderboardEntry {
  rank: number
  nickname: string
  score: number
  status: string
  act: number
  roomsCleared: number
  deckSize: number
  relics: number
  createdAt: string
}

export interface LeaderboardResponse {
  entries: LeaderboardEntry[]
}

export function createSession(nickname: string): Promise<SessionResponse> {
  return request<SessionResponse>('/api/session', {
    method: 'POST',
    body: JSON.stringify({ nickname }),
  })
}

export function submitRun(token: string, log: RunLog, score: number): Promise<RunResponse> {
  return request<RunResponse>('/api/runs', {
    method: 'POST',
    headers: { authorization: `Bearer ${token}` },
    body: JSON.stringify({ log, score }),
  })
}

export function fetchLeaderboard(): Promise<LeaderboardResponse> {
  return request<LeaderboardResponse>('/api/leaderboard')
}
