export type ArenaTheme = {
  id: string
  name: string
  floor: string
  floorAccent: string
  fog: string
  light: string
  accent: string
  props: 'office' | 'casino' | 'server' | 'vault' | 'boardroom' | 'rooftop' | 'audit'
}

export const ARENA_THEMES: readonly ArenaTheme[] = [
  {
    id: 'casino',
    name: 'Casino Floor',
    floor: '#0d241a',
    floorAccent: '#d4af37',
    fog: '#07110c',
    light: '#f5d78e',
    accent: '#d4af37',
    props: 'casino',
  },
  {
    id: 'office',
    name: 'Open Office',
    floor: '#1a1f27',
    floorAccent: '#64748b',
    fog: '#0b0d10',
    light: '#cbd5e1',
    accent: '#94a3b8',
    props: 'office',
  },
  {
    id: 'server',
    name: 'Server Room',
    floor: '#071320',
    floorAccent: '#38bdf8',
    fog: '#030712',
    light: '#7dd3fc',
    accent: '#38bdf8',
    props: 'server',
  },
  {
    id: 'vault',
    name: 'The Vault',
    floor: '#1c1610',
    floorAccent: '#f59e0b',
    fog: '#0c0805',
    light: '#fbbf24',
    accent: '#f59e0b',
    props: 'vault',
  },
  {
    id: 'boardroom',
    name: 'Boardroom',
    floor: '#1d1015',
    floorAccent: '#fb7185',
    fog: '#0b0508',
    light: '#fda4af',
    accent: '#fb7185',
    props: 'boardroom',
  },
  {
    id: 'rooftop',
    name: 'Rooftop',
    floor: '#111827',
    floorAccent: '#a78bfa',
    fog: '#070b12',
    light: '#c4b5fd',
    accent: '#a78bfa',
    props: 'rooftop',
  },
  {
    id: 'audit',
    name: 'Audit Floor',
    floor: '#1b1b1b',
    floorAccent: '#f87171',
    fog: '#0a0a0a',
    light: '#fca5a5',
    accent: '#f87171',
    props: 'audit',
  },
]

export function arenaTheme(act: number, archetype?: string): ArenaTheme {
  const archetypeIndex = archetype
    ? ['house', 'auditor', 'dealer', 'landlord', 'collector', 'consultant'].indexOf(archetype)
    : 0
  const index = (act - 1 + Math.max(0, archetypeIndex)) % ARENA_THEMES.length
  return ARENA_THEMES[index]!
}

export function phaseTheme(theme: ArenaTheme, phase: number): ArenaTheme {
  if (phase === 1) {
    return theme
  }
  return {
    ...theme,
    accent: phase >= 3 ? '#ef4444' : '#f59e0b',
    light: phase >= 3 ? '#fca5a5' : '#fcd34d',
    fog: phase >= 3 ? '#1a0508' : theme.fog,
  }
}
