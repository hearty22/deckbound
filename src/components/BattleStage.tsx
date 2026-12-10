import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  BOSS_MODIFIERS,
  SUIT_SYMBOLS,
  type BossModifierId,
  type CombatState,
  type RunState,
} from '@hearty22/deckbound-engine'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

import { arenaTheme, phaseTheme, type ArenaTheme } from './battle/themes'
import { cardsLabel, SUIT_COLORS, SUIT_NAMES } from '../lib/labels'

type Animation = 'attack' | 'hit' | 'phase' | 'defeat' | null

function CameraRig() {
  const { camera } = useThree()

  useEffect(() => {
    camera.lookAt(0.15, 1, -1.15)
  }, [camera])

  return null
}

function useIdle(ref: React.RefObject<THREE.Group | null>, offset: number) {
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.position.y = Math.sin(t * 1.6 + offset) * 0.025
    ref.current.rotation.z = Math.sin(t * 0.9 + offset) * 0.01
  })
}

function PlayerModel({ animation }: { animation: Animation }) {
  const ref = useRef<THREE.Group>(null)
  useIdle(ref, 0)

  useFrame(() => {
    if (!ref.current) return
    const attacking = animation === 'attack'
    const hit = animation === 'hit'
    const defeated = animation === 'defeat'
    const targetZ = attacking ? 0.25 : 0.95
    const targetX = hit ? -0.42 : -0.45
    ref.current.position.z += (targetZ - ref.current.position.z) * 0.18
    ref.current.position.x += (targetX - ref.current.position.x) * 0.2
    ref.current.rotation.y +=
      ((defeated ? Math.PI - 0.1 : Math.PI - 0.45) - ref.current.rotation.y) * 0.1
    ref.current.rotation.z += ((defeated ? -1.35 : 0) - ref.current.rotation.z) * 0.08
    ref.current.rotation.x += ((defeated ? 0.25 : 0) - ref.current.rotation.x) * 0.08
  })

  const flash = animation === 'hit'
  const coat = flash ? '#991b1b' : '#3f2a1d'
  const shirt = flash ? '#dc2626' : '#e7d8bd'
  const skin = flash ? '#fca5a5' : '#f1e3c8'

  return (
    <group ref={ref} position={[-0.45, 0, 0.95]} rotation={[0, Math.PI - 0.45, 0]} scale={1.18}>
      <mesh position={[-0.17, 0.32, 0]}>
        <boxGeometry args={[0.18, 0.64, 0.22]} />
        <meshStandardMaterial color="#2b2118" roughness={0.8} />
      </mesh>
      <mesh position={[0.17, 0.32, 0]}>
        <boxGeometry args={[0.18, 0.64, 0.22]} />
        <meshStandardMaterial color="#2b2118" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.98, 0]}>
        <boxGeometry args={[0.64, 0.9, 0.34]} />
        <meshStandardMaterial color={coat} roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.94, -0.2]}>
        <boxGeometry args={[0.5, 0.78, 0.08]} />
        <meshStandardMaterial color={flash ? '#7f1d1d' : '#2b2118'} roughness={0.75} />
      </mesh>
      <mesh position={[0, 1.03, 0.19]}>
        <boxGeometry args={[0.24, 0.56, 0.02]} />
        <meshStandardMaterial color={shirt} roughness={0.7} />
      </mesh>
      <mesh position={[-0.4, 1.02, 0]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.16, 0.68, 0.18]} />
        <meshStandardMaterial color={coat} roughness={0.7} />
      </mesh>
      <mesh position={[0.4, 1.02, 0]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.16, 0.68, 0.18]} />
        <meshStandardMaterial color={coat} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.58, 0]}>
        <sphereGeometry args={[0.26, 24, 24]} />
        <meshStandardMaterial color={skin} roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.82, 0]}>
        <cylinderGeometry args={[0.32, 0.38, 0.11, 24]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.2, 0.26, 0.08, 24]} />
        <meshStandardMaterial color="#7f1d1d" roughness={0.55} />
      </mesh>
      <mesh position={[0.48, 0.86, 0.1]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.17, 0.26, 0.02]} />
        <meshStandardMaterial color="#f5efe6" />
      </mesh>
      <mesh position={[0.56, 0.92, 0.12]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.17, 0.26, 0.02]} />
        <meshStandardMaterial color="#e11d48" />
      </mesh>
      <mesh position={[0, 0.98, -0.36]} rotation={[0, 0, 0.05]}>
        <boxGeometry args={[0.34, 0.42, 0.03]} />
        <meshStandardMaterial color={flash ? '#7f1d1d' : '#24160f'} roughness={0.8} />
      </mesh>
    </group>
  )
}

