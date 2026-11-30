import './astronaut-cat.css'

const fur = '#292830'
const softFur = '#41404b'

function CatSpeech({ line, children }) {
  return (
    <g className={`cat-speech cat-speech--${line}`}>
      <path fill="#fff1d7" strokeWidth="3.2" d="M85-73h70a13 13 0 0 1 0 26H93l-12 7 3-9a13 13 0 0 1 1-24Z" />
      <text x="120" y="-55" textAnchor="middle" fill="var(--outline)" stroke="none">{children}</text>
    </g>
  )
}

export function AstronautCat({ stemX, stemTop, stemRise, bend, viewportBottom, onComplete }) {
  return (
    <g
      className="astronaut-cat"
      style={{
        '--cat-stem-x': `${stemX}px`,
        '--cat-stem-top': `${stemTop}px`,
        '--cat-stem-rise': stemRise,
        '--cat-stem-bend': `${bend}px`,
        '--cat-entry-drop': viewportBottom - stemTop + 114,
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onComplete()
      }}
      aria-hidden="true"
    >
      <g className="cat-body" strokeWidth="4">
        <path
          fill={fur}
          d="M49 39c18 4 27-7 21-21-2-5 2-9 6-7 9 6 10 23 1 34-6 7-16 10-29 8Z"
        />
        <path
          fill={fur}
          d="M21-1c12-7 30-2 37 12 7 13 4 31-5 42-10 11-29 8-38-5C6 34 7 7 21-1Z"
        />
        <path fill={softFur} stroke="none" d="M29 16c9-1 17 7 17 17 0 7-4 11-10 11-10 0-17-11-15-20 1-5 4-7 8-8Z" />
        <path className="cat-paw cat-paw--far" fill={fur} d="M24 28C18 40 9 37 2 36c-6-1-9 2-8 6 0 6 7 8 14 8 11 0 20-6 23-14Z" />
        <path className="cat-paw cat-paw--near" fill={fur} d="M24 3C18 4 8 0 3-4c-6-5-12-2-12 3 0 8 19 17 32 13Z" />
        <path className="cat-paw cat-paw--near" fill={softFur} d="M47 45c-3 8-15 13-23 14-9 0-13-2-13-6 0-5 6-7 13-7 6-1 8-3 11-8" />
        <circle cx="31" cy="-29" r="35" fill="#c1d7e1" strokeWidth="4.5" />
        <path
          fill={fur}
          d="M11-33l2-21 15 12c5-1 10 0 13 1l13-11 2 22c4 8 1 17-6 22-8 5-26 5-34-1-8-6-10-15-5-24Z"
        />
        <path fill="#bb8996" stroke="none" d="m16-47 8 6-8 4Zm35 1 2 10-8-4Z" />
        <g className="cat-eyes" stroke="none">
          <g fill="#fff0bb">
            <ellipse cx="22" cy="-27" rx="4.6" ry="5.9" />
            <ellipse cx="43" cy="-26" rx="4.6" ry="5.9" />
          </g>
          <g fill={fur}>
            <ellipse cx="21" cy="-27" rx="1.7" ry="3.4" />
            <ellipse cx="42" cy="-26" rx="1.7" ry="3.4" />
          </g>
        </g>
        <path fill="#e6aeb5" stroke="none" d="M28-19q5-5 10 0-2 4-5 4t-5-4Z" />
        <path fill="none" stroke="#c5aeb3" strokeWidth="1.8" d="M33-15c-1 4-4 5-7 3m7-3c1 4 4 5 7 3m-29-8-5-2m5 7-5 1m50-5 5-1m-6 6 5 2" />
        <path fill="none" stroke="#edf5f7" strokeWidth="3.1" d="M4-44c3-7 9-12 16-14m4-1h2" />
        <path fill="#f3e5cf" d="M11-2c10 4 29 5 40 0l-2 11c-10 4-25 4-36 0Z" />
      </g>
      <CatSpeech line="first">Ursakta</CatSpeech>
      <CatSpeech line="second">Vi ses</CatSpeech>
    </g>
  )
}
