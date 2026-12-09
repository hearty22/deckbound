import { Canvas, useFrame } from '@react-three/fiber'
import {
  BOSS_MODIFIERS,
  SUIT_SYMBOLS,
  type BossModifierId,
  type CombatEvent,
  type RunState,
  type CombatState,
} from '@hearty22/deckbound-engine'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

import { cardsLabel, SUIT_COLORS, SUIT_NAMES } from '../lib/labels'

type Animation = 'attack' | 'hit' | 'phase' | null

function useIdle(ref: React.RefObject<THREE.Group | null>, phase: number) {
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.position.y = Math.sin(t * 1.7 + phase) * 0.035
    ref.current.rotation.z = Math.sin(t * 1.1 + phase) * 0.012
  })
}

function PlayerModel({ animation }: { animation: Animation }) {
  const ref = useRef<THREE.Group>(null)
  useIdle(ref, 0)

  useFrame(() => {
    if (!ref.current) return
    const targetX = animation === 'attack' ? -0.64 : -0.98
    const targetRot = animation === 'hit' ? Math.sin(Date.now() / 28) * 0.08 : 0
    ref.current.position.x += (targetX - ref.current.position.x) * 0.18
    ref.current.rotation.y = targetRot
  })

  return (
    <group ref={ref} position={[-0.98, -0.9, 0]} rotation={[0, 0.25, 0]} scale={1.05}>
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[0.56, 0.8, 0.32]} />
        <meshStandardMaterial color={animation === 'hit' ? '#7f1d1d' : '#e7d8bd'} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.72, 0.18]}>
        <boxGeometry args={[0.42, 0.5, 0.04]} />
        <meshStandardMaterial color="#3f2a1d" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.4, 0]}>
        <sphereGeometry args={[0.25, 24, 24]} />
        <meshStandardMaterial color={animation === 'hit' ? '#7f1d1d' : '#f1e3c8'} roughness={0.6} />
      </mesh>
      <mesh position={[-0.08, 1.44, 0.2]}>
        <boxGeometry args={[0.05, 0.04, 0.02]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[0.08, 1.44, 0.2]}>
        <boxGeometry args={[0.05, 0.04, 0.02]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[0, 1.64, 0]}>
        <cylinderGeometry args={[0.3, 0.36, 0.1, 24]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.5} />
      </mesh>
      <mesh position={[-0.4, 0.86, 0]} rotation={[0, 0, -0.28]}>
        <boxGeometry args={[0.14, 0.6, 0.16]} />
        <meshStandardMaterial color="#d8c7a6" roughness={0.7} />
      </mesh>
      <mesh position={[0.4, 0.86, 0]} rotation={[0, 0, 0.28]}>
        <boxGeometry args={[0.14, 0.6, 0.16]} />
        <meshStandardMaterial color="#d8c7a6" roughness={0.7} />
      </mesh>
      <mesh position={[-0.15, 0.27, 0]}>
        <boxGeometry args={[0.16, 0.55, 0.2]} />
        <meshStandardMaterial color="#2b2118" roughness={0.8} />
      </mesh>
      <mesh position={[0.15, 0.27, 0]}>
        <boxGeometry args={[0.16, 0.55, 0.2]} />
        <meshStandardMaterial color="#2b2118" roughness={0.8} />
      </mesh>
      <mesh position={[0.22, 0.58, 0.28]} rotation={[0.3, 0, -0.35]}>
        <boxGeometry args={[0.17, 0.26, 0.02]} />
        <meshStandardMaterial color="#f5efe6" />
      </mesh>
      <mesh position={[0.34, 0.63, 0.3]} rotation={[0.3, 0, 0.15]}>
        <boxGeometry args={[0.17, 0.26, 0.02]} />
        <meshStandardMaterial color="#e11d48" />
      </mesh>
    </group>
  )
}

