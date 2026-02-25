// Progressive scaling: Level 1=100XP, Level 2=200XP, Level 3=400XP...
export function xpForLevel(level: number): number {
  return 100 * Math.pow(2, level - 1)
}

export function getTotalXpForLevel(level: number): number {
  let total = 0
  for (let i = 1; i < level; i++) {
    total += xpForLevel(i)
  }
  return total
}

export function getLevelFromTotalXp(totalXp: number): { level: number; currentLevelXp: number; xpNeeded: number; progress: number } {
  let level = 1
  let remaining = totalXp

  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level)
    level++
  }

  const needed = xpForLevel(level)
  return {
    level,
    currentLevelXp: remaining,
    xpNeeded: needed,
    progress: Math.min((remaining / needed) * 100, 100),
  }
}

export function getLevelTitle(level: number): string {
  if (level >= 10) return 'Lendário'
  if (level >= 8) return 'Mestre'
  if (level >= 6) return 'Especialista'
  if (level >= 4) return 'Veterano'
  if (level >= 2) return 'Aprendiz'
  return 'Novato'
}
