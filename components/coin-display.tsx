"use client"

interface CoinDisplayProps {
  amount: number
  size?: "sm" | "md" | "lg"
  className?: string
}

export function CoinDisplay({ amount, size = "md", className = "" }: CoinDisplayProps) {
  const sizeClasses = {
    sm: "text-xs gap-1",
    md: "text-sm gap-1.5",
    lg: "text-lg gap-2",
  }

  const coinSizeClasses = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-7 w-7",
  }

  return (
    <div className={`flex items-center ${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 24 24"
        className={coinSizeClasses[size]}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="7" fill="none" stroke="#f59e0b" strokeWidth="0.8" />
        <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#92400e">$</text>
      </svg>
      <span className="font-bold text-game-coin">{amount.toLocaleString("pt-BR")}</span>
    </div>
  )
}
