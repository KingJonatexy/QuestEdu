import { getShopItems, getInventory, getProfile } from "@/lib/actions"
import { redirect } from "next/navigation"
import { ShopGrid } from "@/components/shop-grid"

export default async function LojaPage() {
  const profile = await getProfile()
  if (!profile) redirect("/auth/login")

  const [items, inventory] = await Promise.all([
    getShopItems(),
    getInventory(),
  ])

  const ownedItemIds = new Set(inventory.map((i) => i.item_id))

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Loja</h1>
        <p className="text-muted-foreground">
          Use suas moedas para personalizar seu avatar
        </p>
      </div>
      <ShopGrid items={items} ownedIds={ownedItemIds} profile={profile} />
    </div>
  )
}
