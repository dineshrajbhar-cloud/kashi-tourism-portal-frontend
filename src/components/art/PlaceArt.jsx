import { useId } from 'react'
import { hashString, seededRandom } from '@/utils/seeded'
import { BOAT_PATH, domePath, spirePath } from './shapes'

const TONES = [
  // dawn
  { sky: ['#2f2c5c', '#c0517a', '#ffb35c'], sun: '#fff0c0', far: '#9a5a8c', near: '#3a2559', steps: ['#3a2559', '#6b3f6f'], water: ['#e9965a', '#5f3b78', '#2a2557'] },
  // golden hour
  { sky: ['#fff1cf', '#ffc477', '#f08a4b'], sun: '#fffbe8', far: '#d68a63', near: '#7a3f3a', steps: ['#7a3f3a', '#b46a52'], water: ['#f7b061', '#c4694f', '#6b3f6b'] },
  // dusk
  { sky: ['#1d1a4a', '#5b3d86', '#f08a4b'], sun: '#ffe6a8', far: '#7a4a8e', near: '#241640', steps: ['#241640', '#4b2d63'], water: ['#d9773f', '#4b2d6f', '#1b1840'] },
  // clear day on the Ganga
  { sky: ['#bfe6ea', '#fdeccb', '#f6bf6b'], sun: '#fffdf2', far: '#86b8c0', near: '#2f6a78', steps: ['#2f6a78', '#5a9aa6'], water: ['#8fd0d6', '#3f98a6', '#1f5f73'] },
]

const W = 400
const H = 300

function GhatScene({ tone, random, id }) {
  const sunX = 80 + random() * 240
  const horizon = 176

  const spires = Array.from({ length: 5 }, (_, i) => ({
    x: 30 + i * 82 + random() * 30,
    w: 22 + random() * 14,
    h: 38 + random() * 44,
  }))
  const blocks = []
  for (let x = -10; x < W; ) {
    const w = 30 + random() * 46
    blocks.push({ x, w, h: 18 + random() * 28, dome: random() > 0.6 })
    x += w + 2
  }
  const steps = Array.from({ length: 6 }, (_, i) => horizon + 8 + i * 7)
  const boatX = 70 + random() * 260

  return (
    <>
      <circle cx={sunX} cy={horizon - 26} r="64" fill={`url(#${id('sun')})`} opacity="0.85" />
      <circle cx={sunX} cy={horizon - 26} r="19" fill={tone.sun} />
      <g fill={tone.far} opacity="0.6">
        {spires.map((s, i) => (
          <path key={i} d={spirePath(s.x, horizon, s.w, s.h)} />
        ))}
      </g>
      <g fill={tone.near}>
        {blocks.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={horizon - b.h} width={b.w} height={b.h + 10} />
            {b.dome && <path d={domePath(b.x + b.w / 2, horizon - b.h, 12, 9)} />}
          </g>
        ))}
      </g>
      {steps.map((y, i) => (
        <rect key={y} x="0" y={y} width={W} height="8" fill={tone.steps[i % 2]} opacity={0.8 + i * 0.03} />
      ))}
      <rect x="0" y="226" width={W} height={H - 226} fill={`url(#${id('water')})`} />
      <g fill={tone.sun} opacity="0.5">
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={sunX} cy={232 + i * 14} rx={46 - i * 9} ry="2" />
        ))}
      </g>
      <g transform={`translate(${boatX} 262)`}>
        <g className="animate-drift" style={{ animationDuration: '24s' }}>
          <path d={BOAT_PATH} fill={tone.near} />
          <path d="M -12 -7 L -8 -17 L 10 -17 L 14 -7 Z" fill={tone.near} opacity="0.9" />
        </g>
      </g>
    </>
  )
}

