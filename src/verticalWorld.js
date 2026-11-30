export const groundAltitudeY = 1009
export const plantedBloomCenterY = 882

// Distances are SVG units. The first three milestones still use the early tap sequence.
export const aboveRoofGrowth = {
  firstStep: 132,
  acceleration: 22,
  curve: 2,
  maximumStep: 520,
}

export const skyColors = [
  [1880, '#a8d8ea'],
  [2500, '#8ca8dd'],
  [3080, '#737fc0'],
  [3680, '#56588e'],
  [4240, '#383c67'],
  [4790, '#242841'],
  [5460, '#1c2039'],
  [7300, '#1c2039'],
  [7850, '#141728'],
  [8640, '#090b15'],
  [9040, '#080a12'],
]

// Altitudes are measured from the pavement. Lower depth values move more slowly with the camera.
export const scenery = [
  { id: 'roof-cloud', kind: 'cloud', altitude: 1250, x: 292, scale: .78, depth: .93 },
  { id: 'bird', kind: 'bird', altitude: 1570, x: 348, scale: 1, depth: .98 },
  { id: 'small-cloud', kind: 'cloud', altitude: 1910, x: 26, scale: .63, depth: .91 },
  { id: 'wide-cloud', kind: 'cloud', altitude: 2310, x: 412, scale: 1.18, depth: .96 },
  { id: 'plane', kind: 'plane', altitude: 2750, x: 389, scale: 1, depth: .98 },
  { id: 'high-cloud', kind: 'cloud', altitude: 3210, x: 67, scale: .98, depth: .93 },
  { id: 'last-cloud', kind: 'cloud', altitude: 3740, x: 446, scale: .68, depth: .91 },
  { id: 'satellite', kind: 'satellite', altitude: 4630, x: 443, scale: 1, depth: .98 },
  { id: 'moon', kind: 'moon', altitude: 5590, x: 102, scale: 1, depth: .91 },
  { id: 'ringed-planet', kind: 'planet', altitude: 6700, x: 434, scale: 1, depth: .92 },
]

export const starField = { startsAt: 4140, rowHeight: 316, columnWidth: 151, depth: .94 }
export const encounters = [
  { id: 'ufo', altitude: 8820 },
  { id: 'cat', altitude: 10200 },
]
