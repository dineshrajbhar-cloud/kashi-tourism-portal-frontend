import { useId, useMemo } from 'react'
import { seededRandom } from '@/utils/seeded'
import { BOAT_PATH, domePath, spirePath } from './shapes'

const WIDTH = 1600
const HEIGHT = 900
const SUN = { x: 470, y: 500, r: 54 }
const SKYLINE_BASE = 585

/** Builds all positions once so the scene is identical on every render. */
function buildScene() {
  const random = seededRandom(7)
  const between = (min, max) => min + random() * (max - min)
  // Keep the skyline low in front of the sun so it stays visible
  const sunClearance = (x) => (Math.abs(x - SUN.x) < 150 ? 0.4 : 1)

  const stars = Array.from({ length: 70 }, () => ({
    x: between(0, WIDTH),
    y: between(10, 330),
    r: between(0.7, 1.9),
    delay: between(0, 4),
  }))

  const farSpires = []
  for (let x = 20; x < WIDTH; x += between(80, 130)) {
    farSpires.push({
      x,
      w: between(26, 46),
      h: between(60, 150) * sunClearance(x),
    })
  }

  const buildings = []
  for (let x = -30; x < WIDTH + 30; ) {
    const w = between(56, 130)
    const h = between(46, 135) * sunClearance(x + w / 2)
    const windows = []
    const cols = Math.max(2, Math.floor((w - 16) / 20))
    const rows = Math.max(1, Math.floor((h - 18) / 30))
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        windows.push({
          x: x + 12 + col * 20,
          y: SKYLINE_BASE - h + 16 + row * 30,
          lit: random() > 0.55,
        })
      }
    }
    buildings.push({ x, w, h, windows, dome: random() > 0.55, domeWidth: between(16, 28) })
    x += w + between(-6, 8)
  }

  const feature = [
    { x: 1010, w: 78, h: 270 },
    { x: 1215, w: 64, h: 215 },
    { x: 1390, w: 86, h: 305 },
    { x: 840, w: 52, h: 165 },
  ]

  const ripples = Array.from({ length: 46 }, () => ({
    x: between(0, WIDTH),
    y: between(720, 890),
    w: between(18, 70),
    delay: between(0, 4),
  }))

  const diyas = Array.from({ length: 16 }, () => ({
    x: between(60, WIDTH - 60),
    y: between(740, 885),
    delay: between(0, 5),
  }))

  const boats = [
    { x: 330, y: 770, scale: 1, duration: 26, delay: 0 },
    { x: 980, y: 800, scale: 1.25, duration: 31, delay: -8 },
    { x: 1360, y: 845, scale: 1.6, duration: 36, delay: -15 },
  ]

  return { stars, farSpires, buildings, feature, ripples, diyas, boats }
}

const STEP_COLORS = ['#2b1c49', '#33214f', '#3c2656', '#472c5d', '#533364', '#613b6b', '#704473', '#7f4e79', '#8b5780', '#96628a']

