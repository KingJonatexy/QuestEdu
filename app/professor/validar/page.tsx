import { getTeacherPendingSubmissions } from "@/lib/actions"
import { SubmissionReviewer } from "@/components/submission-reviewer"

export default async function ValidarPage() {
  const submissions = await getTeacherPendingSubmissions()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Validar Entregas</h1>
        <p className="text-muted-foreground">Aprove ou rejeite as entregas dos alunos</p>
      </div>
      <SubmissionReviewer submissions={submissions} />
    </div>
  )
}
