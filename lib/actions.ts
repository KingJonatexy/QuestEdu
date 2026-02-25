"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import type { Profile, Activity, Submission, ShopItem, InventoryItem } from "@/lib/types"

// ── Profile ──
export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  return data as Profile | null
}

export async function updateProfile(updates: Partial<Profile>) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Nao autenticado" }

  const { error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", user.id)

  if (error) return { error: error.message }
  revalidatePath("/aluno")
  return { success: true }
}

// ── Activities (Missions) ──
export async function getActiveActivities(): Promise<Activity[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("activities")
    .select("*")
    .eq("status", "active")
    .order("created_at", { ascending: false })

  return (data || []) as Activity[]
}

export async function getTeacherActivities(): Promise<Activity[]> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from("activities")
    .select("*")
    .eq("teacher_id", user.id)
    .order("created_at", { ascending: false })

  return (data || []) as Activity[]
}

export async function createActivity(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Nao autenticado" }

  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const xpReward = parseInt(formData.get("xp_reward") as string) || 10
  const coinReward = parseInt(formData.get("coin_reward") as string) || 5

  const { error } = await supabase.from("activities").insert({
    teacher_id: user.id,
    title,
    description,
    xp_reward: xpReward,
    coin_reward: coinReward,
  })

  if (error) return { error: error.message }
  revalidatePath("/professor")
  return { success: true }
}

export async function archiveActivity(activityId: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from("activities")
    .update({ status: "archived" })
    .eq("id", activityId)

  if (error) return { error: error.message }
  revalidatePath("/professor")
  return { success: true }
}

// ── Submissions ──
export async function submitMission(activityId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Nao autenticado" }

  const { error } = await supabase.from("submissions").insert({
    activity_id: activityId,
    student_id: user.id,
  })

  if (error) {
    if (error.code === "23505") return { error: "Voce ja enviou esta missao" }
    return { error: error.message }
  }

  revalidatePath("/aluno")
  return { success: true }
}

export async function getStudentSubmissions(): Promise<Submission[]> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from("submissions")
    .select("*, activity:activities(*)")
    .eq("student_id", user.id)
    .order("submitted_at", { ascending: false })

  return (data || []) as Submission[]
}

export async function getTeacherPendingSubmissions(): Promise<Submission[]> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from("submissions")
    .select("*, activity:activities(*), student:profiles(*)")
    .eq("status", "pending")
    .order("submitted_at", { ascending: false })

  // Filter to only show submissions for this teacher's activities
  return ((data || []) as Submission[]).filter(
    (s) => s.activity?.teacher_id === user.id
  )
}

export async function reviewSubmission(submissionId: string, status: "approved" | "rejected") {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Nao autenticado" }

  // Get the submission with activity data
  const { data: submission } = await supabase
    .from("submissions")
    .select("*, activity:activities(*)")
    .eq("id", submissionId)
    .single()

  if (!submission) return { error: "Submissao nao encontrada" }

  // Update submission status
  const { error } = await supabase
    .from("submissions")
    .update({ status, reviewed_at: new Date().toISOString() })
    .eq("id", submissionId)

  if (error) return { error: error.message }

  // If approved, reward the student
  if (status === "approved" && submission.activity) {
    const { data: studentProfile } = await supabase
      .from("profiles")
      .select("xp, coins")
      .eq("id", submission.student_id)
      .single()

    if (studentProfile) {
      const newXp = studentProfile.xp + submission.activity.xp_reward
      const newCoins = studentProfile.coins + submission.activity.coin_reward

      // Calculate new level
      const { getLevelFromTotalXp } = await import("@/lib/game-config")
      const { level } = getLevelFromTotalXp(newXp)

      await supabase
        .from("profiles")
        .update({ xp: newXp, coins: newCoins, level })
        .eq("id", submission.student_id)
    }
  }

  revalidatePath("/professor")
  return { success: true }
}

// ── Shop ──
export async function getShopItems(): Promise<ShopItem[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("shop_items")
    .select("*")
    .order("category")
    .order("price")

  return (data || []) as ShopItem[]
}

export async function purchaseItem(itemId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Nao autenticado" }

  // Get item and profile
  const [{ data: item }, { data: profile }] = await Promise.all([
    supabase.from("shop_items").select("*").eq("id", itemId).single(),
    supabase.from("profiles").select("*").eq("id", user.id).single(),
  ])

  if (!item) return { error: "Item nao encontrado" }
  if (!profile) return { error: "Perfil nao encontrado" }
  if (profile.coins < item.price) return { error: "Moedas insuficientes" }
  if (profile.level < item.min_level) return { error: `Nivel minimo: ${item.min_level}` }

  // Check if already owned
  const { data: existing } = await supabase
    .from("inventory")
    .select("id")
    .eq("user_id", user.id)
    .eq("item_id", itemId)
    .single()

  if (existing) return { error: "Voce ja possui este item" }

  // Purchase: deduct coins and add to inventory
  const { error: coinError } = await supabase
    .from("profiles")
    .update({ coins: profile.coins - item.price })
    .eq("id", user.id)

  if (coinError) return { error: coinError.message }

  const { error: invError } = await supabase
    .from("inventory")
    .insert({ user_id: user.id, item_id: itemId })

  if (invError) return { error: invError.message }

  revalidatePath("/aluno")
  return { success: true }
}

// ── Inventory ──
export async function getInventory(): Promise<InventoryItem[]> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from("inventory")
    .select("*, shop_item:shop_items(*)")
    .eq("user_id", user.id)
    .order("purchased_at", { ascending: false })

  return (data || []) as InventoryItem[]
}

export async function equipItem(itemId: string, category: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Nao autenticado" }

  // Get the item details
  const { data: item } = await supabase
    .from("shop_items")
    .select("*")
    .eq("id", itemId)
    .single()

  if (!item) return { error: "Item nao encontrado" }

  // Get current profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("avatar_config")
    .eq("id", user.id)
    .single()

  if (!profile) return { error: "Perfil nao encontrado" }

  const avatarConfig = profile.avatar_config as Record<string, string>

  // Update avatar config based on category
  if (category === "color") {
    avatarConfig.color = item.svg_key
  } else {
    avatarConfig[category] = item.svg_key
  }

  const { error } = await supabase
    .from("profiles")
    .update({ avatar_config: avatarConfig })
    .eq("id", user.id)

  if (error) return { error: error.message }
  revalidatePath("/aluno")
  return { success: true }
}

export async function unequipItem(category: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Nao autenticado" }

  const { data: profile } = await supabase
    .from("profiles")
    .select("avatar_config")
    .eq("id", user.id)
    .single()

  if (!profile) return { error: "Perfil nao encontrado" }

  const avatarConfig = profile.avatar_config as Record<string, string>

  if (category === "color") {
    avatarConfig.color = "#4F46E5"
  } else if (category === "body") {
    avatarConfig.body = "default"
  } else {
    avatarConfig[category] = "none"
  }

  const { error } = await supabase
    .from("profiles")
    .update({ avatar_config: avatarConfig })
    .eq("id", user.id)

  if (error) return { error: error.message }
  revalidatePath("/aluno")
  return { success: true }
}