function BossModel({
  archetype,
  animation,
  phase,
  accent,
}: {
  archetype?: string
  animation: Animation
  phase: number
  accent: string
}) {
  const ref = useRef<THREE.Group>(null)
  useIdle(ref, 2)

  useFrame(() => {
    if (!ref.current) return
    const attacking = animation === 'attack'
    const hit = animation === 'hit'
    const defeated = animation === 'defeat'
    const targetZ = attacking ? -1.1 : -1.95
    const targetX = hit ? 0.64 : 0.55
    ref.current.position.z += (targetZ - ref.current.position.z) * 0.16
    ref.current.position.x += (targetX - ref.current.position.x) * 0.18
    ref.current.rotation.z += ((defeated ? 1.35 : 0) - ref.current.rotation.z) * 0.08
    ref.current.rotation.x += ((defeated ? -0.3 : 0) - ref.current.rotation.x) * 0.08
    const targetScale = defeated ? 1.1 : 1.4 + (phase - 1) * 0.06
    const targetRotationY = attacking ? -0.45 : -0.33
    ref.current.rotation.y += (targetRotationY - ref.current.rotation.y) * 0.12
    ref.current.scale.x += (targetScale - ref.current.scale.x) * 0.08
    ref.current.scale.y += (targetScale - ref.current.scale.y) * 0.08
    ref.current.scale.z += (targetScale - ref.current.scale.z) * 0.08
  })

  const flash = animation === 'hit'
  const body = flash ? '#f43f5e' : '#7f1d1d'
  const dark = flash ? '#991b1b' : '#2a1016'
  const glow = animation === 'phase' || phase >= 3 ? '#fbbf24' : accent

  return (
    <group ref={ref} position={[0.55, 0, -1.95]} rotation={[0, -0.33, 0]} scale={1.4}>
      <mesh position={[-0.22, 0.34, 0]}>
        <boxGeometry args={[0.22, 0.68, 0.26]} />
        <meshStandardMaterial color={dark} roughness={0.8} />
      </mesh>
      <mesh position={[0.22, 0.34, 0]}>
        <boxGeometry args={[0.22, 0.68, 0.26]} />
        <meshStandardMaterial color={dark} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.03, 0]}>
        <boxGeometry args={[0.78, 1.02, 0.42]} />
        <meshStandardMaterial
          color={body}
          emissive="#450a0a"
          emissiveIntensity={0.25}
          roughness={0.55}
        />
      </mesh>
      <mesh position={[0, 1.16, -0.28]}>
        <boxGeometry args={[0.92, 0.9, 0.08]} />
        <meshStandardMaterial color={flash ? '#7f1d1d' : '#450a0a'} roughness={0.75} />
      </mesh>
      <mesh position={[-0.55, 1.08, 0]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.2, 0.8, 0.22]} />
        <meshStandardMaterial color={body} roughness={0.7} />
      </mesh>
      <mesh position={[0.55, 1.08, 0]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.2, 0.8, 0.22]} />
        <meshStandardMaterial color={body} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.76, 0]}>
        <boxGeometry args={[0.52, 0.44, 0.38]} />
        <meshStandardMaterial
          color={body}
          emissive="#450a0a"
          emissiveIntensity={0.3}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[-0.13, 1.8, 0.2]}>
        <boxGeometry args={[0.09, 0.07, 0.02]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0.13, 1.8, 0.2]}>
        <boxGeometry args={[0.09, 0.07, 0.02]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0, 2.02, 0]}>
        <boxGeometry args={[0.66, 0.1, 0.44]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={0.5} />
      </mesh>

      {archetype === 'auditor' && (
        <mesh position={[0.42, 0.82, 0.3]} rotation={[0, 0, -0.12]}>
          <boxGeometry args={[0.32, 0.42, 0.03]} />
          <meshStandardMaterial color="#e7d8bd" />
        </mesh>
      )}
      {archetype === 'dealer' && (
        <>
          <mesh position={[0.46, 0.9, 0.34]} rotation={[0, 0, -0.35]}>
            <boxGeometry args={[0.24, 0.36, 0.02]} />
            <meshStandardMaterial color="#f5efe6" />
          </mesh>
          <mesh position={[0.58, 1.0, 0.36]} rotation={[0, 0, 0.2]}>
            <boxGeometry args={[0.24, 0.36, 0.02]} />
            <meshStandardMaterial color="#e11d48" />
          </mesh>
        </>
      )}
      {archetype === 'landlord' && (
        <mesh position={[0.52, 0.6, 0.32]}>
          <torusGeometry args={[0.12, 0.03, 12, 24]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
        </mesh>
      )}
      {archetype === 'collector' && (
        <>
          <mesh position={[0.5, 1.05, 0.32]}>
            <cylinderGeometry args={[0.14, 0.14, 0.03, 24]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0.46, 0.78, 0.34]}>
            <cylinderGeometry args={[0.1, 0.1, 0.03, 24]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.7} roughness={0.25} />
          </mesh>
        </>
      )}
      {archetype === 'consultant' && (
        <mesh position={[0.52, 0.58, 0.26]}>
          <boxGeometry args={[0.38, 0.26, 0.14]} />
          <meshStandardMaterial color="#3f2a1d" roughness={0.6} />
        </mesh>
      )}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.6, 0.68, 48]} />
        <meshBasicMaterial color={glow} transparent opacity={phase >= 2 ? 0.45 : 0.2} />
      </mesh>
    </group>
  )
}