function BossModel({
  archetype,
  animation,
  phase,
}: {
  archetype?: string
  animation: Animation
  phase: number
}) {
  const ref = useRef<THREE.Group>(null)
  useIdle(ref, 2)

  useFrame(() => {
    if (!ref.current) return
    const targetX = animation === 'attack' ? 0.62 : 0.98
    const targetRot = animation === 'hit' ? Math.sin(Date.now() / 24) * 0.12 : -0.25
    ref.current.position.x += (targetX - ref.current.position.x) * 0.16
    ref.current.rotation.y = targetRot
  })

  const scale = 1.05 + (phase - 1) * 0.06
  const body = animation === 'hit' ? '#f43f5e' : '#7f1d1d'
  const accent = phase >= 3 ? '#fbbf24' : phase === 2 ? '#fb7185' : '#be123c'

  return (
    <group ref={ref} position={[0.98, -0.9, 0]} rotation={[0, -0.25, 0]} scale={scale}>
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.7, 0.95, 0.4]} />
        <meshStandardMaterial
          color={body}
          emissive="#450a0a"
          emissiveIntensity={0.25}
          roughness={0.55}
        />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.46, 0.4, 0.34]} />
        <meshStandardMaterial
          color={body}
          emissive="#450a0a"
          emissiveIntensity={0.25}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[-0.11, 1.54, 0.19]}>
        <boxGeometry args={[0.07, 0.06, 0.02]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.11, 1.54, 0.19]}>
        <boxGeometry args={[0.07, 0.06, 0.02]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 1.74, 0]}>
        <boxGeometry args={[0.56, 0.09, 0.38]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-0.5, 0.9, 0]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.16, 0.66, 0.18]} />
        <meshStandardMaterial color={body} roughness={0.7} />
      </mesh>
      <mesh position={[0.5, 0.9, 0]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.16, 0.66, 0.18]} />
        <meshStandardMaterial color={body} roughness={0.7} />
      </mesh>
      <mesh position={[-0.19, 0.27, 0]}>
        <boxGeometry args={[0.18, 0.55, 0.22]} />
        <meshStandardMaterial color="#2a1016" roughness={0.8} />
      </mesh>
      <mesh position={[0.19, 0.27, 0]}>
        <boxGeometry args={[0.18, 0.55, 0.22]} />
        <meshStandardMaterial color="#2a1016" roughness={0.8} />
      </mesh>

      {archetype === 'auditor' && (
        <mesh position={[0.34, 0.75, 0.24]} rotation={[0, 0, -0.12]}>
          <boxGeometry args={[0.28, 0.36, 0.03]} />
          <meshStandardMaterial color="#e7d8bd" />
        </mesh>
      )}
      {archetype === 'dealer' && (
        <>
          <mesh position={[0.38, 0.8, 0.26]} rotation={[0, 0, -0.3]}>
            <boxGeometry args={[0.2, 0.3, 0.02]} />
            <meshStandardMaterial color="#f5efe6" />
          </mesh>
          <mesh position={[0.47, 0.88, 0.28]} rotation={[0, 0, 0.2]}>
            <boxGeometry args={[0.2, 0.3, 0.02]} />
            <meshStandardMaterial color="#e11d48" />
          </mesh>
        </>
      )}
      {archetype === 'landlord' && (
        <mesh position={[0.42, 0.52, 0.26]}>
          <torusGeometry args={[0.1, 0.025, 12, 24]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.4} />
        </mesh>
      )}
      {archetype === 'collector' && (
        <>
          <mesh position={[0.4, 0.95, 0.26]}>
            <cylinderGeometry args={[0.12, 0.12, 0.03, 24]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0.38, 0.72, 0.28]}>
            <cylinderGeometry args={[0.09, 0.09, 0.03, 24]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.7} roughness={0.25} />
          </mesh>
        </>
      )}
      {archetype === 'consultant' && (
        <mesh position={[0.42, 0.5, 0.22]}>
          <boxGeometry args={[0.32, 0.22, 0.12]} />
          <meshStandardMaterial color="#3f2a1d" roughness={0.6} />
        </mesh>
      )}
    </group>
  )
}

function TableScene({
  archetype,
  animation,
  phase,
}: {
  archetype?: string
  animation: Animation
  phase: number
}) {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 4, 3]} intensity={3} color="#ffe2b8" />
      <pointLight position={[-2, 1.5, 2]} intensity={18} color="#be123c" distance={5} />
      <pointLight position={[2, 1.6, 2]} intensity={12} color="#fb7185" distance={5} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]}>
        <circleGeometry args={[2.4, 64]} />
        <meshStandardMaterial color="#11161d" roughness={0.9} metalness={0.15} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.89, 0]}>
        <ringGeometry args={[1.65, 1.69, 64]} />
        <meshStandardMaterial color="#b45309" emissive="#b45309" emissiveIntensity={0.3} />
      </mesh>
      <PlayerModel animation={animation} />
      <BossModel archetype={archetype} animation={animation} phase={phase} />
    </>
  )
}

