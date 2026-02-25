import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function CadastroSucessoPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-accent-foreground" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold">Conta Criada!</CardTitle>
          <CardDescription>
            Verifique seu email para confirmar sua conta e comecar sua aventura no QuestEdu.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full">
            <Link href="/auth/login">Ir para Login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