function OfficeProps({ accent }: { accent: string }) {
  return (
    <>
      <mesh position={[-2.15, 0.32, -1.9]}>
        <boxGeometry args={[1.4, 0.12, 0.7]} />
        <meshStandardMaterial color="#3a404a" roughness={0.8} />
      </mesh>
      <mesh position={[-2.15, 0.7, -2.15]}>
        <boxGeometry args={[0.5, 0.35, 0.05]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[2.2, 0.32, -2.2]}>
        <boxGeometry args={[1.2, 0.12, 0.7]} />
        <meshStandardMaterial color="#3a404a" roughness={0.8} />
      </mesh>
      <mesh position={[2.2, 0.7, -2.4]}>
        <boxGeometry args={[0.5, 0.35, 0.05]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.5} />
      </mesh>
    </>
  )
}

function CasinoProps({ accent }: { accent: string }) {
  return (
    <>
      <mesh position={[-2.25, 0.55, -2.15]}>
        <boxGeometry args={[0.6, 1.1, 0.55]} />
        <meshStandardMaterial color="#3b0d17" roughness={0.6} />
      </mesh>
      <mesh position={[-2.25, 1.12, -2.15]}>
        <boxGeometry args={[0.55, 0.25, 0.5]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[2.3, 0.55, -2.3]}>
        <boxGeometry args={[0.6, 1.1, 0.55]} />
        <meshStandardMaterial color="#3b0d17" roughness={0.6} />
      </mesh>
      <mesh position={[2.3, 1.12, -2.3]}>
        <boxGeometry args={[0.55, 0.25, 0.5]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
      </mesh>
    </>
  )
}

function ServerProps({ accent }: { accent: string }) {
  return (
    <>
      {[-2.25, -1.85, 2.0, 2.4].map((x) => (
        <mesh key={x} position={[x, 0.95, -2.3]}>
          <boxGeometry args={[0.35, 1.9, 0.6]} />
          <meshStandardMaterial color="#0f172a" roughness={0.7} />
        </mesh>
      ))}
      {[-2.25, -1.85, 2.0, 2.4].map((x) => (
        <mesh key={`light-${x}`} position={[x, 0.7, -1.99]}>
          <boxGeometry args={[0.18, 0.06, 0.02]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.2} />
        </mesh>
      ))}
    </>
  )
}

function VaultProps({ accent }: { accent: string }) {
  return (
    <>
      <mesh position={[0, 1.35, -3.2]}>
        <cylinderGeometry args={[0.85, 0.85, 0.35, 32]} />
        <meshStandardMaterial color="#2b2b2b" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.35, -3.0]}>
        <torusGeometry args={[0.45, 0.07, 12, 32]} />
        <meshStandardMaterial color={accent} metalness={0.7} roughness={0.3} />
      </mesh>
      {[-1.9, 1.9].map((x) => (
        <mesh key={x} position={[x, 0.18, -2.1]}>
          <boxGeometry args={[0.7, 0.3, 0.4]} />
          <meshStandardMaterial color={accent} metalness={0.7} roughness={0.25} />
        </mesh>
      ))}
    </>
  )
}

