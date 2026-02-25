import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AvatarDisplay } from "@/components/avatar-display"

export function LandingHero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 game-gradient opacity-5" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 text-center">
        <div className="flex items-center gap-4">
          <AvatarDisplay
            config={{ body: "default", hat: "crown", accessory: "glasses", color: "#3b82f6" }}
            size={80}
            className="animate-float"
          />
          <AvatarDisplay
            config={{ body: "robot", hat: "cap", accessory: "none", color: "#22c55e" }}
            size={64}
            className="animate-float [animation-delay:0.5s]"
          />
          <AvatarDisplay
            config={{ body: "ninja", hat: "wizard_hat", accessory: "bowtie", color: "#f59e0b" }}
            size={72}
            className="animate-float [animation-delay:1s]"
          />
        </div>

        <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl">
          Aprenda jogando, evolua{" "}
          <span className="text-primary">conquistando</span>
        </h1>

        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Complete missoes, ganhe XP e moedas, personalize seu avatar e suba de nivel.
          Uma plataforma educacional onde aprender e uma aventura.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" asChild className="text-base">
            <Link href="/auth/cadastro">Comecar Aventura</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="text-base">
            <Link href="/auth/login">Ja tenho conta</Link>
          </Button>
        </div>

        <div className="mt-4 flex items-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-game-xp" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>Ganhe XP</span>
          </div>
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-game-coin" fill="currentColor">
              <circle cx="12" cy="12" r="10" />
            </svg>
            <span>Colete Moedas</span>
          </div>
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Personalize Avatar</span>
          </div>
        </div>
      </div>
    </section>
  )
}
