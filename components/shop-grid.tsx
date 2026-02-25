"use client"

import { useState } from "react"
import type { ShopItem, Profile } from "@/lib/types"
import { purchaseItem } from "@/lib/actions"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CoinDisplay } from "@/components/coin-display"

interface ShopGridProps {
  items: ShopItem[]
  ownedIds: Set<string>
  profile: Profile
}

const categoryLabels: Record<string, string> = {
  hat: "Chapeus",
  accessory: "Acessorios",
  color: "Cores",
  body: "Corpos",
}

const categoryIcons: Record<string, React.ReactNode> = {
  hat: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2C6.48 2 2 6 2 11h20c0-5-4.48-9-10-9zM2 13h20v2H2z" />
    </svg>
  ),
  accessory: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  color: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
    </svg>
  ),
  body: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
}

export function ShopGrid({ items, ownedIds, profile }: ShopGridProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [localOwned, setLocalOwned] = useState<Set<string>>(ownedIds)
  const [activeCategory, setActiveCategory] = useState<string>("hat")

  const categories = [...new Set(items.map((i) => i.category))]
  const filteredItems = items.filter((i) => i.category === activeCategory)

  async function handlePurchase(itemId: string) {
    setLoadingId(itemId)
    setError(null)

    const result = await purchaseItem(itemId)

    if (result.error) {
      setError(result.error)
    } else {
      setLocalOwned((prev) => new Set([...prev, itemId]))
    }

    setLoadingId(null)
  }

  return (
    <div className="flex flex-col gap-4">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>
      )}

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {categoryIcons[cat]}
            {categoryLabels[cat] || cat}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const isOwned = localOwned.has(item.id)
          const isLoading = loadingId === item.id
          const canAfford = profile.coins >= item.price
          const meetsLevel = profile.level >= item.min_level

          return (
            <Card key={item.id} className={isOwned ? "border-accent/40 bg-accent/5" : ""}>
              <CardContent className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                  {item.category === "color" && (
                    <div
                      className="h-8 w-8 shrink-0 rounded-full border-2 border-border"
                      style={{ backgroundColor: item.svg_key }}
                    />
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <CoinDisplay amount={item.price} size="sm" />
                  {item.min_level > 1 && (
                    <span className={`text-xs font-medium ${meetsLevel ? "text-muted-foreground" : "text-destructive"}`}>
                      Nv. {item.min_level}
                    </span>
                  )}
                </div>

                {isOwned ? (
                  <div className="rounded-md bg-accent/10 py-1.5 text-center text-xs font-medium text-accent">
                    Adquirido
                  </div>
                ) : (
                  <Button
                    onClick={() => handlePurchase(item.id)}
                    disabled={isLoading || !canAfford || !meetsLevel}
                    size="sm"
                    variant={canAfford && meetsLevel ? "default" : "outline"}
                    className="w-full"
                  >
                    {isLoading
                      ? "Comprando..."
                      : !meetsLevel
                        ? `Nivel ${item.min_level} necessario`
                        : !canAfford
                          ? "Moedas insuficientes"
                          : "Comprar"}
                  </Button>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