function BoardroomProps({ accent }: { accent: string }) {
  return (
    <>
      <mesh position={[0, 0.4, -2.9]}>
        <boxGeometry args={[2.8, 0.15, 0.8]} />
        <meshStandardMaterial color="#3f2a1d" roughness={0.6} />
      </mesh>
      {[-1.0, 0, 1.0].map((x) => (
        <mesh key={x} position={[x, 0.22, -2.9]}>
          <boxGeometry args={[0.35, 0.45, 0.35]} />
          <meshStandardMaterial color="#1f2937" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 1.6, -3.4]}>
        <planeGeometry args={[3.6, 1.6]} />
        <meshBasicMaterial color={accent} transparent opacity={0.12} />
      </mesh>
    </>
  )
}

function RooftopProps({ accent }: { accent: string }) {
  return (
    <>
      {[-2.6, -1.7, 1.8, 2.7].map((x, index) => (
        <mesh key={x} position={[x, 0.6 + index * 0.25, -3.1]}>
          <boxGeometry args={[0.6, 1.2 + index * 0.5, 0.6]} />
          <meshStandardMaterial color="#1f2937" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 1.5, -2.9]}>
        <boxGeometry args={[1.4, 0.12, 0.12]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.7} />
      </mesh>
    </>
  )
}

function AuditProps({ accent }: { accent: string }) {
  return (
    <>
      {[-2.3, 2.3].map((x) => (
        <mesh key={x} position={[x, 0.8, -2.5]}>
          <boxGeometry args={[0.7, 1.6, 0.6]} />
          <meshStandardMaterial color="#262626" roughness={0.8} />
        </mesh>
      ))}
      {[-2.3, 2.3].map((x) => (
        <mesh key={`paper-${x}`} position={[x + 0.15, 1.2, -2.15]}>
          <boxGeometry args={[0.25, 0.3, 0.02]} />
          <meshStandardMaterial color={accent} />
        </mesh>
      ))}
    </>
  )
}

function ArenaProps({ theme }: { theme: ArenaTheme }) {
  switch (theme.props) {
    case 'office':
      return <OfficeProps accent={theme.accent} />
    case 'casino':
      return <CasinoProps accent={theme.accent} />
    case 'server':
      return <ServerProps accent={theme.accent} />
    case 'vault':
      return <VaultProps accent={theme.accent} />
    case 'boardroom':
      return <BoardroomProps accent={theme.accent} />
    case 'rooftop':
      return <RooftopProps accent={theme.accent} />
    case 'audit':
      return <AuditProps accent={theme.accent} />
  }
}

function Arena({ theme }: { theme: ArenaTheme }) {
  return (
    <>
      <fog attach="fog" args={[theme.fog, 5, 11]} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[2.5, 5, 3]} intensity={2.4} color={theme.light} />
      <pointLight position={[-2, 1.6, 2]} intensity={20} color={theme.accent} distance={6} />
      <pointLight position={[2, 1.2, 1]} intensity={12} color={theme.light} distance={5} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[3.2, 64]} />
        <meshStandardMaterial color={theme.floor} roughness={0.88} metalness={0.12} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <ringGeometry args={[2.05, 2.12, 64]} />
        <meshStandardMaterial
          color={theme.floorAccent}
          emissive={theme.floorAccent}
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
        <ringGeometry args={[2.75, 2.78, 64]} />
        <meshStandardMaterial color={theme.floorAccent} transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.45, 0.012, 0.95]}>
        <circleGeometry args={[0.55, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.55, 0.012, -1.95]}>
        <circleGeometry args={[0.7, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.4} />
      </mesh>
      <ArenaProps theme={theme} />
    </>
  )
}

