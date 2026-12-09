export interface CombatResult {
  kind: 'won' | 'retreated' | 'lost'
  enemyName: string
  reward: number
  actComplete?: boolean
}
