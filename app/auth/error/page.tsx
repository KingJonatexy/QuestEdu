import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AuthErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-destructive" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold">Erro de Autenticacao</CardTitle>
          <CardDescription>
            Algo deu errado durante a autenticacao. Tente novamente.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Button asChild>
            <Link href="/auth/login">Voltar ao Login</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Ir para Inicio</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