function useAnimation(combat: CombatState) {
  const [playerAnimation, setPlayerAnimation] = useState<Animation>(null)
  const [bossAnimation, setBossAnimation] = useState<Animation>(null)
  const [damage, setDamage] = useState<{ value: number; key: number } | null>(null)
  const seen = useRef(0)

  useEffect(() => {
    const fresh = combat.events.slice(seen.current)
    seen.current = combat.events.length
    if (fresh.length === 0) return

    const timers: number[] = []
    const later = (delay: number, callback: () => void) => {
      timers.push(window.setTimeout(callback, delay))
    }

    const wonRound = fresh.find((event) => event.type === 'round-won')
    const enemy = fresh.find((event) => event.type === 'enemy-attacked')
    const busted = fresh.some((event) => event.type === 'player-busted')
    const phase = fresh.find((event) => event.type === 'boss-phase')
    const won = fresh.some((event) => event.type === 'combat-won')
    const lost = fresh.some((event) => event.type === 'combat-lost')

    if (wonRound && wonRound.type === 'round-won') {
      setPlayerAnimation('attack')
      setBossAnimation('hit')
      setDamage({ value: wonRound.score.damage, key: Date.now() })
      later(720, () => {
        setPlayerAnimation(null)
        setBossAnimation(null)
      })
    }

    if (enemy) {
      later(wonRound ? 900 : 0, () => {
        setPlayerAnimation('hit')
        setBossAnimation('attack')
      })
      later(wonRound ? 1650 : 760, () => {
        setPlayerAnimation(null)
        setBossAnimation(null)
      })
    } else if (busted) {
      setPlayerAnimation('hit')
      later(760, () => setPlayerAnimation(null))
    }

    if (phase) {
      later(wonRound ? 1700 : 0, () => setBossAnimation('phase'))
      later(wonRound ? 2400 : 900, () => setBossAnimation(null))
    }

    if (won) {
      later(wonRound ? 1100 : 0, () => {
        setPlayerAnimation(null)
        setBossAnimation('defeat')
      })
      later(2300, () => setBossAnimation(null))
    }

    if (lost) {
      later(wonRound ? 1100 : 0, () => {
        setPlayerAnimation('defeat')
        setBossAnimation(null)
      })
      later(2300, () => setPlayerAnimation(null))
    }

    later(950, () => setDamage(null))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [combat.events.length])

  return { playerAnimation, bossAnimation, damage }
}

function hpPercent(combat: CombatState): number {
  return Math.max(0, Math.min(100, (combat.enemyHp / combat.enemy.maxHp) * 100))
}

export function BattleStage({ run, combat }: { run: RunState; combat: CombatState }) {
  const [webgl] = useState(() => {
    if (typeof document === 'undefined') return false
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  })
  const [contextLost, setContextLost] = useState(false)
  const [canvasKey, setCanvasKey] = useState(0)
  const { playerAnimation, bossAnimation, damage } = useAnimation(combat)
  const theme = useMemo(
    () => phaseTheme(arenaTheme(run.act, combat.enemy.archetype), combat.phase),
    [run.act, combat.enemy.archetype, combat.phase],
  )
  const modifiers = combat.modifiers.map((id) => BOSS_MODIFIERS[id as BossModifierId])

  function handleCreated({ gl }: { gl: THREE.WebGLRenderer }) {
    const canvas = gl.domElement
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault()
      setContextLost(true)
    })
    canvas.addEventListener('webglcontextrestored', () => {
      setContextLost(false)
      setCanvasKey((key) => key + 1)
    })
  }

  return (
    <section className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
      <div className="grid gap-2 p-3 sm:grid-cols-2">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-pixel text-[9px] tracking-[0.2em] text-amber-200/70">
              VOS · ACTO {run.act}
            </p>
            <span className="text-[10px] text-slate-400">VIDA · MAZO {combat.deck.length}/24</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full border border-white/10 bg-black/50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-300 transition-all duration-500"
              style={{ width: `${Math.max(0, Math.min(100, (combat.deck.length / 24) * 100))}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center gap-1">
            <span className="text-[9px] uppercase tracking-wider text-slate-500">
              Armadura {combat.armor}/5
            </span>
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
            <div className="flex shrink-0 items-baseline gap-2">
              <span className="text-[10px] font-bold text-rose-200">
                {combat.enemyHp}/{combat.enemy.maxHp}
              </span>
              <span className="font-pixel text-[8px] tracking-wider text-rose-300">
                FASE {combat.phase}
              </span>
            </div>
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

      <div className={`relative ${playerAnimation === 'hit' ? 'stage-hit' : ''}`}>
        {webgl ? (
          <Canvas
            key={canvasKey}
            dpr={[1, 1.25]}
            camera={{ position: [1.5, 2, 4.25], fov: 39 }}
            gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
            className="h-[250px] w-full sm:h-[320px]"
            onCreated={handleCreated}
          >
            <CameraRig />
            <Arena theme={theme} />
            <PlayerModel animation={playerAnimation} />
            <BossModel
              archetype={combat.enemy.archetype}
              animation={bossAnimation}
              phase={combat.phase}
              accent={theme.accent}
            />
          </Canvas>
        ) : (
          <div className="flex h-[250px] items-center justify-center text-5xl text-rose-300/70 sm:h-[320px]">
            {SUIT_SYMBOLS[combat.enemy.weakSuit]}
          </div>
        )}

        {contextLost && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0b0d10]/90 px-4 text-center">
            <p className="text-sm font-bold text-slate-200">El render 3D se pausó</p>
            <p className="text-[11px] text-slate-400">
              El combate sigue funcionando. Podés reintentar la escena.
            </p>
            <button
              type="button"
              onClick={() => {
                setContextLost(false)
                setCanvasKey((key) => key + 1)
              }}
              className="mt-1 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-amber-200"
            >
              Reintentar 3D
            </button>
          </div>
        )}

        {damage && (
          <span
            key={damage.key}
            className="damage-float pointer-events-none absolute left-[58%] top-[32%] text-4xl font-black text-rose-300 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]"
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
        <span className="ml-auto hidden text-slate-600 sm:inline">{theme.name}</span>
      </div>
    </section>
  )
}
