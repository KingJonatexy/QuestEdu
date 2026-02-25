import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const { data: { user } } = await supabase.auth.getUser()
      const role = user?.user_metadata?.role || "aluno"

      if (role === "professor") {
        return NextResponse.redirect(`${origin}/professor`)
      }
      return NextResponse.redirect(`${origin}/aluno`)
    }
  }

  return NextResponse.redirect(`${origin}/auth/error`)
}
