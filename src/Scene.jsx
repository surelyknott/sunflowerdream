import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AltitudeSky, Environment, UfoEncounter } from './Environment'
import { Bedroom } from './Bedroom'
import { Apartment } from './illustrations/Apartment'
import { Boy } from './illustrations/Characters'
import { PlantedSunflower, plantedFlowerPose } from './illustrations/Sunflower'
import { useSunflowerGrowth } from './growth'
import './opening.css'

const sceneWidth = 600
const sceneHeight = 1056
const defaultView = { left: 0, right: sceneWidth, top: 0, bottom: sceneHeight }
const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function walkTiming({ clientWidth, clientHeight }) {
  const scale = Math.min(clientWidth / sceneWidth, clientHeight / sceneHeight)
  const leftEdge = (sceneWidth - clientWidth / scale) / 2
  // Include the full width of the sprite with the arm swung forward.
  const distance = Math.ceil(302 - leftEdge)
  const duration = Math.min(3600, Math.max(1440, distance * 4.5))
  const cycles = Math.round(duration / 480)
  const stride = Math.min(30, distance / cycles / 4.8)
  const exitDistance = Math.ceil(sceneWidth - leftEdge + 16)
  const exitCycles = Math.round(exitDistance / 118)
  const exitDuration = Math.min(3700, exitCycles * 405)

  return {
    '--walk-from': `${-distance}px`,
    '--walk-time': `${duration}ms`,
    '--walk-cycles': cycles,
    '--step-time': `${duration / cycles}ms`,
    '--stride': `${stride}deg`,
    '--exit-to': `${exitDistance}px`,
    '--exit-time': `${exitDuration}ms`,
    '--exit-cycles': exitCycles,
    '--exit-step-time': `${exitDuration / exitCycles}ms`,
  }
}

function Cloud({ className }) {
  return (
    <svg className={className} viewBox="0 0 190 76" aria-hidden="true">
      <path
        fill="#fff2db"
        d="M17 74C7 74 1 68 1 60c0-11 13-17 26-14C31 25 51 17 70 26 79 9 94 2 108 2c24 0 42 17 43 37 20-12 38 4 38 17 0 12-10 18-22 18Z"
      />
    </svg>
  )
}

export function Scene() {
  const [wakingUp, setWakingUp] = useState(false)

  return wakingUp
    ? <Bedroom onBalcony={() => setWakingUp(false)} />
    : <SunflowerScene onDreamEnd={() => setWakingUp(true)} />
}

function SunflowerScene({ onDreamEnd }) {
  const scene = useRef(null)
  const [timing, setTiming] = useState(null)
  const [view, setView] = useState(defaultView)
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia(reducedMotionQuery).matches)
  const [skipOpening, setSkipOpening] = useState(reducedMotion)
  const [openingComplete, setOpeningComplete] = useState(false)
  const { height, camera, bounce, grow, encounter, endEncounter } = useSunflowerGrowth(reducedMotion)
  const flower = plantedFlowerPose(height)
  const canGrow = openingComplete || skipOpening

  useLayoutEffect(() => {
    const stage = scene.current
    function readView() {
      const { clientWidth: width, clientHeight: height } = stage
      if (!width || !height) return
      const scale = Math.min(width / sceneWidth, height / sceneHeight)
      const left = (sceneWidth - width / scale) / 2
      setView({ left, right: sceneWidth - left, top: sceneHeight - height / scale, bottom: sceneHeight })
    }
    if (stage.clientWidth && stage.clientHeight) setTiming(walkTiming(stage))
    readView()
    const observer = new ResizeObserver(readView)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const media = matchMedia(reducedMotionQuery)
    function updateMotion({ matches }) {
      setReducedMotion(matches)
      if (matches) setSkipOpening(true)
    }
    updateMotion(media)
    media.addEventListener('change', updateMotion)
    return () => media.removeEventListener('change', updateMotion)
  }, [])

  return (
    <main
      ref={scene}
      className="opening-scene"
      data-opening={timing && !skipOpening ? '' : undefined}
      data-watching={canGrow ? '' : undefined}
      data-encounter={encounter ?? undefined}
      style={{ ...timing, '--sky-lift': camera * 0.65 }}
    >
      <AltitudeSky camera={camera} view={view} />
      <Cloud className="cloud cloud--high" />
      <Cloud className="cloud cloud--low" />

      <svg
        className="foreground"
        viewBox={`0 0 ${sceneWidth} ${sceneHeight}`}
        preserveAspectRatio="xMidYMax meet"
        role="img"
        aria-labelledby="scene-description"
      >
        <title id="scene-description">
          A boy plants a sunflower and joins a girl on the balcony as it grows through the clouds and into space.
        </title>
        <Environment camera={camera} view={view} />

        <g
          className="scene-world"
          transform={camera > 0 ? `translate(0 ${camera})` : undefined}
          style={{
            '--bloom-x': `${flower.x}px`,
            '--bloom-join-y': `${flower.y + 8}px`,
            '--bloom-center-offset': `${12 * bounce}px`,
            '--stem-span': `${flower.stemSpan}px`,
            '--sway-angle': `${flower.tilt}rad`,
          }}
        >
          {encounter === 'ufo' && <UfoEncounter flower={flower} camera={camera} view={view} onComplete={endEncounter} />}
          <path
            fill="#9ca980"
            d="M-64 1009c6-22 22-33 39-31 12-18 46-14 55 1 19-1 33 11 36 30Zm225 0c4-14 17-24 32-24 5-16 18-27 34-30 13-3 26 1 34 11 9-18 27-29 47-29 24 0 45 13 51 34 13 1 26 17 30 38Z"
          />
          <g className="ink">
            <Apartment />
            <PlantedSunflower
              height={height}
              camera={camera}
              bounce={bounce}
              flower={flower}
              cat={encounter === 'cat'}
              viewportBottom={view.bottom}
              onCatComplete={onDreamEnd}
            />
            <Boy />
          </g>

          <path fill="#ebd0b9" d="M-10000 1009H10600V3000H-10000Z" />
          <path className="ink" fill="none" d="M-10000 1009H10600" />
        </g>
      </svg>
      <button
        type="button"
        className="grow-trigger"
        aria-label="Help the sunflower grow"
        disabled={!canGrow || !!encounter}
        onClick={grow}
      >
        <span className="opening-prompt" hidden={height > 0} onAnimationEnd={() => setOpeningComplete(true)}>
          Tap to help it grow
        </span>
      </button>
    </main>
  )
}
