import { useCallback, useRef, useState } from 'react'
import {
  advanceRoom,
  buyShopItem,
  chooseEventOption,
  chooseRoom,
  claimReward,
  createRun,
  double,
  doubleRun,
  ENGINE_VERSION,
  getCurrentRoom,
  hit,
  hitRun,
  mulligan,
  mulliganRun,
  nextRoundRun,
  retreatCombat,
  retreatRun,
  skipReward,
  stand,
  standRun,
  startRoom,
  useRest,
  type CombatState,
  type RunAction,
  type RunState,
} from '@hearty22/deckbound-engine'
import { CombatScreen } from './components/CombatScreen'
import { EventScreen } from './components/EventScreen'
import { LeaderboardOverlay } from './components/LeaderboardOverlay'
import { RestScreen } from './components/RestScreen'
import { ResultOverlay } from './components/ResultOverlay'
import { RewardScreen } from './components/RewardScreen'
import { RoomChoice } from './components/RoomChoice'
import { RoomIntro } from './components/RoomIntro'
import { RunRail } from './components/RunRail'
import { RunSidebar } from './components/RunSidebar'
import { RunEndScreen } from './components/RunEndScreen'
import { ShopScreen } from './components/ShopScreen'
import { SubmitScore } from './components/SubmitScore'
import { randomSeed } from './lib/seed'
import type { CombatResult } from './lib/types'

type MobileTab = 'mesa' | 'mapa' | 'registro'
type TableAction = 'hit' | 'stand' | 'double' | 'mulligan'

interface CombatEnd {
  run: RunState
  combat: CombatState
  result: CombatResult
}

const COMBAT_ACTIONS = { hit, stand, double, mulligan }
const RUN_ACTIONS = { hit: hitRun, stand: standRun, double: doubleRun, mulligan: mulliganRun }
const noop = () => {}

