import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LandingFeatures } from "@/components/landing-features"
import { LandingHero } from "@/components/landing-hero"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-lg font-bold text-foreground">QuestEdu</span>
          </Link>
          <nav className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Entrar</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/cadastro">Comecar</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <LandingHero />
        <LandingFeatures />
      </main>

      <footer className="border-t bg-card py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground">
          QuestEdu - Plataforma Gamificada de Aprendizado
        </div>
      </footer>
    </div>
  )
}
