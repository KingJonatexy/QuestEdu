"use client"

import { useState } from "react"
import type { Submission } from "@/lib/types"
import { reviewSubmission } from "@/lib/actions"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface SubmissionReviewerProps {
  submissions: Submission[]
}

export function SubmissionReviewer({ submissions }: SubmissionReviewerProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [reviewedIds, setReviewedIds] = useState<Set<string>>(new Set())
  const [error, setError] = useState<string | null>(null)

  async function handleReview(submissionId: string, status: "approved" | "rejected") {
    setLoadingId(submissionId)
    setError(null)

    const result = await reviewSubmission(submissionId, status)

    if (result.error) {
      setError(result.error)
    } else {
      setReviewedIds((prev) => new Set([...prev, submissionId]))
    }

    setLoadingId(null)
  }

  const pendingSubmissions = submissions.filter((s) => !reviewedIds.has(s.id))

  if (pendingSubmissions.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
          <svg viewBox="0 0 24 24" className="h-12 w-12 text-muted-foreground/40" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="9 11 12 14 22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
          <p className="text-muted-foreground">Todas as entregas foram revisadas!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>
      )}

      {pendingSubmissions.map((submission) => {
        const isLoading = loadingId === submission.id

        return (
          <Card key={submission.id}>
            <CardContent className="flex items-center justify-between gap-4 p-4">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{submission.activity?.title}</h3>
                <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                  <span>Aluno: {submission.student?.display_name || "Desconhecido"}</span>
                  <span>|</span>
                  <span>
                    {new Date(submission.submitted_at).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
                {submission.activity && (
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{submission.activity.xp_reward} XP</span>
                    <span>{submission.activity.coin_reward} moedas</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleReview(submission.id, "approved")}
                  disabled={isLoading}
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {isLoading ? "..." : "Aprovar"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleReview(submission.id, "rejected")}
                  disabled={isLoading}
                  className="border-destructive/30 text-destructive hover:bg-destructive/10"
                >
                  Rejeitar
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
