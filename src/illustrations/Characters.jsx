import { Sunflower } from './Sunflower'

const jacket = '#29272a'

export function Boy() {
  return (
    <g className="boy-travel">
      <g transform="translate(26 772)">
        <g className="boy-walk-legs">
          <g className="boy-leg boy-leg--far">
            <path fill="#434344" d="M56 159h25l-7 20-3 47-26-2Z" />
            <path fill="var(--cream)" d="M47 220c8 2 17 2 25 0l1 17H46c-4-2-2-10 1-17Z" />
          </g>
          <g className="boy-leg boy-leg--near">
            <path fill="#434344" d="M69 159h33l3 63-24 4-7-47Z" />
            <path fill="var(--cream)" d="M78 220c8 1 17 0 22-1 10 3 16 10 15 18H78c-4-3-3-11 0-17Z" />
          </g>
        </g>
        <KneelingLegs />
        <g className="boy-body">
          <g className="boy-free-arm">
            <path
              fill="var(--skin)"
              strokeWidth="5"
              d="M39 141c-4 4-7 9-7 14 0 6 4 9 8 9 5 0 9-4 10-10l2-7Z"
            />
            <path
              fill={jacket}
              d="M66 106c-7-2-12 3-17 12-4 7-8 14-11 23l13 7 15-21c5-7 6-14 0-21Z"
            />
          </g>
          <path
            fill={jacket}
            d="M66 101c13-2 24 1 31 10l4 13 3 43c-18 2-40 2-53-1l9-44c2-10 3-16 6-21Z"
          />
          <path fill="none" stroke="#5e5554" strokeWidth="2.4" d="M82 119c1 15 3 31 5 46" />
          <BoyArm />
          <path
            fill="#aa7651"
            strokeWidth="3.2"
            d="M64 101c10 2 21-1 29-5l6 10-15 17-7-10-10 7-7-11Z"
          />
          <BoyHead />
        </g>
      </g>
    </g>
  )
}

function KneelingLegs() {
  return (
    <g className="boy-kneeling-legs">
      <path fill="#434344" d="M70 198l21 7-12 25c-3 6-7 7-14 6l-20-5 2-13 16 1Z" />
      <path fill="var(--cream)" d="M47 216c-7-1-14 3-15 11l10 10h10l-2-9 3-8Z" />
      <path fill="#434344" d="M87 199c11-2 24-1 34 3 8 3 11 8 9 16l-3 12-24-1 4-14-17 4Z" />
      <path fill="var(--cream)" d="M103 225c7 2 16 3 23 0 8 2 13 6 14 12h-36c-4-2-4-8-1-12Z" />
    </g>
  )
}

function BoyArm() {
  return (
    <g className="boy-arm">
      <path
        fill={jacket}
        stroke="none"
        d="M70 102c18 0 37-9 63-25l10 18c-9 13-23 22-42 29-3 2-6 3-10 4l-16 5Z"
      />
      <path fill="none" d="M70 102c18 0 37-9 63-25l10 18c-9 13-23 22-42 29-3 2-6 3-10 4" />
      <g className="boy-flower">
        <Sunflower x={155} y={4} />
        <path className="boy-flower-rays" fill="none" strokeWidth="4" d="m149-60-5-12m27 11 3-16m14 26 10-11" />
      </g>
      <path
        fill="var(--skin)"
        strokeWidth="5.5"
        d="M133 78c-1-5 3-9 7-9 2 0 4 1 5 3 6-2 12 2 12 9 0 6-4 12-10 14l-6 1Z"
      />
    </g>
  )
}

function BoyHead({ lookingDown = false }) {
  return (
    <g className="boy-head">
      <path
        fill="var(--skin)"
        d="M20 56c2-20 18-35 40-40 22-6 41 0 52 18 12 19 12 41-5 57-15 13-40 21-60 14-9 5-22 2-23-9-10-10-13-24-4-40Z"
      />
      <path
        fill="#654632"
        d="M15 88C8 81 10 75 13 68 2 68 1 65 9 60l8-6C8 51 11 44 22 42l6-2c2-10 6-22 10-26 3-3 5 5 5 9C54 10 66 4 74 2c6-1 4 6 1 10 8-4 17-6 19-2 2 3-1 6-4 9 7 1 12 4 11 8-2 5-17 7-22 6 5 8-8 10-20 9 2 7-6 10-14 11 5 4 7 10 3 13-4 3-6 5-6 8l4 10c-8-2-14 0-17 6-2 3-3 5-4 8-4-1-6-7-7-10-1 1-2 1-3 0Z"
      />
      <g
        className={lookingDown ? 'balcony-boy-eyes' : undefined}
        fill="var(--outline)"
        stroke="none"
        transform={lookingDown ? 'translate(1 3)' : undefined}
      >
        <ellipse cx="73" cy="65" rx="4.3" ry="6.6" transform="rotate(-29 73 65)" />
        <ellipse cx="101" cy="51" rx="4.1" ry="6.3" transform="rotate(-29 101 51)" />
      </g>
      {lookingDown ? (
        <path fill="#653e2b" strokeWidth="4.2" d="M85 72c6 1 12-1 17-4-1 8-6 12-11 12-4 0-6-3-6-8Z" />
      ) : (
        <path fill="none" strokeWidth="4.2" d="M81 77c9 3 19-3 23-12" />
      )}
    </g>
  )
}

