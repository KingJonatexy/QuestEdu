import { getTeacherActivities } from "@/lib/actions"
import { ActivityManager } from "@/components/activity-manager"

export default async function AtividadesPage() {
  const activities = await getTeacherActivities()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Atividades</h1>
        <p className="text-muted-foreground">Crie e gerencie missoes para seus alunos</p>
      </div>
      <ActivityManager activities={activities} />
    </div>
  )
}
