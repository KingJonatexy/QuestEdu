"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function login(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get("email") as string
  const password = formData.get("password") as string

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    redirect("/auth/login?error=" + encodeURIComponent(error.message))
  }

  // Check role to redirect
  const { data: { user } } = await supabase.auth.getUser()
  const role = user?.user_metadata?.role || "aluno"

  if (role === "professor") {
    redirect("/professor")
  } else {
    redirect("/aluno")
  }
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const displayName = formData.get("display_name") as string
  const role = formData.get("role") as string

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo:
        process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
        `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
      data: {
        display_name: displayName || "Novo Jogador",
        role: role || "aluno",
      },
    },
  })

  if (error) {
    redirect("/auth/cadastro?error=" + encodeURIComponent(error.message))
  }

  redirect("/auth/cadastro-sucesso")
}

export async function signout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/")
}