function App() {
  const [run, setRun] = useState<RunState>(() => createRun({ seed: randomSeed() }))
  const [actions, setActions] = useState<RunAction[]>([])
  const [combatEnd, setCombatEnd] = useState<CombatEnd | null>(null)
  const [combatEndReady, setCombatEndReady] = useState(false)
  const [showLeaderboard, setShowLeaderboard] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mobileTab, setMobileTab] = useState<MobileTab>('mesa')
  const [locked, setLocked] = useState(false)
  const combatEndTimer = useRef<number | null>(null)

  const currentRoom = getCurrentRoom(run)

  function clearCombatEndTimer() {
    if (combatEndTimer.current !== null) {
      window.clearTimeout(combatEndTimer.current)
      combatEndTimer.current = null
    }
  }

  function holdCombatEnd(snapshot: CombatEnd, delay: number) {
    clearCombatEndTimer()
    setCombatEnd(snapshot)
    setCombatEndReady(false)
    combatEndTimer.current = window.setTimeout(() => setCombatEndReady(true), delay)
  }

  function handleTableAction(action: TableAction) {
    if (!run.currentCombat) {
      return
    }
    setError(null)
    try {
      const before = run.currentCombat
      const preview = COMBAT_ACTIONS[action](before)
      const next = RUN_ACTIONS[action](run)

      setActions((current) => [...current, { type: action } satisfies RunAction])

      if (!next.currentCombat) {
        const actComplete = next.act > run.act
        const kind: CombatResult['kind'] =
          preview.status === 'lost'
            ? 'lost'
            : preview.status === 'won' || actComplete
              ? 'won'
              : 'retreated'
        holdCombatEnd(
          {
            run,
            combat: preview,
            result: {
              kind,
              enemyName: before.enemy.name,
              reward: kind === 'won' ? before.enemy.rewardChips : 0,
              actComplete,
            },
          },
          2300,
        )
      }

      setRun(next)
      setLocked(true)
      window.setTimeout(() => setLocked(false), action === 'mulligan' ? 450 : 1900)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo jugar la mesa.')
    }
  }

  function handleDeal() {
    if (!run.currentCombat) {
      return
    }
    setError(null)
    try {
      const next = nextRoundRun(run)
      setActions((current) => [...current, { type: 'deal' } satisfies RunAction])
      setRun(next)
      setLocked(true)
      window.setTimeout(() => setLocked(false), 450)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo repartir la siguiente ronda.')
    }
  }

  function handleRetreat() {
    if (!run.currentCombat) {
      return
    }
    setError(null)
    try {
      const before = run.currentCombat
      const preview = retreatCombat(before)
      const next = retreatRun(run)
      setActions((current) => [...current, { type: 'retreat' } satisfies RunAction])
      holdCombatEnd(
        {
          run,
          combat: preview,
          result: {
            kind: next.status === 'lost' ? 'lost' : 'retreated',
            enemyName: before.enemy.name,
            reward: 0,
          },
        },
        700,
      )
      setRun(next)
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
      setMobileTab('mesa')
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

  const finishCombatEnd = useCallback(() => {
    clearCombatEndTimer()
    setCombatEnd(null)
    setCombatEndReady(false)
  }, [])

  function handleNewRun() {
    clearCombatEndTimer()
    setRun(createRun({ seed: randomSeed() }))
    setActions([])
    setCombatEnd(null)
    setCombatEndReady(false)
    setLocked(false)
    setError(null)
    setMobileTab('mesa')
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0d10] px-2 py-3 text-[#f5efe6] sm:px-4 sm:py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(190,30,45,0.22),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(20,120,90,0.16),transparent_45%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-[1500px] flex-col gap-3 pb-20 lg:pb-0">
        <header className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-amber-100/15 pb-2">
          <div className="flex items-baseline gap-2">
            <p className="font-pixel text-[7px] tracking-[0.3em] text-amber-200/60">
              BLACKJACK ROGUELITE
            </p>
            <h1 className="font-pixel py-0.5 text-2xl leading-tight text-[#f5efe6] sm:text-3xl">
              DECK<span className="text-rose-500">BOUND</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1 text-[10px] text-slate-400">
            <span className="hidden max-w-[11rem] items-center gap-1 truncate rounded-full border border-white/10 px-2 py-0.5 sm:inline-flex">
              seed <span className="truncate font-mono text-slate-300">{run.seed}</span>
            </span>
            <span className="rounded-full border border-amber-200/20 bg-amber-200/5 px-2 py-0.5 font-bold text-amber-200">
              {run.chips} fichas
            </span>
            <span className="rounded-full border border-white/10 px-2 py-0.5">
              {run.deck.length} cartas
            </span>
            <span className="rounded-full border border-white/10 px-2 py-0.5">
              Acto {run.act} · P{(currentRoom.row ?? 0) + 1}
            </span>
          </div>

          <div className="ml-auto flex items-center gap-1 text-[10px]">
            <button
              type="button"
              onClick={() => setShowLeaderboard(true)}
              className="rounded-full border border-amber-200/20 bg-amber-200/5 px-2.5 py-1 font-bold text-amber-200 transition hover:border-amber-200/50 hover:bg-amber-200/10"
            >
              Leaderboard
            </button>
            <button
              type="button"
              onClick={handleNewRun}
              className="rounded-full border border-white/10 px-2.5 py-1 text-slate-300 transition hover:border-rose-300/40 hover:text-rose-200"
            >
              Nueva run
            </button>
          </div>
        </header>

        <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[230px_minmax(0,1fr)_280px] xl:grid-cols-[250px_minmax(0,1fr)_300px]">
          <aside
            className={`${mobileTab === 'mapa' ? 'block' : 'hidden'} min-w-0 lg:sticky lg:top-3 lg:block lg:self-start`}
          >
            <RunRail run={run} onChoose={handleChooseRoom} />
          </aside>

          <section className={`${mobileTab === 'mesa' ? 'block' : 'hidden'} min-w-0 lg:block`}>
            {error && !run.currentCombat && (
              <div
                role="alert"
                className="mb-3 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs text-rose-200"
              >
                {error}
              </div>
            )}

            {combatEnd ? (
              <>
                <CombatScreen
                  run={combatEnd.run}
                  combat={combatEnd.combat}
                  onHit={noop}
                  onStand={noop}
                  onDouble={noop}
                  onMulligan={noop}
                  onDeal={noop}
                  onRetreat={noop}
                  error={null}
                  locked
                  resolving
                />
                {combatEndReady && (
                  <ResultOverlay result={combatEnd.result} onContinue={finishCombatEnd} />
                )}
              </>
            ) : run.status !== 'active' ? (
              <div className="space-y-3">
                <RunEndScreen run={run} onNewRun={handleNewRun} />
                <SubmitScore run={run} actions={actions} />
              </div>
            ) : run.currentCombat ? (
              <CombatScreen
                run={run}
                combat={run.currentCombat}
                onHit={() => handleTableAction('hit')}
                onStand={() => handleTableAction('stand')}
                onDouble={() => handleTableAction('double')}
                onMulligan={() => handleTableAction('mulligan')}
                onDeal={handleDeal}
                onRetreat={handleRetreat}
                error={error}
                locked={locked}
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
          </section>

          <aside
            className={`${mobileTab === 'registro' ? 'block' : 'hidden'} min-w-0 lg:sticky lg:top-3 lg:block lg:self-start`}
          >
            <RunSidebar run={run} />
          </aside>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-amber-100/15 pt-2 text-[10px] text-slate-500">
          <p>Motor determinístico · Deckbound v{ENGINE_VERSION}</p>
          <div className="flex gap-3">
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

        <nav
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-[#0b0d10]/95 px-1 pb-1 backdrop-blur lg:hidden"
          aria-label="Navegación del juego"
        >
          {(['mesa', 'mapa', 'registro'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMobileTab(tab)}
              aria-current={mobileTab === tab ? 'page' : undefined}
              className={`rounded-md px-2 py-2 font-pixel text-[9px] tracking-[0.2em] transition ${
                mobileTab === tab
                  ? 'bg-amber-300/10 text-amber-200'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab === 'mesa' ? 'MESA' : tab === 'mapa' ? 'MAPA' : 'REGISTRO'}
            </button>
          ))}
        </nav>
      </div>

      {showLeaderboard && <LeaderboardOverlay onClose={() => setShowLeaderboard(false)} />}
    </main>
  )
}

export default App
