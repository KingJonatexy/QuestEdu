"use client"

import type { AvatarConfig } from "@/lib/types"

interface AvatarDisplayProps {
  config: AvatarConfig
  size?: number
  className?: string
}

function BodySvg({ type, color }: { type: string; color: string }) {
  switch (type) {
    case "robot":
      return (
        <g>
          <rect x="12" y="18" width="24" height="22" rx="3" fill={color} stroke="#1e293b" strokeWidth="1.5" />
          <rect x="16" y="22" width="6" height="4" rx="1" fill="#e2e8f0" />
          <rect x="26" y="22" width="6" height="4" rx="1" fill="#e2e8f0" />
          <rect x="19" y="30" width="10" height="2" rx="1" fill="#e2e8f0" />
          <rect x="8" y="22" width="4" height="12" rx="2" fill={color} stroke="#1e293b" strokeWidth="1" />
          <rect x="36" y="22" width="4" height="12" rx="2" fill={color} stroke="#1e293b" strokeWidth="1" />
          <circle cx="14" cy="23" r="1" fill="#fbbf24" />
          <circle cx="34" cy="23" r="1" fill="#fbbf24" />
        </g>
      )
    case "ninja":
      return (
        <g>
          <path d="M16 18 C16 18 12 22 12 30 C12 38 16 40 24 40 C32 40 36 38 36 30 C36 22 32 18 32 18 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
          <rect x="14" y="24" width="20" height="3" rx="1" fill={color} opacity="0.8" />
          <path d="M12 30 L8 28 L8 34 L12 32" fill="#1e293b" />
          <path d="M36 30 L40 28 L40 34 L36 32" fill="#1e293b" />
        </g>
      )
    case "astronaut":
      return (
        <g>
          <rect x="10" y="18" width="28" height="24" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="14" y="21" width="20" height="14" rx="4" fill="#0f172a" />
          <rect x="16" y="23" width="16" height="10" rx="3" fill={color} opacity="0.3" />
          <circle cx="20" cy="28" r="1" fill={color} />
          <circle cx="28" cy="28" r="1" fill={color} />
          <rect x="6" y="24" width="4" height="10" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
          <rect x="38" y="24" width="4" height="10" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
        </g>
      )
    default:
      return (
        <g>
          <rect x="12" y="18" width="24" height="22" rx="6" fill={color} stroke="#1e293b" strokeWidth="1.5" />
          <circle cx="20" cy="27" r="2.5" fill="#1e293b" />
          <circle cx="28" cy="27" r="2.5" fill="#1e293b" />
          <circle cx="20" cy="26.5" r="1" fill="white" />
          <circle cx="28" cy="26.5" r="1" fill="white" />
          <path d="M21 33 Q24 36 27 33" stroke="#1e293b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="8" y="24" width="4" height="10" rx="2" fill={color} stroke="#1e293b" strokeWidth="1" />
          <rect x="36" y="24" width="4" height="10" rx="2" fill={color} stroke="#1e293b" strokeWidth="1" />
        </g>
      )
  }
}

function HatSvg({ type, color }: { type: string; color: string }) {
  switch (type) {
    case "beret":
      return <ellipse cx="24" cy="17" rx="12" ry="5" fill={color} stroke="#1e293b" strokeWidth="1" />
    case "helmet":
      return (
        <g>
          <path d="M12 20 C12 12 18 8 24 8 C30 8 36 12 36 20 L12 20" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5" />
          <rect x="12" y="18" width="24" height="3" rx="1" fill="#64748b" />
        </g>
      )
    case "crown":
      return (
        <g>
          <path d="M12 20 L14 10 L18 16 L24 8 L30 16 L34 10 L36 20 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1" />
          <circle cx="18" cy="16" r="1.5" fill="#ef4444" />
          <circle cx="24" cy="12" r="1.5" fill="#3b82f6" />
          <circle cx="30" cy="16" r="1.5" fill="#22c55e" />
        </g>
      )
    case "wizard_hat":
      return (
        <g>
          <path d="M14 20 L24 2 L34 20 Z" fill="#4338ca" stroke="#3730a3" strokeWidth="1" />
          <ellipse cx="24" cy="20" rx="13" ry="3" fill="#4338ca" stroke="#3730a3" strokeWidth="1" />
          <circle cx="22" cy="12" r="1" fill="#fbbf24" />
          <circle cx="26" cy="8" r="0.8" fill="#fbbf24" />
          <circle cx="24" cy="15" r="1.2" fill="#fbbf24" />
        </g>
      )
    case "cap":
      return (
        <g>
          <path d="M12 19 C12 14 18 11 24 11 C30 11 36 14 36 19 L12 19" fill={color} stroke="#1e293b" strokeWidth="1" />
          <rect x="28" y="17" width="12" height="3" rx="1.5" fill={color} stroke="#1e293b" strokeWidth="1" />
        </g>
      )
    default:
      return null
  }
}

function AccessorySvg({ type }: { type: string }) {
  switch (type) {
    case "glasses":
      return (
        <g>
          <circle cx="19" cy="27" r="4" fill="none" stroke="#1e293b" strokeWidth="1.5" />
          <circle cx="29" cy="27" r="4" fill="none" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="23" y1="27" x2="25" y2="27" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="15" y1="27" x2="12" y2="25" stroke="#1e293b" strokeWidth="1" />
          <line x1="33" y1="27" x2="36" y2="25" stroke="#1e293b" strokeWidth="1" />
        </g>
      )
    case "eyepatch":
      return (
        <g>
          <ellipse cx="28" cy="27" rx="4" ry="3.5" fill="#1e293b" />
          <line x1="24" y1="17" x2="28" y2="24" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="32" y1="27" x2="38" y2="22" stroke="#1e293b" strokeWidth="1.5" />
        </g>
      )
    case "scarf":
      return (
        <g>
          <path d="M14 38 Q14 42 18 42 L30 42 Q34 42 34 38" fill="#ef4444" stroke="#dc2626" strokeWidth="1" />
          <rect x="28" y="38" width="5" height="8" rx="2" fill="#ef4444" stroke="#dc2626" strokeWidth="1" />
        </g>
      )
    case "star_necklace":
      return (
        <g>
          <path d="M18 38 Q24 44 30 38" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
          <polygon points="24,40 25.5,43 28,43.5 26,45.5 26.5,48 24,46.5 21.5,48 22,45.5 20,43.5 22.5,43" fill="#fbbf24" />
        </g>
      )
    case "bowtie":
      return (
        <g>
          <path d="M20 38 L16 35 L16 41 Z" fill="#ef4444" />
          <path d="M28 38 L32 35 L32 41 Z" fill="#ef4444" />
          <circle cx="24" cy="38" r="2" fill="#dc2626" />
        </g>
      )
    default:
      return null
  }
}

export function AvatarDisplay({ config, size = 64, className = "" }: AvatarDisplayProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      aria-label="Avatar do jogador"
    >
      <BodySvg type={config.body} color={config.color} />
      <HatSvg type={config.hat} color={config.color} />
      <AccessorySvg type={config.accessory} />
    </svg>
  )
}
