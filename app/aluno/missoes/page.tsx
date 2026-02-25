import { getActiveActivities, getStudentSubmissions } from "@/lib/actions"
import { MissionBoard } from "@/components/mission-board"

export default async function MissoesPage() {
  const [activities, submissions] = await Promise.all([
    getActiveActivities(),
    getStudentSubmissions(),
  ])

  const submittedActivityIds = new Set(submissions.map((s) => s.activity_id))

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Quadro de Missoes</h1>
        <p className="text-muted-foreground">Complete missoes para ganhar XP e moedas</p>
      </div>
      <MissionBoard activities={activities} submittedIds={submittedActivityIds} />
    </div>
  )
}
