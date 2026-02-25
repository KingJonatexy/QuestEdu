"use client"

import { useState } from "react"
import type { InventoryItem, Profile } from "@/lib/types"
import { equipItem, unequipItem } from "@/lib/actions"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AvatarDisplay } from "@/components/avatar-display"

interface InventoryGridProps {
  inventory: InventoryItem[]
  profile: Profile
}

const categoryLabels: Record<string, string> = {
  hat: "Chapeus",
  accessory: "Acessorios",
  color: "Cores",
  body: "Corpos",
}

export function InventoryGrid({ inventory, profile }: InventoryGridProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [avatarConfig, setAvatarConfig] = useState(profile.avatar_config)

  const categories = [...new Set(inventory.map((i) => i.shop_item?.category).filter(Boolean))] as string[]

  async function handleEquip(itemId: string, category: string, svgKey: string) {
    setLoadingId(itemId)
    setError(null)

    const result = await equipItem(itemId, category)

    if (result.error) {
      setError(result.error)
    } else {
      setAvatarConfig((prev) => ({
        ...prev,
        [category === "color" ? "color" : category]: svgKey,
      }))
    }

    setLoadingId(null)
  }

  async function handleUnequip(category: string) {
    setLoadingId(category)
    setError(null)

    const result = await unequipItem(category)

    if (result.error) {
      setError(result.error)
    } else {
      const defaults: Record<string, string> = {
        hat: "none",
        accessory: "none",
        color: "#4F46E5",
        body: "default",
      }
      setAvatarConfig((prev) => ({
        ...prev,
        [category]: defaults[category] || "none",
      }))
    }

    setLoadingId(null)
  }

  function isEquipped(item: InventoryItem): boolean {
    if (!item.shop_item) return false
    const cat = item.shop_item.category
    if (cat === "color") return avatarConfig.color === item.shop_item.svg_key
    return avatarConfig[cat as keyof typeof avatarConfig] === item.shop_item.svg_key
  }

  if (inventory.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
          <svg viewBox="0 0 24 24" className="h-12 w-12 text-muted-foreground/40" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
          <p className="text-muted-foreground">Seu inventario esta vazio. Visite a loja para comprar itens!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>
      )}

      {/* Avatar Preview */}
      <Card>
        <CardContent className="flex items-center gap-6 p-6">
          <div className="rounded-full border-2 border-primary/20 bg-muted p-4">
            <AvatarDisplay config={avatarConfig} size={96} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Seu Avatar</h2>
            <p className="text-sm text-muted-foreground">Equipe itens do inventario para personalizar</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {avatarConfig.hat !== "none" && (
                <Button size="sm" variant="outline" onClick={() => handleUnequip("hat")} disabled={loadingId === "hat"}>
                  Remover Chapeu
                </Button>
              )}
              {avatarConfig.accessory !== "none" && (
                <Button size="sm" variant="outline" onClick={() => handleUnequip("accessory")} disabled={loadingId === "accessory"}>
                  Remover Acessorio
                </Button>
              )}
              {avatarConfig.body !== "default" && (
                <Button size="sm" variant="outline" onClick={() => handleUnequip("body")} disabled={loadingId === "body"}>
                  Corpo Padrao
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items by category */}
      {categories.map((cat) => {
        const catItems = inventory.filter((i) => i.shop_item?.category === cat)
        if (catItems.length === 0) return null

        return (
          <div key={cat} className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold text-foreground">{categoryLabels[cat] || cat}</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {catItems.map((item) => {
                const equipped = isEquipped(item)
                const isLoading = loadingId === item.item_id

                return (
                  <Card key={item.id} className={equipped ? "border-primary/40 bg-primary/5" : ""}>
                    <CardContent className="flex items-center justify-between gap-3 p-4">
                      <div className="flex items-center gap-3">
                        {item.shop_item?.category === "color" ? (
                          <div
                            className="h-8 w-8 shrink-0 rounded-full border-2 border-border"
                            style={{ backgroundColor: item.shop_item.svg_key }}
                          />
                        ) : (
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                            <svg viewBox="0 0 24 24" className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                            </svg>
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.shop_item?.name}</p>
                          {equipped && (
                            <p className="text-xs text-primary">Equipado</p>
                          )}
                        </div>
                      </div>
                      {!equipped ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEquip(item.item_id, item.shop_item!.category, item.shop_item!.svg_key)}
                          disabled={isLoading}
                        >
                          {isLoading ? "..." : "Equipar"}
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleUnequip(item.shop_item!.category)}
                          disabled={isLoading}
                        >
                          Remover
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