function TempleScene({ tone, random, id }) {
  const centerX = 200
  const base = 212
  const mainH = 132 + random() * 18
  const mainW = 92
  const tipY = base - mainH

  return (
    <>
      <circle cx={centerX} cy={tipY + 52} r="92" fill={`url(#${id('sun')})`} opacity="0.9" />
      <circle cx={centerX} cy={tipY + 54} r="24" fill={tone.sun} opacity="0.95" />

      <g fill={tone.far} opacity="0.55">
        <path d={spirePath(52, base, 54, 70)} />
        <path d={spirePath(348, base, 54, 76)} />
        <path d={spirePath(118, base, 38, 54)} />
        <path d={spirePath(282, base, 38, 50)} />
      </g>

      <rect x="0" y={base - 4} width={W} height={H - base + 4} fill={tone.near} />
      <rect x="0" y={base - 4} width={W} height="4" fill={tone.sun} opacity="0.25" />

      {/* main shikhara */}
      <g fill={tone.near}>
        <path d={spirePath(centerX, base, mainW, mainH)} />
        <rect x={centerX - mainW * 0.62} y={base - 26} width={mainW * 1.24} height="30" />
        <rect x={centerX - mainW * 0.78} y={base - 6} width={mainW * 1.56} height="10" />
        <rect x={centerX - mainW * 0.95} y={base + 2} width={mainW * 1.9} height="10" />
      </g>
      <g stroke={tone.sun} strokeOpacity="0.2" strokeWidth="1.2" fill="none">
        <path d={`M ${centerX} ${tipY + 6} C ${centerX - 6} ${base - 70}, ${centerX - 18} ${base - 40}, ${centerX - 22} ${base - 26}`} />
        <path d={`M ${centerX} ${tipY + 6} C ${centerX + 6} ${base - 70}, ${centerX + 18} ${base - 40}, ${centerX + 22} ${base - 26}`} />
        <path d={`M ${centerX} ${tipY + 6} L ${centerX} ${base - 26}`} />
      </g>
      <g fill={tone.near}>
        {[0.34, 0.58, 0.8].map((t) => (
          <ellipse key={t} cx={centerX} cy={base - mainH * t} rx={mainW * (0.34 - t * 0.2)} ry="3.2" />
        ))}
        <circle cx={centerX} cy={tipY - 4} r="4.5" />
        <rect x={centerX - 1} y={tipY - 24} width="2" height="20" />
        <path d={`M ${centerX + 1} ${tipY - 24} l 16 5 l -16 5 Z`} fill="#d9402f" />
      </g>

      {/* doorway */}
      <path d={`M ${centerX - 9} ${base - 4} v -18 a 9 9 0 0 1 18 0 v 18 Z`} fill="#ffc873" opacity="0.92" />

      {/* lamps */}
      {[110, 140, 260, 290].map((x, i) => (
        <g key={x} className="animate-float" style={{ animationDelay: `${i * 0.7}s` }}>
          <circle cx={x} cy={base + 20} r="6" fill="#ffb23d" opacity="0.25" />
          <ellipse cx={x} cy={base + 21} rx="3.4" ry="1.8" fill="#6b2d1c" />
          <path d={`M ${x} ${base + 14} q 2.2 3 0 5.4 q -2.2 -2.4 0 -5.4 Z`} fill="#ffd27d" />
        </g>
      ))}
      <rect x="0" y={base + 34} width={W} height={H - base - 34} fill={`url(#${id('water')})`} opacity="0.35" />
    </>
  )
}

/**
 * Illustrated stand-in used wherever a place has no photo (or the photo fails to load).
 * The look is derived from the place so every destination keeps its own recognisable artwork.
 */
export default function PlaceArt({ type, seed = 0, label, className }) {
  const uid = useId().replace(/:/g, '')
  const id = (name) => `${name}-${uid}`
  const numericSeed = typeof seed === 'number' ? seed : hashString(String(seed))
  const tone = TONES[numericSeed % TONES.length]
  // The generator is deterministic, so the same place always gets the same artwork.
  const Scene = type === 'TEMPLE' ? TempleScene : GhatScene
  const scene = <Scene tone={tone} random={seededRandom(numericSeed * 31 + 5)} id={id} />

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={label ? `Illustration of ${label}` : 'Illustration of Varanasi'}
    >
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tone.sky[0]} />
          <stop offset="0.55" stopColor={tone.sky[1]} />
          <stop offset="1" stopColor={tone.sky[2]} />
        </linearGradient>
        <radialGradient id={id('sun')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={tone.sun} stopOpacity="0.95" />
          <stop offset="0.4" stopColor={tone.sky[2]} stopOpacity="0.6" />
          <stop offset="1" stopColor={tone.sky[2]} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('water')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tone.water[0]} />
          <stop offset="0.5" stopColor={tone.water[1]} />
          <stop offset="1" stopColor={tone.water[2]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id('sky')})`} />
      {scene}
    </svg>
  )
}
