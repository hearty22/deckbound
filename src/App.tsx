import { useState } from 'react'
import {
  advanceRoom,
  buyShopItem,
  chooseEventOption,
  chooseRoom,
  claimReward,
  createRun,
  discardRunCards,
  ENGINE_VERSION,
  getCurrentRoom,
  playRunHand,
  retreatRun,
  skipReward,
  startRoom,
  useRest,
  type RunAction,
  type RunState,
} from '@hearty22/deckbound-engine'

import { CombatScreen } from './components/CombatScreen'
import { EventScreen } from './components/EventScreen'
import { LeaderboardOverlay } from './components/LeaderboardOverlay'
import { MapStrip } from './components/MapStrip'
import { RestScreen } from './components/RestScreen'
import { ResultOverlay } from './components/ResultOverlay'
import { RewardScreen } from './components/RewardScreen'
import { RoomChoice } from './components/RoomChoice'
import { RoomIntro } from './components/RoomIntro'
import { RunEndScreen } from './components/RunEndScreen'
import { ShopScreen } from './components/ShopScreen'
import { SubmitScore } from './components/SubmitScore'
import { randomSeed } from './lib/seed'
import type { CombatResult } from './lib/types'

function App() {
  const [run, setRun] = useState<RunState>(() => createRun({ seed: randomSeed() }))
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [actions, setActions] = useState<RunAction[]>([])
  const [result, setResult] = useState<CombatResult | null>(null)
  const [showLeaderboard, setShowLeaderboard] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const currentRoom = getCurrentRoom(run)

  function handleToggleCard(id: string) {
    setError(null)
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id)
      }
      if (current.length >= 5) {
        return current
      }
      return [...current, id]
    })
  }

  function handlePlay() {
    if (!run.currentCombat) {
      return
    }
    setError(null)
    try {
      const before = run.currentCombat
      const next = playRunHand(run, selectedIds)
      setActions((current) => [
        ...current,
        { type: 'play', cardIds: [...selectedIds] } satisfies RunAction,
      ])

      if (!next.currentCombat) {
        const lastEvent = next.events.at(-1)
        const kind: CombatResult['kind'] =
          next.status === 'lost'
            ? 'lost'
            : next.status === 'won'
              ? 'won'
              : lastEvent?.type === 'combat-won'
                ? 'won'
                : 'retreated'
        setResult({
          kind,
          enemyName: before.enemy.name,
          reward: kind === 'won' ? before.enemy.rewardChips : 0,
          actComplete: next.status === 'won',
        })
      }

      setRun(next)
      setSelectedIds([])
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo jugar la mano.')
    }
  }

  function handleDiscard() {
    if (!run.currentCombat) {
      return
    }
    setError(null)
    try {
      const next = discardRunCards(run, selectedIds)
      setActions((current) => [
        ...current,
        { type: 'discard', cardIds: [...selectedIds] } satisfies RunAction,
      ])
      setRun(next)
      setSelectedIds([])
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudieron descartar las cartas.')
    }
  }

  function handleRetreat() {
    if (!run.currentCombat) {
      return
    }
    setError(null)
    try {
      const before = run.currentCombat
      const next = retreatRun(run)
      setActions((current) => [...current, { type: 'retreat' } satisfies RunAction])
      setRun(next)
      setSelectedIds([])
      setResult({
        kind: next.status === 'lost' ? 'lost' : 'retreated',
        enemyName: before.enemy.name,
        reward: 0,
      })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo abandonar la mesa.')
    }
  }

  function handleEnterRoom() {
    setError(null)
    try {
      const next = startRoom(run)
      setActions((current) => [...current, { type: 'enter' } satisfies RunAction])
      setRun(next)
      setSelectedIds([])
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo entrar a la sala.')
    }
  }

  function handleChooseRoom(roomId: string) {
    setError(null)
    try {
      const next = chooseRoom(run, roomId)
      setActions((current) => [...current, { type: 'choose', roomId } satisfies RunAction])
      setRun(next)
      setSelectedIds([])
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo elegir la sala.')
    }
  }

  function handleEventOption(optionId: string) {
    setError(null)
    try {
      const next = chooseEventOption(run, optionId)
      setActions((current) => [...current, { type: 'event', optionId } satisfies RunAction])
      setRun(next)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo resolver el evento.')
    }
  }

  function handleContinueRoom() {
    setError(null)
    try {
      const next = advanceRoom(run)
      setActions((current) => [...current, { type: 'advance' } satisfies RunAction])
      setRun(next)
      setSelectedIds([])
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo avanzar.')
    }
  }

  function handleBuy(itemId: string) {
    setError(null)
    try {
      const next = buyShopItem(run, itemId)
      setActions((current) => [...current, { type: 'buy', itemId } satisfies RunAction])
      setRun(next)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo comprar el item.')
    }
  }

  function handleRest() {
    setError(null)
    try {
      const next = useRest(run)
      setActions((current) => [...current, { type: 'rest' } satisfies RunAction])
      setRun(next)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo descansar.')
    }
  }

  function handleClaimReward(rewardId: string) {
    setError(null)
    try {
      const next = claimReward(run, rewardId)
      setActions((current) => [...current, { type: 'claim', rewardId } satisfies RunAction])
      setRun(next)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo reclamar la recompensa.')
    }
  }

  function handleSkipReward() {
    setError(null)
    try {
      const next = skipReward(run)
      setActions((current) => [...current, { type: 'skip' } satisfies RunAction])
      setRun(next)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo saltar la recompensa.')
    }
  }

  function handleNewRun() {
    setRun(createRun({ seed: randomSeed() }))
    setSelectedIds([])
    setActions([])
    setResult(null)
    setError(null)
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0d10] px-4 py-8 text-[#f5efe6] sm:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(190,30,45,0.22),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(20,120,90,0.16),transparent_45%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-amber-100/15 pb-6">
          <div>
            <p className="font-pixel text-[10px] tracking-[0.35em] text-amber-200/70">
              POKER ROGUELITE
            </p>
            <h1 className="font-pixel mt-2 text-4xl leading-none text-[#f5efe6] sm:text-6xl">
              DECK<span className="text-rose-500">BOUND</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full border border-white/10 px-4 py-2 text-slate-400">
              seed <span className="font-mono text-slate-300">{run.seed}</span>
            </span>
            <span className="rounded-full border border-amber-200/20 bg-amber-200/5 px-4 py-2 font-bold text-amber-200">
              {run.chips} fichas
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2 text-slate-300">
              {run.deck.length} cartas
            </span>
            <button
              type="button"
              onClick={() => setShowLeaderboard(true)}
              className="rounded-full border border-amber-200/20 bg-amber-200/5 px-4 py-2 font-bold text-amber-200 transition hover:border-amber-200/50 hover:bg-amber-200/10"
            >
              Leaderboard
            </button>
            <button
              type="button"
              onClick={handleNewRun}
              className="rounded-full border border-white/10 px-4 py-2 text-slate-300 transition hover:border-rose-300/40 hover:text-rose-200"
            >
              Nueva run
            </button>
          </div>
        </header>

        <MapStrip run={run} onChoose={handleChooseRoom} />

        {error && !run.currentCombat && (
          <div
            role="alert"
            className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200"
          >
            {error}
          </div>
        )}

        {run.status !== 'active' ? (
          <div className="space-y-5">
            <RunEndScreen run={run} onNewRun={handleNewRun} />
            <SubmitScore run={run} actions={actions} />
          </div>
        ) : run.currentCombat ? (
          <CombatScreen
            run={run}
            combat={run.currentCombat}
            selectedIds={selectedIds}
            onToggleCard={handleToggleCard}
            onPlay={handlePlay}
            onDiscard={handleDiscard}
            onRetreat={handleRetreat}
            error={error}
          />
        ) : run.pendingReward ? (
          <RewardScreen
            rewards={run.pendingReward}
            onClaim={handleClaimReward}
            onSkip={handleSkipReward}
          />
        ) : run.currentEvent ? (
          <EventScreen run={run} onChoose={handleEventOption} onContinue={handleContinueRoom} />
        ) : run.pendingChoice ? (
          <RoomChoice run={run} onChoose={handleChooseRoom} />
        ) : run.shop ? (
          <ShopScreen run={run} onBuy={handleBuy} onContinue={handleContinueRoom} />
        ) : currentRoom.type === 'rest' && run.roomEntered ? (
          <RestScreen run={run} onRest={handleRest} onContinue={handleContinueRoom} />
        ) : (
          <RoomIntro room={currentRoom} onEnter={handleEnterRoom} />
        )}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-amber-100/15 pt-6 text-xs text-slate-500">
          <p>Motor determinístico · Deckbound v{ENGINE_VERSION}</p>
          <div className="flex gap-4">
            <a
              className="text-amber-200/70 hover:text-amber-100"
              href="https://github.com/hearty22/deckbound-engine"
            >
              Motor ↗
            </a>
            <a
              className="text-amber-200/70 hover:text-amber-100"
              href="https://github.com/hearty22/deckbound-docs"
            >
              Docs ↗
            </a>
          </div>
        </footer>
      </div>

      {result && <ResultOverlay result={result} onContinue={() => setResult(null)} />}
      {showLeaderboard && <LeaderboardOverlay onClose={() => setShowLeaderboard(false)} />}
    </main>
  )
}

export default App
