import { getInventory, getProfile } from "@/lib/actions"
import { redirect } from "next/navigation"
import { InventoryGrid } from "@/components/inventory-grid"

export default async function InventarioPage() {
  const profile = await getProfile()
  if (!profile) redirect("/auth/login")

  const inventory = await getInventory()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Inventario</h1>
        <p className="text-muted-foreground">
          Gerencie seus itens e personalize seu avatar
        </p>
      </div>
      <InventoryGrid inventory={inventory} profile={profile} />
    </div>
  )
}
