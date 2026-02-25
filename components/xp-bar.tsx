"use client"

import { getLevelFromTotalXp, getLevelTitle } from "@/lib/game-config"

interface XpBarProps {
  totalXp: number
  className?: string
  showLabel?: boolean
}

export function XpBar({ totalXp, className = "", showLabel = true }: XpBarProps) {
  const { level, currentLevelXp, xpNeeded, progress } = getLevelFromTotalXp(totalXp)

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-game-level">
            Nv. {level} - {getLevelTitle(level)}
          </span>
          <span className="text-muted-foreground">
            {currentLevelXp}/{xpNeeded} XP
          </span>
        </div>
      )}
      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-game-xp transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