/** Panoramic illustration of the Varanasi ghats at dawn. Pure SVG, no image files. */
export default function HeroScene({ className }) {
  const uid = useId().replace(/:/g, '')
  const scene = useMemo(buildScene, [])
  const id = (name) => `${name}-${uid}`

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      role="img"
      aria-label="Illustration of the Varanasi ghats at sunrise, with temple spires, stepped ghats and boats on the Ganga"
    >
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f0d26" />
          <stop offset="0.2" stopColor="#2a2760" />
          <stop offset="0.38" stopColor="#7a3f86" />
          <stop offset="0.5" stopColor="#d6585a" />
          <stop offset="0.6" stopColor="#f39a4a" />
          <stop offset="0.7" stopColor="#ffd27d" />
          <stop offset="1" stopColor="#ffd27d" />
        </linearGradient>
        <radialGradient id={id('sun')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3c9" stopOpacity="1" />
          <stop offset="0.35" stopColor="#ffc86b" stopOpacity="0.65" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('river')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e98d52" />
          <stop offset="0.25" stopColor="#a5546f" />
          <stop offset="0.6" stopColor="#3b2b68" />
          <stop offset="1" stopColor="#15132e" />
        </linearGradient>
        <linearGradient id={id('haze')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27d" stopOpacity="0" />
          <stop offset="1" stopColor="#ffd27d" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <rect width={WIDTH} height={HEIGHT} fill={`url(#${id('sky')})`} />

      {scene.stars.map((star, index) => (
        <circle
          key={index}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill="#fff6dc"
          className="animate-twinkle"
          style={{ animationDelay: `${star.delay}s` }}
        />
      ))}

      {/* Sun */}
      <g className="animate-glow">
        <circle cx={SUN.x} cy={SUN.y} r="330" fill={`url(#${id('sun')})`} />
      </g>
      <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="#fff1bd" />

      {/* Distant spires in haze */}
      <g fill="#a2578b" opacity="0.5">
        {scene.farSpires.map((spire, index) => (
          <path key={index} d={spirePath(spire.x, SKYLINE_BASE, spire.w, spire.h)} />
        ))}
      </g>
      <rect x="0" y={SKYLINE_BASE - 90} width={WIDTH} height="95" fill={`url(#${id('haze')})`} />

      {/* Feature spires */}
      <g fill="#2a1c47">
        {scene.feature.map((spire, index) => (
          <g key={index}>
            <path d={spirePath(spire.x, SKYLINE_BASE, spire.w, spire.h)} />
            <rect x={spire.x - spire.w * 0.62} y={SKYLINE_BASE - 22} width={spire.w * 1.24} height="24" />
            <circle cx={spire.x} cy={SKYLINE_BASE - spire.h - 6} r="4" />
            <rect x={spire.x - 1} y={SKYLINE_BASE - spire.h - 30} width="2" height="24" />
            <path d={`M ${spire.x + 1} ${SKYLINE_BASE - spire.h - 30} l 20 6 l -20 6 Z`} fill="#d6585a" />
          </g>
        ))}
      </g>

      {/* Palace and ghat buildings */}
      {scene.buildings.map((b, index) => (
        <g key={index}>
          <rect x={b.x} y={SKYLINE_BASE - b.h} width={b.w} height={b.h + 6} fill="#3a2559" />
          <rect x={b.x - 3} y={SKYLINE_BASE - b.h - 5} width={b.w + 6} height="6" fill="#2d1c4b" />
          {b.dome && (
            <path d={domePath(b.x + b.w / 2, SKYLINE_BASE - b.h - 5, b.domeWidth, 14)} fill="#2d1c4b" />
          )}
          {b.windows.map((w, i) => (
            <path
              key={i}
              d={`M ${w.x} ${w.y + 14} v -8 a 4 4 0 0 1 8 0 v 8 Z`}
              fill={w.lit ? '#ffc873' : '#241640'}
              opacity={w.lit ? 0.85 : 0.9}
            />
          ))}
        </g>
      ))}

      {/* Stepped ghats */}
      {STEP_COLORS.map((color, index) => (
        <g key={color}>
          <rect x="0" y={SKYLINE_BASE + 4 + index * 13} width={WIDTH} height="14" fill={color} />
          <rect x="0" y={SKYLINE_BASE + 4 + index * 13} width={WIDTH} height="2" fill="#ffd9a0" opacity="0.14" />
        </g>
      ))}

      {/* River */}
      <rect x="0" y="720" width={WIDTH} height={HEIGHT - 720} fill={`url(#${id('river')})`} />
      <g className="animate-glow" fill="#ffe3a3">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <ellipse key={i} cx={SUN.x + (i % 2 ? 6 : -6)} cy={728 + i * 20} rx={150 - i * 15} ry="3" opacity={0.55 - i * 0.05} />
        ))}
      </g>
      <g stroke="#ffe3c2" strokeWidth="1.5" strokeLinecap="round">
        {scene.ripples.map((ripple, index) => (
          <line
            key={index}
            x1={ripple.x}
            x2={ripple.x + ripple.w}
            y1={ripple.y}
            y2={ripple.y}
            className="animate-twinkle"
            style={{ animationDelay: `${ripple.delay}s` }}
          />
        ))}
      </g>

      {/* Boats */}
      {scene.boats.map((boat, index) => (
        <g key={index} transform={`translate(${boat.x} ${boat.y}) scale(${boat.scale})`}>
          <g className="animate-drift" style={{ animationDuration: `${boat.duration}s`, animationDelay: `${boat.delay}s` }}>
            <path d={BOAT_PATH} fill="#1b1238" />
            <path d="M -14 -7 L -10 -20 L 12 -20 L 16 -7 Z" fill="#26194a" />
            <rect x="-1" y="-32" width="2" height="12" fill="#1b1238" />
            <circle cx="0" cy="-8" r="3" fill="#ffc873" opacity="0.9" />
          </g>
        </g>
      ))}

      {/* Floating diyas */}
      {scene.diyas.map((diya, index) => (
        <g key={index} className="animate-float" style={{ animationDelay: `${diya.delay}s` }}>
          <circle cx={diya.x} cy={diya.y} r="10" fill="#ffb23d" opacity="0.22" />
          <ellipse cx={diya.x} cy={diya.y + 2} rx="5" ry="2.6" fill="#8a3b22" />
          <path d={`M ${diya.x} ${diya.y - 7} q 3 4 0 7 q -3 -3 0 -7 Z`} fill="#ffd27d" />
        </g>
      ))}
    </svg>
  )
}
