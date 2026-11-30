export function SceneryCloud() {
  return (
    <g className="scenery-cloud">
      <path
        fill="#fff2dd"
        strokeWidth="3.6"
        d="M-68 21c-14 0-24-8-24-20 0-13 14-23 28-22 6 0 11 1 16 3 8-15 24-25 42-24 20 0 37 11 43 29 6-4 13-6 20-5 15 1 28 11 28 22 0 10-9 17-24 17Z"
      />
    </g>
  )
}

export function Bird() {
  return (
    <g className="scenery-bird" strokeWidth="3.5">
      <path fill="#ecc46e" d="m26-3 11 5-11 5Z" />
      <path fill="#eeeaf4" d="m-15 3-13-6 5 13 10 4C-5 23 9 22 20 14c7-5 10-14 5-21-4-6-13-7-19-1-3 3-4 8-9 10-3 1-7 1-12 1Z" />
      <path className="bird-wing" fill="#babbd1" d="M8 12C-2 15-12 9-16 0c10-1 22 3 24 12Z" />
      <circle cx="20" cy="-3" r="2.2" fill="var(--outline)" stroke="none" />
    </g>
  )
}

export function Plane() {
  return (
    <g className="scenery-plane" strokeWidth="4">
      <path fill="#91b6d6" d="m-5-10-17-25 12-1 32 25m-72 1-11-16 9-1 23 16" />
      <path fill="#fff2dd" d="M-60-12c18-2 49-3 83-3 16 0 31 4 37 12 5 8-8 17-23 18H-26c-20 0-32-8-34-20Z" />
      <path fill="#9cc0dc" strokeWidth="3" d="M38-12c9 1 16 4 20 8l-16 3-9-3Z" />
      <path fill="#a4bfdb" d="M21 4-8 31l-20-1L-9 6Z" />
      <g fill="#6d8eaf" stroke="none">
        <circle cx="-34" cy="-5" r="2.8" />
        <circle cx="-22" cy="-5" r="2.8" />
        <circle cx="-10" cy="-5" r="2.8" />
      </g>
    </g>
  )
}

export function Satellite() {
  return (
    <g transform="rotate(22)" strokeWidth="4.5">
      <path fill="none" d="M-42 0h84M0 17v13m-8 0H8" />
      <g fill="#91b8df">
        <rect x="-48" y="-11" width="34" height="22" rx="2" />
        <rect x="14" y="-11" width="34" height="22" rx="2" />
      </g>
      <path fill="none" stroke="#6286b4" strokeWidth="2.4" d="M-31-9V9m-15-9h30M31-9V9M16 0h30" />
      <rect x="-12" y="-18" width="24" height="36" rx="5" fill="#fdf1de" />
      <path fill="none" stroke="#cbab90" strokeWidth="2.5" d="M-5-10h10" />
    </g>
  )
}

export function Moon() {
  return (
    <g>
      <circle r="44" fill="#fff0d6" strokeWidth="5" />
      <g fill="none" stroke="#d8b489" strokeWidth="3.8">
        <circle cx="-16" cy="-8" r="9" />
        <circle cx="13" cy="-19" r="5" />
        <circle cx="13" cy="15" r="7" />
      </g>
    </g>
  )
}

export function RingedPlanet() {
  return (
    <g transform="rotate(-19)" strokeWidth="4.8">
      <ellipse rx="62" ry="13" fill="#f5d7a9" />
      <circle r="36" fill="#edb6aa" />
      <path fill="none" stroke="#db9c95" strokeWidth="3" d="M-22-14c9-5 24-7 38-3m-28 38c10 1 20-1 30-5" />
      <path fill="#f5d7a9" d="M-62 0C-57 8-29 11 0 11S57 8 62 0c0 10-25 17-62 17S-62 10-62 0Z" />
    </g>
  )
}

export function Ufo() {
  return (
    <g strokeWidth="4">
      <path fill="#b6b6d8" d="M-23-6c2-18 10-26 23-26S22-24 24-6Z" />
      <path fill="none" stroke="#e5e0f0" strokeWidth="3" d="M-14-16c1-4 4-7 8-8" />
      <path fill="#8fa7b1" d="M-40 5c8 12 24 19 40 19s32-7 40-19Z" />
      <path fill="#c6d5d2" d="M-51 3c0-10 22-17 51-17s51 7 51 17S29 18 0 18-51 13-51 3Z" />
      <path fill="none" stroke="#849fa6" strokeWidth="2.5" d="M-37-1c19 7 55 7 74 0" />
      <g fill="#fff0bc" stroke="none">
        <circle cx="-24" cy="8" r="3.4" />
        <circle cx="0" cy="11" r="3.4" />
        <circle cx="24" cy="8" r="3.4" />
      </g>
    </g>
  )
}
