"use client"

import { useState } from "react"
import type { Activity } from "@/lib/types"
import { createActivity, archiveActivity } from "@/lib/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ActivityManagerProps {
  activities: Activity[]
}

export function ActivityManager({ activities }: ActivityManagerProps) {
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [archivingId, setArchivingId] = useState<string | null>(null)

  async function handleCreate(formData: FormData) {
    setLoading(true)
    setError(null)

    const result = await createActivity(formData)

    if (result.error) {
      setError(result.error)
    } else {
      setShowForm(false)
    }

    setLoading(false)
  }

  async function handleArchive(id: string) {
    setArchivingId(id)
    await archiveActivity(id)
    setArchivingId(null)
  }

  return (
    <div className="flex flex-col gap-4">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>
      )}

      {/* Create Button / Form */}
      {!showForm ? (
        <Button onClick={() => setShowForm(true)} className="self-start">
          <svg viewBox="0 0 24 24" className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nova Atividade
        </Button>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Criar Atividade</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={handleCreate} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="title">Titulo</Label>
                <Input id="title" name="title" placeholder="Ex: Leitura do Capitulo 5" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Descricao</Label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Descreva a atividade que os alunos devem completar..."
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="xp_reward">Recompensa XP</Label>
                  <Input id="xp_reward" name="xp_reward" type="number" defaultValue={10} min={1} max={500} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="coin_reward">Recompensa Moedas</Label>
                  <Input id="coin_reward" name="coin_reward" type="number" defaultValue={5} min={1} max={200} />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? "Criando..." : "Criar Atividade"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Activities List */}
      {activities.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
            <svg viewBox="0 0 24 24" className="h-12 w-12 text-muted-foreground/40" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p className="text-muted-foreground">Crie sua primeira atividade para os alunos</p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {activities.map((activity) => (
            <Card key={activity.id}>
              <CardContent className="flex items-center justify-between gap-4 p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{activity.title}</h3>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      activity.status === "active"
                        ? "bg-accent/20 text-accent"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {activity.status === "active" ? "Ativa" : "Arquivada"}
                    </span>
                  </div>
                  {activity.description && (
                    <p className="mt-1 text-sm text-muted-foreground">{activity.description}</p>
                  )}
                  <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{activity.xp_reward} XP</span>
                    <span>{activity.coin_reward} moedas</span>
                  </div>
                </div>
                {activity.status === "active" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleArchive(activity.id)}
                    disabled={archivingId === activity.id}
                  >
                    {archivingId === activity.id ? "..." : "Arquivar"}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
