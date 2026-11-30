import { GirlFace, GirlHair } from './illustrations/Characters'
import './bedroom.css'

function BedroomWindow() {
  return (
    <g>
      <rect x="63" y="315" width="166" height="157" rx="8" fill="#fff3df" />
      <rect x="77" y="329" width="138" height="129" rx="2" fill="#a8d8ea" strokeWidth="4" />
      <path fill="#fff0bb" stroke="none" d="M77 354a28 28 0 0 1 29-25H77Z" />
      <path fill="#fff1db" stroke="none" d="M151 377c-7 0-10-3-10-8 0-5 5-9 11-8 3-7 13-10 19-4 7-2 14 3 14 9 0 7-5 11-12 11Z" />
      <path fill="none" strokeWidth="4" d="M146 331v125m-67-63h134" />
      <rect x="54" y="461" width="184" height="15" rx="5" fill="#e6b995" strokeWidth="4" />
    </g>
  )
}

function BalconyDoor() {
  return (
    <g>
      <rect x="381" y="352" width="178" height="460" rx="6" fill="#fff1d9" />
      <rect x="396" y="367" width="147" height="434" rx="3" fill="#a8d8ea" strokeWidth="4.5" />
      <path fill="#fff2db" stroke="none" d="M451 456c-12 0-17-5-17-12 0-8 8-13 17-12 3-9 13-13 22-10 7-11 25-12 33 0 10-3 20 3 20 12 0 12-8 22-19 22Z" />
      <path fill="#f1cfad" stroke="none" d="M398 771h143v28H398Z" />
      <path fill="none" stroke="#63544b" strokeWidth="5" d="M406 672v89m27-89v89m27-89v89m27-89v89m27-89v89m26-89v89" />
      <rect x="397" y="661" width="145" height="13" rx="4" fill="#a39484" strokeWidth="4.5" />
      <rect x="398" y="759" width="144" height="12" rx="3" fill="#e9c4a5" strokeWidth="4.5" />
      <path fill="#f9dfbf" d="M387 362l23 26v387l-23 22Z" />
      <path fill="none" strokeWidth="4" d="M397 572v17" />
    </g>
  )
}

function BedFrame() {
  return (
    <g>
      <rect x="48" y="548" width="25" height="264" rx="11" fill="#c09173" />
      <rect x="66" y="598" width="244" height="170" rx="19" fill="#e9b98e" />
      <rect x="285" y="741" width="19" height="69" rx="6" fill="#c09173" />
      <path fill="#fff2dd" strokeWidth="4.5" d="M67 650c2-18 9-37 24-39l61-3c17 0 27 15 29 38l-22 16H86Z" />
      <path fill="none" stroke="#ead3b7" strokeWidth="3.5" d="M80 630c5-6 13-9 27-9" />
    </g>
  )
}

function Quilt() {
  return (
    <g>
      <path fill="#abbbd9" d="M69 650c19-9 58-8 98-5l111 2c16 1 30 7 32 20l3 71H69c-7 0-12-5-12-12v-58c0-9 3-15 12-18Z" />
      <path fill="#c8d3ea" d="M69 650c27-8 53-6 76-6l29 2-8 87-42 3 7-72c-22-1-54-1-72 5 1-9 5-15 10-19Z" />
      <path fill="none" stroke="#8293b7" strokeWidth="3.8" d="M189 710c40 4 73 4 100-2" />
      <rect x="59" y="735" width="258" height="23" rx="6" fill="#d8a381" />
      <rect x="300" y="634" width="19" height="176" rx="8" fill="#bd8c71" />
    </g>
  )
}

function WakingGirl() {
  return (
    <g className="bedroom-bed-girl">
      <path
        className="bedroom-sitting-top"
        fill="#ffd471"
        d="M135 653c0-23 8-43 28-47 21-5 31 15 43 24l25 15-5 15-29-7-14-12-3 15Z"
      />
      <g transform="translate(196 539) scale(-.77 .77)">
        <g className="bedroom-waking-head">
          <GirlHair />
          <GirlFace pose="waking" />
        </g>
      </g>
    </g>
  )
}

