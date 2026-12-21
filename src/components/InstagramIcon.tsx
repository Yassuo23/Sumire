interface InstagramIconProps {
  size?: number
  strokeWidth?: number
  className?: string
}

/**
 * Ícone do Instagram desenhado à mão: versões recentes do lucide-react
 * não incluem ícones de marcas, então mantemos este asset próprio.
 */
export function InstagramIcon({
  size = 18,
  strokeWidth = 1.6,
  className,
}: InstagramIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  )
}
