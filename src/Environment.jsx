import { groundAltitudeY, scenery, skyColors, starField } from './verticalWorld'
import { Bird, Moon, Plane, RingedPlanet, Satellite, SceneryCloud, Ufo } from './illustrations/SkyScenery'
import './environment.css'

const artwork = {
  bird: Bird,
  cloud: SceneryCloud,
  moon: Moon,
  plane: Plane,
  planet: RingedPlanet,
  satellite: Satellite,
}

const topToBottomColors = [...skyColors].reverse()

function fadeIn(value) {
  const progress = Math.max(0, Math.min(1, value))
  return progress * progress * (3 - 2 * progress)
}

export function AltitudeSky({ camera, view }) {
  const topAltitude = groundAltitudeY + camera - view.top
  const visibleHeight = view.bottom - view.top
  const opacity = fadeIn((topAltitude - skyColors[0][0]) / 360) * fadeIn((camera - 60) / 210)
  if (!opacity) return null

  const stops = topToBottomColors.map(([altitude, color]) => {
    const offset = (topAltitude - altitude) / visibleHeight * 100
    return `${color} ${offset}%`
  })

  return <div className="altitude-sky" aria-hidden="true" style={{ opacity, background: `linear-gradient(${stops.join(', ')})` }} />
}

function starVariation(row, column, seed) {
  const value = Math.sin(row * 51.37 + column * 19.57 + seed * 71.39) * 26873.91
  return value - Math.floor(value)
}

function Stars({ camera, view }) {
  const { startsAt, rowHeight, columnWidth, depth } = starField
  const lift = camera * depth
  const topAltitude = groundAltitudeY + lift - view.top
  if (topAltitude < startsAt - rowHeight) return null

  const bottomAltitude = groundAltitudeY + lift - view.bottom
  const firstRow = Math.max(0, Math.floor((bottomAltitude - startsAt) / rowHeight) - 1)
  const lastRow = Math.ceil((topAltitude - startsAt) / rowHeight)
  const firstColumn = Math.floor(view.left / columnWidth) - 1
  const lastColumn = Math.ceil(view.right / columnWidth)
  const dots = []

  for (let row = firstRow; row <= lastRow; row += 1) {
    for (let column = firstColumn; column <= lastColumn; column += 1) {
      const altitude = startsAt + (row + starVariation(row, column, 1)) * rowHeight
      const x = (column + starVariation(row, column, 2)) * columnWidth
      const size = starVariation(row, column, 3)
      const brightness = fadeIn((altitude - startsAt) / 880)
      dots.push(
        <circle
          key={`${row}:${column}`}
          cx={x}
          cy={groundAltitudeY - altitude}
          r={1.7 + size * 1.8}
          opacity={brightness * (0.35 + size * 0.59)}
        />,
      )
    }
  }

  return <g className="space-stars" transform={`translate(0 ${lift})`} fill="#fff2d9">{dots}</g>
}

export function Environment({ camera, view }) {
  const opacity = fadeIn((camera - 64) / 180)
  if (!opacity) return null

  return (
    <g className="environment" opacity={opacity} aria-hidden="true">
      <Stars camera={camera} view={view} />
      <g className="ink">
        {scenery.map(({ id, kind, altitude, x, scale, depth }) => {
          const y = groundAltitudeY - altitude + camera * depth
          if (y < view.top - 160 || y > view.bottom + 120) return null
          const Illustration = artwork[kind]
          return (
            <g key={id} data-scenery={id} transform={`translate(${x} ${y}) scale(${scale})`}>
              <Illustration />
            </g>
          )
        })}
      </g>
    </g>
  )
}

export function UfoEncounter({ flower, camera, view, onComplete }) {
  return (
    <g
      className="ufo-target"
      aria-hidden="true"
      style={{
        '--ufo-arrival-x': `${view.right - flower.x + 96}px`,
        '--ufo-departure-x': `${view.left - flower.x - 180}px`,
        '--ufo-top-clearance': `${view.top - camera + 132}px`,
      }}
    >
      <g className="ufo-pass" onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onComplete()
      }}>
        <path
          className="ufo-scan"
          fill="#b3e0cb"
          fillOpacity=".23"
          d="M-12 15H10L-23 112q-34 13-70 0Z"
        />
        <g className="ink"><Ufo /></g>
      </g>
    </g>
  )
}
