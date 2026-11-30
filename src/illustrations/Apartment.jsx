import { BalconyBoy, BalconyBoyHands, Girl, GirlHands } from './Characters'

function GroundPlant() {
  return (
    <g transform="translate(310 873)">
      <path
        fill="var(--leaf)"
        d="M26 88C9 88 5 77 14 67 1 61-2 48 4 40c6-9 15-9 26-5-2-15 6-27 18-30 15-3 25 10 25 27 9-10 22-5 25 6 4 14-3 30-10 45Z"
      />
      <path fill="none" strokeWidth="4.5" d="M52 89c-1-11-6-22-13-29m19 29c2-9 7-20 12-28" />
      <path fill="#df9b69" d="m27 89 8 47h57l9-47Z" />
      <path fill="#ecaa78" d="M26 86h76v14H26a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Z" />
    </g>
  )
}

function BalconyPlant() {
  return (
    <g transform="translate(488 530)" strokeWidth="4.5">
      <path fill="#d89161" d="m3 62 10 58h69l8-58Z" />
      <rect x="0" y="58" width="91" height="13" rx="4" fill="#edab77" />
      <path
        fill="#a7b064"
        d="M35 35c-9 7-22 14-27 8-6-7 2-20 11-23 5-3 11-3 16 1 1-14 7-21 16-20 10 1 15 9 14 23 6-9 13-11 18-7 8 5 7 15 1 21-4 4-7 4-12 3 8 9 9 19 3 27-6 7-15 4-19-4-2 12-11 17-17 11-6-4-7-13-3-22-9 5-14 1-14-5 0-5 6-10 13-13Z"
      />
      <path fill="none" d="M49 31c9 6 10 19 8 38 0 15 3 34 3 58m-13-96c-2-1-5 0-7 2" />
      <path
        fill="#a7b064"
        d="M13 65c-9 3-14 11-13 19 1 7 9 8 15 3 6-5 7-14 4-20-1-3-3-3-6-2Zm42 11c-7-13-18-12-26-1-7 10-7 18-1 21 7 3 13-2 17-8 2 8 11 12 19 7 7-5 0-16-9-19Zm4 22c-8 3-13 11-12 19 1 7 9 8 14 3 7 7 16 2 15-5-1-8-9-17-17-17Zm0 25c-5 5-9 12-7 18 2 8 8 8 12 3 4-6 1-14-5-21Z"
      />
    </g>
  )
}

export function Apartment() {
  return (
    <g>
      <defs>
        <linearGradient id="facade" x2="1" y2=".45">
          <stop stopColor="#f5d8b7" />
          <stop offset="1" stopColor="#ffe8c9" />
        </linearGradient>
        <linearGradient id="window-light" x2=".4" y2="1">
          <stop stopColor="#ffd087" />
          <stop offset="1" stopColor="#ffe3ab" />
        </linearGradient>
      </defs>

      <GroundPlant />

      <path fill="url(#facade)" d="M396 312 733 238v771H396Z" />
      <path fill="#dfbc9d" d="m733 238 52 34v737h-52Z" />
      <path fill="#b49a88" d="M378 292 733 213l52 32v40l-52-26-357 79c-5 1-7-2-7-7v-27c0-6 3-10 9-12Z" />
      <path fill="none" d="M733 213v46" />
      <path fill="#d5a980" stroke="none" opacity=".22" d="M399 337 730 263v27l-331 72Z" />

      <path fill="var(--cream)" d="M452 394 560 374v201H452Z" />
      <path fill="url(#window-light)" d="m469 409 91-17v183h-91Z" />
      <path fill="#cf9b73" stroke="none" opacity=".22" d="M398 688h188l-12 37c-1 4-4 6-10 6H398Z" />

      <g className="girl-arrival">
        <Girl />
      </g>
      <BalconyBoy />
      <path fill="none" strokeWidth="7" d="M346 570v90m30-90v90m29-90v90m30-90v90m29-90v90m29-90v90m29-90v90m29-90v90m28-90v90" />
      <rect x="332" y="556" width="255" height="20" rx="3" fill="#9b9288" />
      <rect x="332" y="654" width="255" height="40" rx="2" fill="#ffe7c9" />
      <g className="girl-arrival">
        <GirlHands />
      </g>
      <BalconyBoyHands />
      <BalconyPlant />

      <rect x="445" y="904" width="124" height="30" rx="5" fill="#c69770" opacity=".17" stroke="none" />
      <rect x="452" y="767" width="108" height="132" rx="2" fill="url(#window-light)" />
      <path fill="none" d="M506 769v126m-52-63h104" />
      <rect x="439" y="897" width="130" height="23" rx="2" fill="var(--cream)" />
    </g>
  )
}
