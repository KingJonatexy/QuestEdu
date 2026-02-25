import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { TeacherSidebar } from "@/components/teacher-sidebar"

export default async function ProfessorLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/auth/login")

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  if (!profile) redirect("/auth/login")
  if (profile.role !== "professor") redirect("/aluno")

  return (
    <div className="flex min-h-screen bg-background">
      <TeacherSidebar profile={profile} />
      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-5xl p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