export function BalconyBoy() {
  return (
    <g className="boy-balcony">
      <path fill="#434344" d="M351 578h64l3 64-26 2-6-41-6 40-28-1Z" />
      <path fill="var(--cream)" d="M354 641h24l1 12h-28c-2-4-1-8 3-12Zm40 1 22-2c4 3 6 8 6 13h-29Z" />
      <path fill={jacket} d="M345 555c2-16 16-24 37-24 20 0 36 12 39 28l-8 31h-60Z" />
      <path fill="#aa7651" strokeWidth="3.2" d="m362 534 11 13 9-7 10 7 9-11-19-9Z" />
      <g className="balcony-boy-head">
        <g transform="translate(453 433) scale(-1 1) rotate(39 78 94)">
          <BoyHead lookingDown />
        </g>
      </g>
    </g>
  )
}

export function BalconyBoyHands() {
  return (
    <g className="boy-balcony" fill="var(--skin)" strokeWidth="4.5">
      <path d="M353 557c3-6 15-7 19-2 4 6-2 11-10 11-7 0-12-4-9-9Z" />
      <path d="M390 557c3-6 14-7 18-2 4 6-2 11-10 11-7 0-11-4-8-9Z" />
    </g>
  )
}

export function GirlHair() {
  return (
    <path
      fill="#efc477"
      d="M14 128c-11-11-9-22-5-35 5-15 1-17-4-29C-6 38 8 15 32 6c9-4 17-5 24-4 15-8 35-4 48 6 16 12 18 28 20 45 2 16 6 23 15 33 10 11 11 29 2 40Z"
    />
  )
}

export function GirlFace({ pose = 'balcony' }) {
  return (
    <>
      <path
        fill="var(--skin)"
        d="M16 54c1-15 12-28 30-35 6 21 26 39 46 41 5-5 13-4 15 2 4 8-2 17-12 17-3 0-5-1-7-2-5 11-16 18-30 18-19 2-40-11-42-32Z"
      />
      <path fill="none" strokeWidth="4.8" d="M46 18c3 14 12 25 21 32 8 5 16 8 25 9m-21-39c7 13 15 21 24 25m12 33c4 10 11 15 13 26" />
      <g className={pose === 'balcony' ? 'girl-eyes' : 'bedroom-open-eyes'} fill="var(--outline)" stroke="none">
        <ellipse cx="31" cy="62" rx="4.3" ry="6.1" />
        <ellipse cx="60" cy="61" rx="4.3" ry="6.1" />
      </g>
      {pose === 'waking' && (
        <path
          className="bedroom-closed-eyes"
          fill="none"
          strokeWidth="3.5"
          d="M25 61q6 6 12 0m16-1q6 6 12 0"
        />
      )}
      <g fill="#f0a888" stroke="none" opacity=".68">
        <ellipse cx="25" cy="73" rx="5.2" ry="3.2" />
        <ellipse cx="68" cy="73" rx="5.6" ry="3.4" />
      </g>
      <path
        className={pose === 'balcony' ? 'girl-smile' : pose === 'waking' ? 'bedroom-wake-smile' : 'bedroom-walk-smile'}
        fill="none"
        strokeWidth="3.5"
        d="M40 75c4 4 9 4 13-1"
      />
      {pose === 'waking' && (
        <ellipse className="bedroom-startled-mouth" cx="46" cy="76" rx="4.5" ry="5" fill="var(--outline)" stroke="none" />
      )}
      {pose === 'walking' && (
        <ellipse className="bedroom-yawn" cx="46" cy="77" rx="7" ry="9" fill="#65402e" strokeWidth="3" />
      )}
    </>
  )
}

export function Girl() {
  return (
    <g transform="translate(377 437)">
      <g className="balcony-girl-head">
        <GirlHair />
      </g>
      <path fill="#5b605e" d="M45 130h62l9 79H80l-4-65-4 65H40Z" />
      <path
        fill="#ffd471"
        d="M38 99c8-9 18-14 28-14 21-1 39 10 47 37l-13 4-7-12-3 29c-18 11-38 9-52 2l-4-27Z"
      />
      <g className="balcony-girl-head">
        <GirlFace />
      </g>
    </g>
  )
}

export function GirlHands() {
  return (
    <g transform="translate(377 437)">
      <path
        fill="#ffd471"
        strokeWidth="5"
        d="M29 102c-3 5-6 13-6 19 0 7 5 10 11 10s11-5 13-12l3-17m16 0 8 18 13-2-9-20"
      />
      <path
        fill="var(--skin)"
        strokeWidth="4.8"
        d="M30 99c-7-2-11-9-10-14 1-4 5-6 8-2 4 4 7 4 12 5 6 1 10 6 10 12l-2 8-18-4Zm33 8-4-9c-2-5 1-9 5-11 5-1 7-3 10-6 4-4 9-1 8 4-1 6-5 10-10 12l4 7"
      />
    </g>
  )
}
