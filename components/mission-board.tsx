"use client"

import { useState } from "react"
import type { Activity } from "@/lib/types"
import { submitMission } from "@/lib/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CoinDisplay } from "@/components/coin-display"

interface MissionBoardProps {
  activities: Activity[]
  submittedIds: Set<string>
}

export function MissionBoard({ activities, submittedIds }: MissionBoardProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [localSubmitted, setLocalSubmitted] = useState<Set<string>>(submittedIds)

  async function handleSubmit(activityId: string) {
    setLoadingId(activityId)
    setError(null)

    const result = await submitMission(activityId)

    if (result.error) {
      setError(result.error)
    } else {
      setLocalSubmitted((prev) => new Set([...prev, activityId]))
    }

    setLoadingId(null)
  }

  if (activities.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
          <svg viewBox="0 0 24 24" className="h-12 w-12 text-muted-foreground/40" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <p className="text-muted-foreground">Nenhuma missao disponivel no momento</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {activities.map((activity) => {
          const isSubmitted = localSubmitted.has(activity.id)
          const isLoading = loadingId === activity.id

          return (
            <Card key={activity.id} className={isSubmitted ? "opacity-70" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{activity.title}</CardTitle>
                  {isSubmitted && (
                    <span className="shrink-0 rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent">
                      Enviada
                    </span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {activity.description && (
                  <p className="text-sm leading-relaxed text-muted-foreground">{activity.description}</p>
                )}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-game-xp" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="font-semibold text-game-xp">{activity.xp_reward} XP</span>
                  </div>
                  <CoinDisplay amount={activity.coin_reward} size="sm" />
                </div>
                {!isSubmitted && (
                  <Button
                    onClick={() => handleSubmit(activity.id)}
                    disabled={isLoading}
                    size="sm"
                    className="w-full"
                  >
                    {isLoading ? "Enviando..." : "Completar Missao"}
                  </Button>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
