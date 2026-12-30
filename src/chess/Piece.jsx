import { useId } from 'react'

// 직접 그린 기물입니다. body 는 몸통 색, trim 은 금색 장식입니다.
const SHAPES = {
  P: {
    body: (
      <>
        <path d="M37 78C40 66 45 58 44 48H56C55 58 60 66 63 78Z" />
        <circle cx="50" cy="32" r="14" />
        <rect x="35" y="44" width="30" height="7" rx="3.5" />
      </>
    ),
  },
  R: {
    body: (
      <>
        <path d="M33 78L38 43H62L67 78Z" />
        <path d="M29 20H39V27H45V20H55V27H61V20H71V36L65 45H35L29 36Z" />
      </>
    ),
    trim: <path d="M33 36H67" />,
  },
  N: {
    body: (
      <path d="M33 78C33 66 43 60 47 50C40 53 36 57 29 59C22 60 18 53 22 47C29 40 32 30 42 23L44 9L53 20C69 23 76 39 72 56C70 66 67 70 67 78Z" />
    ),
    trim: (
      <>
        <path d="M54 26C64 31 68 42 65 55" />
        <circle cx="42" cy="34" r="2.2" />
        <path d="M24 51L28 50" />
      </>
    ),
  },
  B: {
    body: (
      <>
        <path d="M35 78C41 68 44 60 43 51H57C56 60 59 68 65 78Z" />
        <path d="M50 17C63 26 69 40 59 49H41C31 40 37 26 50 17Z" />
        <rect x="35" y="47" width="30" height="7" rx="3.5" />
        <circle cx="50" cy="13" r="5" />
      </>
    ),
    trim: <path d="M56 27L47 40" />,
  },
  Q: {
    body: (
      <>
        <path d="M34 78C41 66 43 56 42 46H58C57 56 59 66 66 78Z" />
        <path d="M34 46L25 22L39 33L40 15L50 31L60 15L61 33L75 22L66 46Z" />
        <circle cx="25" cy="20" r="4.5" />
        <circle cx="40" cy="13" r="4.5" />
        <circle cx="60" cy="13" r="4.5" />
        <circle cx="75" cy="20" r="4.5" />
        <rect x="33" y="44" width="34" height="7" rx="3.5" />
      </>
    ),
    trim: <path d="M37 40H63" />,
  },
  K: {
    body: (
      <>
        <path d="M34 78C41 66 43 56 42 46H58C57 56 59 66 66 78Z" />
        <path d="M47 5H53V11H59V17H53V29H47V17H41V11H47Z" />
        <path d="M35 46C24 34 32 23 50 29C68 23 76 34 65 46Z" />
        <rect x="33" y="44" width="34" height="7" rx="3.5" />
      </>
    ),
    trim: <path d="M39 39C44 37 56 37 61 39" />,
  },
}

const TONES = {
  w: { stops: ['#fffdf6', '#efdfbc', '#b8965f'], line: '#5c4426', trim: '#a8781f' },
  b: { stops: ['#6e5a4e', '#2e211b', '#0d0806'], line: '#0a0604', trim: '#e0b35a' },
}

export default function Piece({ color, type, className = '' }) {
  const id = useId()
  const tone = TONES[color]
  const shape = SHAPES[type]

  return (
    <svg className={`piece ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="20" y1="0" x2="80" y2="100" gradientUnits="userSpaceOnUse">
          {tone.stops.map((stop, i) => (
            <stop key={stop} offset={i / 2} stopColor={stop} />
          ))}
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`} stroke={tone.line} strokeWidth="2" strokeLinejoin="round">
        {shape.body}
        <rect x="28" y="76" width="44" height="9" rx="4" />
        <rect x="21" y="84" width="58" height="11" rx="4" />
      </g>
      <g fill="none" stroke={tone.trim} strokeWidth="2.6" strokeLinecap="round">
        {shape.trim}
        <path d="M31 80.5H69" />
        <path d="M26 90H74" />
      </g>
    </svg>
  )
}
