import { useCallback, useEffect, useRef, useState } from 'react'
import { aboveRoofGrowth, encounters, groundAltitudeY, plantedBloomCenterY } from './verticalWorld'

// The bloom starts at y=882. These stops put its centre at y=750, 488 and 154.
const halfway = 132
const balcony = 394
const aboveRoof = 728
const earlyGrowth = [38, 84, halfway, 186, 246, 316, balcony, 472, 558, 646, aboveRoof]
const initialBloomAltitude = groundAltitudeY - plantedBloomCenterY

const restingFrame = { height: 0, camera: 0, bounce: 1 }

function cameraAt(height) {
  const approach = Math.max(0, Math.min(height, aboveRoof) - 650)
  return approach * 0.55 + Math.max(0, height - aboveRoof)
}

function easeOut(progress) {
  return 1 - (1 - progress) ** 3
}

function nextHeight(height, steps) {
  const beyond = steps - earlyGrowth.length
  const { firstStep, acceleration, curve, maximumStep } = aboveRoofGrowth
  return earlyGrowth[steps] ?? height + Math.min(maximumStep, firstStep + acceleration * beyond + curve * beyond ** 2)
}

function advance(growth) {
  growth.height = nextHeight(growth.height, growth.steps)
  growth.steps += 1
  return growth.height
}

export function useSunflowerGrowth(reducedMotion) {
  const [frame, setFrame] = useState(restingFrame)
  const [encounter, setEncounter] = useState(null)
  const state = useRef({
    height: 0,
    steps: 0,
    queued: 0,
    animation: null,
    request: 0,
    waitUntil: 0,
    encounter: null,
    nextEncounter: 0,
  })

  const beginEncounter = useCallback((growth) => {
    const next = encounters[growth.nextEncounter]
    if (growth.encounter || !next || initialBloomAltitude + growth.height < next.altitude) return false
    growth.encounter = next.id
    growth.nextEncounter += 1
    setEncounter(next.id)
    return true
  }, [])

  const tick = useCallback(function tick(time) {
    const growth = state.current
    growth.request = 0

    if (time < growth.waitUntil) {
      growth.request = requestAnimationFrame(tick)
      return
    }

    if (!growth.animation) {
      const from = growth.height
      const to = advance(growth)
      const milestone = to === halfway || to === balcony || to === aboveRoof
      const fast = to > aboveRoof && growth.queued > 2
      growth.queued -= 1
      growth.animation = {
        from,
        to,
        start: time,
        duration: fast ? 175 : milestone ? 340 : 285,
        pause: milestone ? 190 : 0,
      }
    }

    const { from, to, start, duration, pause } = growth.animation
    const progress = Math.min(1, (time - start) / duration)
    const cameraProgress = Math.max(0, (progress - 0.1) / 0.9)
    setFrame({
      height: from + (to - from) * easeOut(progress),
      camera: cameraAt(from + (to - from) * easeOut(cameraProgress)),
      bounce: 1 + Math.sin(progress * Math.PI * 2) * (1 - progress) * 0.095,
    })

    if (progress === 1) {
      growth.animation = null
      growth.waitUntil = time + pause
      if (beginEncounter(growth)) return
    }

    if (growth.animation || growth.queued) {
      growth.request = requestAnimationFrame(tick)
    }
  }, [beginEncounter])

  const settleQueued = useCallback(() => {
    const growth = state.current
    if (growth.encounter || (!growth.animation && !growth.queued)) return

    cancelAnimationFrame(growth.request)
    growth.request = 0
    growth.animation = null
    growth.waitUntil = 0
    while (!beginEncounter(growth) && growth.queued > 0) {
      advance(growth)
      growth.queued -= 1
    }
    setFrame({ height: growth.height, camera: cameraAt(growth.height), bounce: 1 })
  }, [beginEncounter])

  useEffect(() => {
    if (reducedMotion) settleQueued()
  }, [reducedMotion, settleQueued])

  useEffect(() => {
    const growth = state.current
    return () => cancelAnimationFrame(growth.request)
  }, [])

  function grow() {
    const growth = state.current
    if (growth.encounter) return

    if (reducedMotion) {
      growth.queued += 1
      settleQueued()
      return
    }

    growth.queued += 1
    if (!growth.request) growth.request = requestAnimationFrame(tick)
  }

  function endEncounter() {
    const growth = state.current
    if (!growth.encounter) return
    growth.encounter = null
    setEncounter(null)

    if (reducedMotion) settleQueued()
    else if (growth.queued) growth.request = requestAnimationFrame(tick)
  }

  return { ...frame, grow, encounter, endEncounter }
}
