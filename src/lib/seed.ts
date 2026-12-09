export function randomSeed(): string {
  return `run-${Math.random().toString(36).slice(2, 10)}`
}
