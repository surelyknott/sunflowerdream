import { groundAltitudeY, plantedBloomCenterY } from '../verticalWorld'
import { AstronautCat } from './AstronautCat'

const rootX = 168
const groundY = groundAltitudeY
const leafStart = 60
const leafGap = 123

export function plantedFlowerPose(height) {
  const sway = 9 + 64 * (1 - Math.exp(-height / 840))
  const stemSpan = 115 + height
  return {
    x: 181,
    y: plantedBloomCenterY + 4 - height,
    stemSpan,
    tilt: Math.atan(sway / stemSpan),
  }
}

export function Sunflower({ x, y, bounce = 1 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="sunflower-stem">
        <path fill="none" strokeWidth="7" d="M0 8c-5 36-11 81-13 115" />
        <path fill="none" stroke="#849852" strokeWidth="2.5" d="M0 8c-5 36-11 81-13 115" />
        <path fill="var(--leaf)" strokeWidth="4.5" d="M-5 62C3 47 15 40 27 45 22 57 9 66-5 62Z" />
      </g>
      <g className="sunflower-head">
        <g transform={bounce === 1 ? undefined : `translate(0 8) scale(${bounce}) translate(0 -8)`}>
          <path
            fill="#ffc629"
            strokeWidth="5"
            d="M-9-27C-9-38-3-45 4-45c7 0 10 9 9 19 7-8 15-12 20-6 6 5 2 13-4 19 10-2 17 1 17 7 0 7-8 11-18 12 10 3 15 9 12 15-4 7-13 6-21 2 3 10 1 17-5 19C6 44 2 36 0 27c-4 10-10 17-17 13-7-3-6-11-2-20-9 5-17 5-21-1-4-6 1-12 11-16-10-1-17-5-16-12 1-6 9-9 18-7-6-8-7-16-1-20 6-4 13 1 19 9Z"
            transform="translate(0 -2) scale(.91)"
          />
          <path
            fill="none"
            stroke="#ffdc63"
            strokeWidth="3"
            d="M-20-26c-2-3-4-5-6-5m29 4c1-4 1-8-1-10m18 15c3-4 6-5 8-4m-53 16c-4-1-7-1-9 0"
          />
          <circle cx="0" cy="-4" r="17" fill="#754d35" strokeWidth="5.5" />
        </g>
      </g>
    </g>
  )
}

function StemExtension({ height, camera, bend }) {
  const stem = `M${rootX} ${groundY}C${rootX + bend} ${groundY - height / 3} ${rootX - bend} ${groundY - height * 2 / 3} ${rootX} ${groundY - height}`
  // Skip leaves well below the view as the camera climbs.
  const firstLeaf = Math.max(0, Math.floor((camera - 160 - leafStart) / leafGap))
  const lastLeaf = Math.floor((height - 18 - leafStart) / leafGap)
  const leaves = []

  for (let index = firstLeaf; index <= lastLeaf; index += 1) {
    const rise = leafStart + index * leafGap
    const t = rise / height
    const x = rootX + 3 * bend * t * (1 - t) * (1 - 2 * t)
    const direction = index % 2 ? 1 : -1
    const size = 0.86 + (index % 3) * 0.11

    leaves.push(
      <g key={index} transform={`translate(${x} ${groundY - rise}) scale(${direction * size} ${size})`}>
        <g className="growth-leaf">
          <path fill="var(--leaf)" strokeWidth="4.5" d="M0 0c9-17 25-28 43-24-2 15-18 28-43 24Z" />
          <path fill="none" stroke="#788846" strokeWidth="2.1" d="M5-3c7-7 15-12 24-15" />
        </g>
      </g>,
    )
  }

  return (
    <g>
      <path fill="none" strokeWidth="7" d={stem} />
      <path fill="none" stroke="#849852" strokeWidth="2.5" d={stem} />
      {leaves}
    </g>
  )
}

export function PlantedSunflower({ height, camera, bounce, flower, cat, viewportBottom, onCatComplete }) {
  const bend = Math.min(27, height * 0.09)

  return (
    <g className="planted-sunflower">
      <g className="planted-bloom">
        <g className="flower-sway">
          {height > 0 && <StemExtension height={height} camera={camera} bend={bend} />}
          <g className="flower-tip" style={{ '--tip-base-y': `${groundY - height}px` }}>
            <Sunflower x={flower.x} y={flower.y} bounce={bounce} />
          </g>
          {cat && (
            <AstronautCat
              stemX={rootX}
              stemTop={groundY - height}
              stemRise={height}
              bend={bend}
              viewportBottom={viewportBottom - camera}
              onComplete={onCatComplete}
            />
          )}
        </g>
      </g>
      <path fill="#c49a77" strokeWidth="3.4" d="M148 1009c7-5 11-9 20-9s14 4 21 9Z" />
      <path
        className="plant-flecks"
        fill="none"
        stroke="#a87352"
        strokeWidth="3.5"
        d="m146 1001-5-4m50 3 6-3"
      />
    </g>
  )
}
