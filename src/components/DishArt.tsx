import { useId } from 'react'

export type DishArtVariant =
  | 'edamame'
  | 'gyoza'
  | 'salad'
  | 'karaage'
  | 'nigiri'
  | 'sashimi'
  | 'roll'
  | 'ramen'
  | 'tempura'
  | 'yakitori'
  | 'udon'
  | 'mochi'
  | 'dorayaki'
  | 'matcha'
  | 'sake'

interface DishArtProps {
  variant: DishArtVariant
  className?: string
}

type Grad = (name: string) => string

/**
 * Ilustrações vetoriais dos pratos — leves, nítidas em qualquer resolução
 * e independentes de imagens externas (o cardápio funciona offline).
 */
export function DishArt({ variant, className }: DishArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const grad: Grad = (name) => `${name}-${uid}`

  return (
    <svg
      className={className}
      viewBox="0 0 160 120"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={grad('plate')} cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#33333b" />
          <stop offset="100%" stopColor="#141418" />
        </radialGradient>
        <linearGradient id={grad('rice')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="100%" stopColor="#dbd1be" />
        </linearGradient>
        <linearGradient id={grad('salmon')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb184" />
          <stop offset="100%" stopColor="#e45a37" />
        </linearGradient>
        <linearGradient id={grad('tuna')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f26b6d" />
          <stop offset="100%" stopColor="#a52a3a" />
        </linearGradient>
        <linearGradient id={grad('hamachi')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe6ad" />
          <stop offset="100%" stopColor="#e5a447" />
        </linearGradient>
        <linearGradient id={grad('shrimp')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffcf9a" />
          <stop offset="100%" stopColor="#d97543" />
        </linearGradient>
        <linearGradient id={grad('matcha')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b3cd82" />
          <stop offset="100%" stopColor="#5c8141" />
        </linearGradient>
        <linearGradient id={grad('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7dca0" />
          <stop offset="100%" stopColor="#c69548" />
        </linearGradient>
        <linearGradient id={grad('ceramic')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2ece1" />
          <stop offset="100%" stopColor="#b4aa99" />
        </linearGradient>
        <radialGradient id={grad('broth')} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#d4a05f" />
          <stop offset="100%" stopColor="#8a5529" />
        </radialGradient>
        <linearGradient id={grad('nori')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26342f" />
          <stop offset="100%" stopColor="#0c1513" />
        </linearGradient>
      </defs>

      {/* Base: prato de cerâmica escura com sombra */}
      <ellipse cx="80" cy="94" rx="56" ry="10" fill="#000" opacity="0.32" />
      <ellipse
        cx="80"
        cy="70"
        rx="62"
        ry="29"
        fill={`url(#${grad('plate')})`}
        stroke="#4a4640"
        strokeWidth="0.8"
      />

      {renderVariant(variant, grad)}
    </svg>
  )
}

function renderVariant(variant: DishArtVariant, grad: Grad) {
  const fill = (name: string) => `url(#${grad(name)})`

  switch (variant) {
    case 'edamame': {
      const pod = (x: number, y: number, rotate: number) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate})`}>
          <path
            d="M-20 0 Q-16 -10 0 -9 Q16 -8 20 0 Q16 9 0 9 Q-16 9 -20 0Z"
            fill={fill('matcha')}
            stroke="#436a34"
            strokeWidth="1"
          />
          {[-11, 0, 11].map((dx) => (
            <circle key={dx} cx={dx} cy="0" r="3.2" fill="#c3d994" opacity="0.65" />
          ))}
          <path d="M-20 0 L-25 -4" stroke="#436a34" strokeWidth="1.6" />
        </g>
      )
      return (
        <g>
          {pod(54, 63, -24)}
          {pod(80, 74, 4)}
          {pod(106, 63, 24)}
          <circle cx="80" cy="51" r="1.6" fill="#e8d9b6" />
          <circle cx="63" cy="84" r="1.3" fill="#e8d9b6" />
          <circle cx="99" cy="84" r="1.3" fill="#e8d9b6" />
        </g>
      )
    }

    case 'gyoza': {
      const dumpling = (x: number, y: number, rotate: number) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate})`}>
          <path
            d="M-18 7 Q-15 -13 0 -13 Q15 -13 18 7 Q0 15 -18 7Z"
            fill="#ead9b8"
            stroke="#b9a37d"
            strokeWidth="0.9"
          />
          <path
            d="M-13 -3 Q-9 -9 -4 -8 M-6 0 Q-2 -9 3 -9 M2 -1 Q7 -8 12 -5"
            stroke="#bda886"
            strokeWidth="1"
            fill="none"
          />
          <path d="M-16 7 Q0 13 16 7" stroke="#a88958" strokeWidth="1.2" fill="none" />
        </g>
      )
      return (
        <g>
          {dumpling(52, 65, -10)}
          {dumpling(80, 71, 2)}
          {dumpling(108, 65, 10)}
          <path d="M112 48 L128 44" stroke="#9b8868" strokeWidth="1.4" />
        </g>
      )
    }

    case 'salad': {
      return (
        <g>
          <ellipse cx="80" cy="66" rx="44" ry="20" fill={fill('ceramic')} opacity="0.92" />
          <ellipse cx="80" cy="65" rx="37" ry="15" fill="#3d5030" />
          {[
            [61, 62, -12],
            [78, 68, 8],
            [96, 61, -6],
            [86, 57, 14],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <circle r="7" fill="#cfe0a4" stroke="#8fae6b" strokeWidth="0.8" />
              <circle r="3.4" fill="#eef2d4" opacity="0.85" />
            </g>
          ))}
          <path
            d="M52 72 Q64 80 76 72 M88 74 Q102 82 114 72"
            stroke="#6d8c53"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="70" cy="55" r="1.1" fill="#f3ead2" />
          <circle cx="104" cy="69" r="1.1" fill="#f3ead2" />
        </g>
      )
    }

    case 'karaage': {
      return (
        <g>
          {[
            [56, 62, -12],
            [78, 70, 8],
            [102, 60, -6],
            [94, 78, 14],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path
                d="M-13 -3 Q-10 -13 2 -11 Q14 -10 14 1 Q12 11 -1 11 Q-14 10 -13 -3Z"
                fill={fill('gold')}
                stroke="#a97739"
                strokeWidth="0.8"
              />
              <path d="M-7 -5 Q-2 -9 4 -7" stroke="#ffe6b0" strokeWidth="1.4" fill="none" />
              <circle cx="-4" cy="4" r="1" fill="#7c5326" />
              <circle cx="6" cy="2" r="1" fill="#7c5326" />
            </g>
          ))}
          <path d="M112 52 Q120 50 124 54" stroke="#7d9a4e" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )
    }

    case 'nigiri': {
      const piece = (x: number, y: number, topping: string, rotate: number, nori = false) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate})`}>
          <ellipse cx="0" cy="5" rx="19" ry="8.5" fill={fill('rice')} />
          <ellipse
            cx="0"
            cy="-1"
            rx="21"
            ry="6.5"
            fill={fill(topping)}
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="0.7"
          />
          {topping === 'salmon' && (
            <path d="M-16 -3 Q-6 -7 4 -4 M-8 0 Q2 -4 14 -1" stroke="#ffd6b5" strokeWidth="1.1" fill="none" opacity="0.75" />
          )}
          {nori && (
            <path d="M-5 -7 Q0 -9 5 -7 L6 10 Q0 12 -6 10Z" fill={fill('nori')} />
          )}
          <circle cx="-11" cy="7" r="0.9" fill="#fff" opacity="0.7" />
          <circle cx="9" cy="8" r="0.9" fill="#fff" opacity="0.7" />
        </g>
      )
      return (
        <g>
          {piece(48, 67, 'salmon', -12)}
          {piece(80, 72, 'tuna', 3, true)}
          {piece(112, 67, 'hamachi', 12)}
        </g>
      )
    }

    case 'sashimi': {
      const slice = (x: number, y: number, rotate: number, topping: string) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate})`}>
          <rect x="-15" y="-8" width="30" height="16" rx="5" fill={fill(topping)} />
          <path d="M-11 -5 Q-2 -8 9 -5 M-9 2 Q1 -1 11 2" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.3" fill="none" />
        </g>
      )
      return (
        <g>
          {slice(50, 60, -16, 'salmon')}
          {slice(72, 72, -4, 'salmon')}
          {slice(96, 60, 6, 'tuna')}
          {slice(113, 74, 16, 'tuna')}
          <path d="M108 50 q7 -5 12 1" stroke="#6f9a4c" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="60" cy="82" r="2.4" fill="#8db85e" />
        </g>
      )
    }

    case 'roll': {
      const maki = (x: number, y: number, center: string, topping = false) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="14" fill={fill('nori')} />
          <circle r="11.2" fill={fill('rice')} />
          <circle r="5" fill={fill(center)} />
          <circle cx="-2" cy="-2" r="1.6" fill="#dbe8a4" opacity="0.8" />
          {topping && (
            <path d="M-12 -4 Q-4 -12 6 -7 Q12 -4 13 2" stroke={fill('salmon')} strokeWidth="4" strokeLinecap="round" fill="none" />
          )}
        </g>
      )
      return (
        <g>
          {maki(52, 62, 'salmon', true)}
          {maki(79, 70, 'tuna')}
          {maki(106, 61, 'hamachi', true)}
          <circle cx="70" cy="50" r="1.2" fill="#e9e3cd" />
          <circle cx="94" cy="82" r="1.2" fill="#e9e3cd" />
        </g>
      )
    }

    case 'ramen': {
      return (
        <g>
          <path d="M24 54 Q80 122 136 54 Z" fill={fill('ceramic')} stroke="#8b8272" strokeWidth="1" />
          <ellipse cx="80" cy="54" rx="56" ry="16" fill={fill('ceramic')} stroke="#8b8272" strokeWidth="1" />
          <ellipse cx="80" cy="55" rx="49" ry="12" fill={fill('broth')} />
          <path
            d="M45 55 q8 -7 16 0 t16 0 t16 0 t16 0 M48 60 q8 -6 16 0 t16 0 t16 0"
            stroke="#f3dfa4"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <g transform="translate(60 52)">
            <ellipse rx="9" ry="7" fill="#f7f0dd" />
            <circle r="4.2" fill={fill('gold')} opacity="0.92" />
          </g>
          <path d="M88 42 L104 42 L104 58 L88 58Z" fill={fill('nori')} transform="rotate(8 96 50)" />
          <circle cx="109" cy="56" r="8" fill={fill('shrimp')} stroke="#b26a3d" strokeWidth="0.8" />
          <circle cx="109" cy="56" r="3" fill="#f6ddc0" opacity="0.6" />
          <circle cx="75" cy="47" r="1.4" fill="#6f9a4c" />
          <circle cx="82" cy="50" r="1.2" fill="#6f9a4c" />
          <circle cx="98" cy="52" r="1.2" fill="#6f9a4c" />
          <path d="M36 82 Q80 110 124 82" stroke="#b44832" strokeWidth="2.4" fill="none" opacity="0.75" />
        </g>
      )
    }

    case 'tempura': {
      const shrimp = (x: number, y: number, rotate: number) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate})`}>
          <path
            d="M-6 15 Q-16 2 -10 -10 Q-4 -19 6 -14 Q14 -9 10 0 Q6 9 -2 15Z"
            fill={fill('gold')}
            stroke="#b98242"
            strokeWidth="0.9"
          />
          <path d="M-9 7 Q-12 -4 -6 -11 M-3 10 Q-6 -1 -1 -9 M4 6 Q1 -3 6 -8" stroke="#ffe7b6" strokeWidth="1.3" fill="none" opacity="0.8" />
          <path d="M-6 15 L-12 23 M-2 15 L-5 24 M2 14 L3 23" stroke="#e4674b" strokeWidth="2" strokeLinecap="round" />
        </g>
      )
      return (
        <g>
          {shrimp(52, 68, -22)}
          {shrimp(80, 72, 2)}
          {shrimp(108, 68, 22)}
          <circle cx="80" cy="48" r="2" fill="#f4e7c6" opacity="0.7" />
        </g>
      )
    }

    case 'yakitori': {
      const skewer = (y: number) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M26 0 L132 0" stroke="#b9a888" strokeWidth="1.6" />
          <path d="M128 -2 L136 0 L128 2" stroke="#b9a888" strokeWidth="1.4" fill="none" />
          {[46, 70, 94, 118].map((x, i) => (
            <g key={x}>
              <rect x={x - 10} y="-9" width="20" height="18" rx="4" fill={i === 1 || i === 3 ? fill('matcha') : fill('shrimp')} stroke="#a96b3e" strokeWidth="0.7" />
              <path d={`M${x - 6} -5 L${x + 5} -5`} stroke="#ffe0b5" strokeWidth="1.2" opacity="0.6" />
            </g>
          ))}
        </g>
      )
      return (
        <g>
          {skewer(62)}
          {skewer(78)}
        </g>
      )
    }

    case 'udon': {
      return (
        <g>
          <path d="M24 54 Q80 122 136 54 Z" fill={fill('ceramic')} stroke="#8b8272" strokeWidth="1" />
          <ellipse cx="80" cy="54" rx="56" ry="16" fill={fill('ceramic')} stroke="#8b8272" strokeWidth="1" />
          <ellipse cx="80" cy="55" rx="49" ry="12" fill="#b58a4c" />
          <path
            d="M40 55 q8 -8 17 -1 t18 -1 t18 1 t18 -2 M44 61 q9 -6 18 0 t18 0 t18 0"
            stroke="#f5e2ae"
            strokeWidth="3.4"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M96 45 q10 -4 14 6 q-9 5 -16 -1Z" fill="#3f6236" />
          <circle cx="65" cy="49" r="1.5" fill="#6f9a4c" />
          <circle cx="76" cy="52" r="1.2" fill="#6f9a4c" />
          <path d="M36 82 Q80 110 124 82" stroke="#b44832" strokeWidth="2.4" fill="none" opacity="0.75" />
        </g>
      )
    }

    case 'mochi': {
      const ball = (x: number, y: number, matcha: boolean) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <ellipse cy="7" rx="14" ry="4" fill="#000" opacity="0.2" />
          <circle r="13" fill={matcha ? fill('matcha') : fill('rice')} stroke={matcha ? '#5f8344' : '#cfc3ad'} strokeWidth="0.8" />
          <path d="M-7 -6 Q-2 -10 4 -7" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.6" fill="none" />
          {matcha && <circle cx="3" cy="4" r="1" fill="#e6efcf" opacity="0.6" />}
        </g>
      )
      return (
        <g>
          {ball(52, 66, false)}
          {ball(80, 72, true)}
          {ball(108, 65, false)}
          <path d="M96 49 q4 -3 7 1" stroke="#9c7b46" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </g>
      )
    }

    case 'dorayaki': {
      return (
        <g>
          <ellipse cx="80" cy="76" rx="34" ry="10" fill="#a9693d" />
          <ellipse cx="80" cy="68" rx="34" ry="12" fill={fill('gold')} stroke="#ac7a42" strokeWidth="0.9" />
          <path d="M46 65 Q80 73 114 65" stroke="#8d4f31" strokeWidth="4" fill="none" />
          <ellipse cx="80" cy="57" rx="33" ry="12" fill={fill('gold')} stroke="#ac7a42" strokeWidth="0.9" />
          <path d="M60 52 Q70 48 82 51" stroke="#ffe8b6" strokeWidth="1.4" fill="none" opacity="0.7" />
          <circle cx="98" cy="55" r="1" fill="#a46a35" />
          <circle cx="70" cy="60" r="1" fill="#a46a35" />
        </g>
      )
    }

    case 'matcha': {
      return (
        <g>
          <path d="M63 38 L97 38 L93 86 Q80 92 67 86Z" fill="#e9eee6" opacity="0.22" stroke="#cfd8c9" strokeWidth="1" />
          <path d="M66 48 L94 48 L91 84 Q80 89 69 84Z" fill={fill('matcha')} opacity="0.95" />
          <path d="M66 48 Q80 43 94 48 Q80 53 66 48Z" fill="#dce9bf" opacity="0.9" />
          <path d="M72 62 q8 -4 16 0" stroke="#e6f0cd" strokeWidth="1.3" fill="none" opacity="0.55" />
          <path d="M62 38 L98 38" stroke="#d8dfd1" strokeWidth="2" strokeLinecap="round" />
          <path d="M104 32 q5 -7 2 -13 M112 34 q6 -8 3 -15" stroke="#cfd8c9" strokeWidth="1.2" fill="none" opacity="0.45" strokeLinecap="round" />
          <circle cx="58" cy="88" r="2" fill="#8fae63" />
        </g>
      )
    }

    case 'sake': {
      return (
        <g>
          <path d="M60 34 Q60 28 66 28 L80 28 L80 40 Q86 46 86 56 L86 82 Q80 88 66 84 Q58 80 58 72 L58 50 Q58 42 60 34Z" fill={fill('ceramic')} stroke="#a89c89" strokeWidth="1" />
          <path d="M66 28 L80 28 L80 40 Q73 44 66 40Z" fill={fill('gold')} />
          <rect x="62" y="30" width="18" height="8" rx="2" fill="#b44832" opacity="0.85" />
          <path d="M64 62 Q74 66 84 62" stroke="#b44832" strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M98 62 L118 62 L115 82 Q108 87 101 82Z" fill="#e9e5da" opacity="0.5" stroke="#cfc7b6" strokeWidth="0.9" />
          <ellipse cx="108" cy="62" rx="10" ry="3" fill="#f3eddf" opacity="0.7" />
          <path d="M104 50 q5 -6 2 -11 M112 51 q5 -7 2 -12" stroke="#cfc7b6" strokeWidth="1.1" fill="none" opacity="0.45" strokeLinecap="round" />
        </g>
      )
    }
  }
}
