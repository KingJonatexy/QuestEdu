import { getProfile, getStudentSubmissions, getActiveActivities } from "@/lib/actions"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AvatarDisplay } from "@/components/avatar-display"
import { XpBar } from "@/components/xp-bar"
import { CoinDisplay } from "@/components/coin-display"
import { getLevelTitle } from "@/lib/game-config"

export default async function AlunoDashboard() {
  const profile = await getProfile()
  if (!profile) redirect("/auth/login")

  const [submissions, activities] = await Promise.all([
    getStudentSubmissions(),
    getActiveActivities(),
  ])

  const completedCount = submissions.filter((s) => s.status === "approved").length
  const pendingCount = submissions.filter((s) => s.status === "pending").length
  const availableMissions = activities.length

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Ola, {profile.display_name}!
        </h1>
        <p className="text-muted-foreground">
          Bem-vindo ao seu painel de aventuras
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{profile.level}</p>
              <p className="text-xs text-muted-foreground">{getLevelTitle(profile.level)}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-game-xp/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-game-xp" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{profile.xp.toLocaleString("pt-BR")}</p>
              <p className="text-xs text-muted-foreground">XP Total</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-game-coin/10">
              <CoinDisplay amount={profile.coins} size="lg" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Moedas</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-accent" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedCount}</p>
              <p className="text-xs text-muted-foreground">Concluidas</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* XP Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Progresso de Nivel</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-6">
          <div className="rounded-full border-2 border-primary/20 bg-muted p-3">
            <AvatarDisplay config={profile.avatar_config} size={72} />
          </div>
          <div className="flex-1">
            <XpBar totalXp={profile.xp} />
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Missoes Pendentes</CardTitle>
          </CardHeader>
          <CardContent>
            {pendingCount === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhuma missao pendente</p>
            ) : (
              <div className="flex flex-col gap-2">
                {submissions
                  .filter((s) => s.status === "pending")
                  .slice(0, 5)
                  .map((s) => (
                    <div key={s.id} className="flex items-center justify-between rounded-lg border bg-muted/50 p-3">
                      <span className="text-sm font-medium text-foreground">{s.activity?.title || "Missao"}</span>
                      <span className="rounded-full bg-secondary/20 px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                        Aguardando
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Missoes Disponiveis</CardTitle>
          </CardHeader>
          <CardContent>
            {availableMissions === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhuma missao disponivel</p>
            ) : (
              <p className="text-sm text-muted-foreground">
                {availableMissions} missao(oes) disponivel(is) no quadro de missoes
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