function useAnimation(combat: CombatState) {
  const [animation, setAnimation] = useState<Animation>(null)
  const [damage, setDamage] = useState<{ value: number; key: number } | null>(null)

  useEffect(() => {
    const last = combat.events.at(-1) as CombatEvent | undefined
    if (!last) return

    if (last.type === 'hand-played') {
      setAnimation('attack')
      setDamage({ value: last.score.damage, key: Date.now() })
    } else if (last.type === 'enemy-attacked') {
      setAnimation('hit')
    } else if (last.type === 'boss-phase') {
      setAnimation('phase')
    } else {
      return
    }

    const timer = window.setTimeout(() => setAnimation(null), 450)
    const damageTimer = window.setTimeout(() => setDamage(null), 700)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(damageTimer)
    }
  }, [combat.events.length])

  return { animation, damage }
}

function hpPercent(combat: CombatState): number {
  return Math.max(0, Math.min(100, (combat.enemyHp / combat.enemy.maxHp) * 100))
}

function phaseLabel(combat: CombatState): string {
  if (combat.phase === 1) return 'FASE 1'
  return `FASE ${combat.phase}`
}

export function BattleStage({ run, combat }: { run: RunState; combat: CombatState }) {
  const [webgl] = useState(() => {
    if (typeof document === 'undefined') return false
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  })
  const { animation, damage } = useAnimation(combat)
  const modifiers = combat.modifiers.map((id) => BOSS_MODIFIERS[id as BossModifierId])

  return (
    <section className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
      <div className="grid gap-2 p-3 sm:grid-cols-2">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-pixel text-[9px] tracking-[0.2em] text-amber-200/70">
              VOS · ACTO {run.act}
            </p>
            <span className="text-[10px] text-slate-500">MAZO {run.deck.length}/24</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full border border-white/10 bg-black/50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-300 transition-all duration-500"
              style={{ width: `${Math.min(100, (run.deck.length / 24) * 100)}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center gap-1">
            <span className="text-[9px] uppercase tracking-wider text-slate-500">Armadura</span>
            {combat.armor > 0 ? (
              <span className="flex gap-0.5">
                {Array.from({ length: combat.armor }, (_, index) => (
                  <span
                    key={index}
                    className="inline-block h-5 w-3.5 rounded-sm border border-sky-300/50 bg-sky-300/15"
                    title="Carta de armadura"
                  />
                ))}
              </span>
            ) : (
              <span className="text-[10px] text-slate-600">sin cartas</span>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-sm font-black text-paper">{combat.enemy.name}</p>
            <span className="font-pixel text-[8px] tracking-wider text-rose-300">
              {phaseLabel(combat)}
            </span>
          </div>
          <div className="relative mt-1 h-3 overflow-hidden rounded-full border border-white/10 bg-black/50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-700 to-rose-400 transition-all duration-500"
              style={{ width: `${hpPercent(combat)}%` }}
            />
            <span className="absolute inset-y-0 left-[33%] w-px bg-white/30" />
            <span className="absolute inset-y-0 left-[66%] w-px bg-white/30" />
          </div>
          <div className="mt-1 flex flex-wrap gap-1">
            {modifiers.map((modifier) => (
              <span
                key={modifier.id}
                title={modifier.description}
                className="rounded-full border border-rose-300/20 bg-rose-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-rose-200"
              >
                {modifier.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={`relative ${animation === 'hit' ? 'stage-hit' : ''}`}>
        {webgl ? (
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 1.15, 4.8], fov: 36 }}
            gl={{ antialias: true, alpha: true }}
            className="h-[250px] w-full sm:h-[300px]"
          >
            <TableScene
              archetype={combat.enemy.archetype}
              animation={animation}
              phase={combat.phase}
            />
          </Canvas>
        ) : (
          <div className="flex h-[250px] items-center justify-center text-5xl text-rose-300/70 sm:h-[300px]">
            {SUIT_SYMBOLS[combat.enemy.weakSuit]}
          </div>
        )}

        {damage && (
          <span
            key={damage.key}
            className="damage-float pointer-events-none absolute left-[60%] top-2 text-4xl font-black text-rose-300 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]"
          >
            -{damage.value}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 px-3 py-2 text-[10px] text-slate-400">
        <span>
          Debilidad:{' '}
          <span className={SUIT_COLORS[combat.enemy.weakSuit]}>
            {SUIT_NAMES[combat.enemy.weakSuit]} {SUIT_SYMBOLS[combat.enemy.weakSuit]}
          </span>
        </span>
        <span>Ataque: -{cardsLabel(combat.enemy.attack)}</span>
        <span>Recompensa: {combat.enemy.rewardChips} fichas</span>
        {combat.enemyArmor > 0 && (
          <span className="text-sky-300">Armadura enemiga: {combat.enemyArmor}</span>
        )}
      </div>
    </section>
  )
}