function StretchArms() {
  return (
    <g fill="#ffd471" strokeWidth="4.6">
      <g className="bedroom-stretch-arm bedroom-stretch-arm--far">
        <path d="M46 94C27 81 21 64 10 38l15-8c9 22 17 35 34 49Z" />
        <ellipse cx="16" cy="30" rx="10" ry="12" fill="var(--skin)" transform="rotate(-19 16 30)" />
      </g>
      <g className="bedroom-stretch-arm bedroom-stretch-arm--near">
        <path d="M78 85c11-14 23-31 33-58l17 6c-9 26-20 49-35 62Z" />
        <ellipse cx="122" cy="26" rx="10" ry="12" fill="var(--skin)" transform="rotate(14 122 26)" />
      </g>
    </g>
  )
}

function WalkingGirl({ onBalcony }) {
  return (
    <g transform="translate(232 610)">
      <g className="bedroom-walker" onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onBalcony()
      }}>
        <g className="bedroom-leg bedroom-leg--far">
          <path fill="#545957" d="M42 133h27l-4 63H35Z" />
          <path fill="#fff0db" d="M37 191c9 2 18 1 27 1l2 10H32c-1-5 1-8 5-11Z" />
        </g>
        <g className="bedroom-leg bedroom-leg--near">
          <path fill="#5b605e" d="M58 134h29l5 62H63Z" />
          <path fill="#fff0db" d="M66 191c9 1 17 0 24-1 8 1 12 5 13 12H62c0-5 1-8 4-11Z" />
        </g>
        <g className="bedroom-walk-body">
          <g transform="translate(116 0) scale(-.78 .78)"><GirlHair /></g>
          <StretchArms />
          <path fill="#ffd471" d="M48 77c15-9 36-8 42 8 5 13 1 30 5 51-12 6-43 6-55 0l2-31c0-11 1-21 6-28Z" />
          <g className="bedroom-rest-arm">
            <g className="bedroom-arm">
              <path fill="var(--skin)" strokeWidth="4.4" d="M92 116c7 0 12 5 13 11 1 5-2 8-6 8-7 0-11-5-13-10Z" />
              <path fill="#ffd471" strokeWidth="4.5" d="M80 89c8-1 12 3 14 9l7 21-12 9-12-22" />
            </g>
          </g>
          <g transform="translate(116 0) scale(-.78 .78)"><GirlFace pose="walking" /></g>
        </g>
        <g className="bedroom-question">
          <path
            fill="#fff1d9"
            strokeWidth="3.4"
            d="M-54-109h239c9 0 17 8 17 17v11c0 9-7 17-17 17H81L66-53l2-11H-54c-9 0-17-8-17-17v-11c0-9 8-17 17-17Z"
          />
          <text x="65" y="-80" textAnchor="middle" fill="var(--outline)" stroke="none">did that really happen?</text>
        </g>
      </g>
    </g>
  )
}

export function Bedroom({ onBalcony }) {
  return (
    <main className="bedroom-scene">
      <svg className="foreground" viewBox="0 0 600 1056" preserveAspectRatio="xMidYMax meet" role="img" aria-labelledby="bedroom-title">
        <title id="bedroom-title">She wakes from her dream, stretches, wonders if it really happened, and walks to her balcony.</title>
        <path fill="#eac4a4" d="M-10000 810H10600V3000H-10000Z" />
        <path fill="#f9dcb0" opacity=".72" d="M405 811h145l-96 245H170Z" />
        <path fill="none" stroke="#c39778" strokeWidth="4" d="M-10000 810H10600" />
        <path fill="none" stroke="#d5ae90" strokeWidth="3" d="M-10000 904H10600M-10000 1007H10600" opacity=".65" />
        <g className="ink">
          <BedroomWindow />
          <BalconyDoor />
          <BedFrame />
          <WakingGirl />
          <Quilt />
          <WalkingGirl onBalcony={onBalcony} />
          <path fill="#fff1d9" strokeWidth="4.5" d="M544 367h14v444h-14Z" />
        </g>
      </svg>
    </main>
  )
}
