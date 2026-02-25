export interface Profile {
  id: string
  display_name: string
  role: 'aluno' | 'professor'
  level: number
  xp: number
  coins: number
  avatar_config: AvatarConfig
  created_at: string
}

export interface AvatarConfig {
  body: string
  hat: string
  accessory: string
  color: string
}

export interface Activity {
  id: string
  teacher_id: string
  title: string
  description: string
  xp_reward: number
  coin_reward: number
  status: 'active' | 'archived'
  created_at: string
}

export interface Submission {
  id: string
  activity_id: string
  student_id: string
  status: 'pending' | 'approved' | 'rejected'
  submitted_at: string
  reviewed_at: string | null
  activity?: Activity
  student?: Profile
}

export interface ShopItem {
  id: string
  name: string
  description: string
  category: 'hat' | 'accessory' | 'color' | 'body'
  price: number
  svg_key: string
  min_level: number
  created_at: string
}

export interface InventoryItem {
  id: string
  user_id: string
  item_id: string
  equipped: boolean
  purchased_at: string
  shop_item?: ShopItem
}
