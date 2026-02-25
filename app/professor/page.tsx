import { getProfile, getTeacherActivities, getTeacherPendingSubmissions } from "@/lib/actions"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function ProfessorDashboard() {
  const profile = await getProfile()
  if (!profile) redirect("/auth/login")

  const [activities, pendingSubmissions] = await Promise.all([
    getTeacherActivities(),
    getTeacherPendingSubmissions(),
  ])

  const activeCount = activities.filter((a) => a.status === "active").length
  const archivedCount = activities.filter((a) => a.status === "archived").length
  const pendingCount = pendingSubmissions.length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Ola, Prof. {profile.display_name}!
          </h1>
          <p className="text-muted-foreground">Gerencie suas atividades e valide entregas</p>
        </div>
        <Button asChild>
          <Link href="/professor/atividades">Nova Atividade</Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{activeCount}</p>
              <p className="text-xs text-muted-foreground">Atividades Ativas</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-secondary" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
              <p className="text-xs text-muted-foreground">Pendentes</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{archivedCount}</p>
              <p className="text-xs text-muted-foreground">Arquivadas</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Submissions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Entregas Pendentes</CardTitle>
          {pendingCount > 0 && (
            <Button variant="outline" size="sm" asChild>
              <Link href="/professor/validar">Ver Todas</Link>
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {pendingCount === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhuma entrega pendente</p>
          ) : (
            <div className="flex flex-col gap-2">
              {pendingSubmissions.slice(0, 5).map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded-lg border bg-muted/50 p-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">{s.activity?.title}</p>
                    <p className="text-xs text-muted-foreground">por {s.student?.display_name}</p>
                  </div>
                  <span className="rounded-full bg-secondary/20 px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                    Pendente
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Atividades Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          {activities.length === 0 ? (
            <p className="text-sm text-muted-foreground">Voce ainda nao criou nenhuma atividade</p>
          ) : (
            <div className="flex flex-col gap-2">
              {activities.slice(0, 5).map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-lg border bg-muted/50 p-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">{a.title}</p>
                    <p className="text-xs text-muted-foreground">{a.xp_reward} XP | {a.coin_reward} moedas</p>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    a.status === "active"
                      ? "bg-accent/20 text-accent"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {a.status === "active" ? "Ativa" : "Arquivada"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
