import { useEffect, useRef } from 'react'
import logo from '../assets/technofibers-mark.png'

const DURATION = 10
const SLIDE = [[0, 10], [1.5, 10], [2, 140], [2.5, 209], [3, 282], [3.5, 351], [4, 418], [4.5, 455], [5.5, 500], [10, 500]]
const DOME = [
  [3, 0, -60, 100, 40, 140], [3.5, 0.55, -48, 140, 55, 140], [4, 0.9, -25, 150, 65, 140],
  [4.5, 1, -8, 165, 72, 140], [5, 1, 0, 168, 72, 135], [5.5, 1, 0, 162, 72, 132],
  [6, 1, 0, 126, 54, 90], [6.5, 1, 0, 88, 36, 37], [7, 1, 0, 60, 24, 5],
  [7.5, 1, 0, 60, 22, 8], [8, 1, 0, 59, 20, 58], [8.5, 1, 0, 56, 19, 96],
  [9, 1, 0, 52, 18, 118], [10, 1, 0, 52, 18, 118],
]

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function fade(time, start, end) {
  const progress = clamp((time - start) / (end - start), 0, 1)
  return progress * progress * (3 - 2 * progress)
}

function sample(keyframes, time) {
  const count = keyframes.length
  if (time <= keyframes[0][0]) return keyframes[0].slice(1)
  if (time >= keyframes[count - 1][0]) return keyframes[count - 1].slice(1)

  let index = 0
  while (index < count - 2 && time > keyframes[index + 1][0]) index += 1

  const p0 = keyframes[index - 1] || keyframes[index]
  const p1 = keyframes[index]
  const p2 = keyframes[index + 1]
  const p3 = keyframes[index + 2] || keyframes[index + 1]
  const progress = (time - p1[0]) / (p2[0] - p1[0])

  return p1.slice(1).map((value, offset) => {
    const column = offset + 1
    return 0.5 * (
      (2 * value)
      + (-p0[column] + p2[column]) * progress
      + (2 * p0[column] - 5 * value + 4 * p2[column] - p3[column]) * progress ** 2
      + (-p0[column] + 3 * value - 3 * p2[column] + p3[column]) * progress ** 3
    )
  })
}

export default function ProductShowcase() {
  const sectionRef = useRef(null)
  const standsRef = useRef(null)
  const sphereRef = useRef(null)
  const buildingRef = useRef(null)
  const domeRef = useRef(null)
  const visualRef = useRef(null)
  const progressRef = useRef(null)
  const copyRefs = [useRef(null), useRef(null), useRef(null)]

  useEffect(() => {
    const root = sectionRef.current
    const stands = standsRef.current
    const sphere = sphereRef.current
    const building = buildingRef.current
    const dome = domeRef.current
    const visual = visualRef.current
    const progress = progressRef.current
    const copies = copyRefs.map((ref) => ref.current)

    if (!root || !stands || !sphere || !building || !dome || !visual || !progress || copies.some((copy) => !copy)) return undefined

    function render(time) {
      const loop = fade(time, 0, 0.35) * (1 - fade(time, 9.65, 10))
      stands.style.opacity = (1 - fade(time, 1.2, 2)) * loop
      sphere.style.opacity = (1 - fade(time, 3, 4.6)) * loop
      building.style.opacity = fade(time, 4.9, 6) * loop

      const [opacity, rotation, width, height, y] = sample(DOME, time)
      dome.setAttribute('opacity', String(clamp(opacity, 0, 1) * loop))
      dome.setAttribute(
        'transform',
        `translate(204 ${y.toFixed(2)}) rotate(${rotation.toFixed(2)}) scale(${(width / 100).toFixed(4)} ${(height / 44).toFixed(4)})`,
      )

      const copyOpacities = [
        (1 - fade(time, 1.5, 2.4)) * loop,
        fade(time, 2.7, 3.5) * (1 - fade(time, 7.1, 7.4)) * loop,
        fade(time, 7.2, 7.5) * loop,
      ]
      copies.forEach((copy, index) => {
        copy.style.opacity = String(copyOpacities[index])
        copy.setAttribute('aria-hidden', String(copyOpacities[index] < 0.5))
      })

      const slideProgress = (sample(SLIDE, time)[0] - 10) / 490
      visual.style.setProperty('--tf-x', `${(1.04 + slideProgress * 51.04).toFixed(3)}%`)
      progress.style.width = `${(clamp(time / 9.3, 0, 1) * 100).toFixed(2)}%`
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      render(9.5)
      return undefined
    }

    let animationFrame = 0
    let startTime = null

    function frame(now) {
      if (startTime === null) startTime = now
      render(((now - startTime) / 1000) % DURATION)
      animationFrame = window.requestAnimationFrame(frame)
    }

    function play() {
      if (!animationFrame) {
        startTime = null
        animationFrame = window.requestAnimationFrame(frame)
      }
    }

    function pause() {
      window.cancelAnimationFrame(animationFrame)
      animationFrame = 0
      startTime = null
    }

    render(0)
    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) play()
        else pause()
      }, { threshold: 0.1 })
      observer.observe(root)
    } else {
      play()
    }

    return () => {
      pause()
      observer?.disconnect()
    }
  }, [])

  return (
    <section className="tf-hero" aria-label="Technofibers architectural solutions" ref={sectionRef}>
      <div className="tf-stage">
        <div className="tf-logo">
          {/* <img src={logo} alt="" /> */}
          <span></span>
        </div>

        <div className="tf-copies" aria-live="polite">
          <div className="tf-copy tf-copy--a" ref={copyRefs[0]}>
            <span className="tf-label">Architectural Solutions</span>
            <h2 className="tf-title">Architectural<br />Engineering</h2>
          </div>
          <div className="tf-copy tf-copy--b" ref={copyRefs[1]}>
            <span className="tf-label">Architectural Solutions</span>
            <h2 className="tf-title">FRP Flat<br />Skylight Domes</h2>
          </div>
          <div className="tf-copy tf-copy--c" ref={copyRefs[2]}>
            <span className="tf-label">Architectural Solutions</span>
            <h2 className="tf-title">Natural Daylight<br />Solutions</h2>
          </div>
        </div>

        <div className="tf-visual" ref={visualRef} aria-hidden="true">
          <svg viewBox="0 0 460 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="tfBead" cx=".38" cy=".32" r=".72">
                <stop offset="0" stopColor="#fbeaa8" />
                <stop offset=".35" stopColor="#dfb85c" />
                <stop offset="1" stopColor="#8d6a24" />
              </radialGradient>
              <pattern id="tfDimples" width="32" height="55.4" patternUnits="userSpaceOnUse" x="-6" y="-4">
                <circle cx="16" cy="14" r="13.5" fill="url(#tfBead)" />
                <circle cx="0" cy="41.7" r="13.5" fill="url(#tfBead)" />
                <circle cx="32" cy="41.7" r="13.5" fill="url(#tfBead)" />
              </pattern>
              <radialGradient id="tfGold" cx=".4" cy=".35" r=".75">
                <stop offset="0" stopColor="#e2bd62" />
                <stop offset=".7" stopColor="#bd9238" />
                <stop offset="1" stopColor="#94701f" />
              </radialGradient>
              <radialGradient id="tfShade" cx=".5" cy=".5" r=".5">
                <stop offset=".7" stopColor="#5a3a08" stopOpacity="0" />
                <stop offset="1" stopColor="#5a3a08" stopOpacity=".28" />
              </radialGradient>
              <clipPath id="tfSphereClip"><circle cx="222" cy="153" r="144" /></clipPath>
              <radialGradient id="tfGlass" cx=".42" cy=".3" r=".85">
                <stop offset="0" stopColor="#d6e1d4" />
                <stop offset=".5" stopColor="#9fb3a2" />
                <stop offset="1" stopColor="#86a08e" />
              </radialGradient>
            </defs>

            <g ref={standsRef} id="tfStands">
              <polygon points="20,327 130,262 195,295 195,322" fill="#b97e65" />
              <polygon points="248,322 250,295 312,260 425,327" fill="#b97e65" />
              <rect x="195" y="295" width="53" height="27" fill="#f5f7fb" />
              <ellipse cx="222" cy="333" rx="222" ry="12" fill="#a2b595" />
            </g>

            <g ref={sphereRef} id="tfSphere">
              <circle cx="222" cy="153" r="144" fill="url(#tfGold)" />
              <g clipPath="url(#tfSphereClip)">
                <rect x="70" y="0" width="300" height="310" fill="url(#tfDimples)" />
              </g>
              <circle cx="222" cy="153" r="144" fill="url(#tfShade)" />
            </g>

            <g ref={buildingRef} id="tfBuilding" stroke="#aab3bd" strokeWidth="1.6" strokeLinejoin="round">
              <polygon points="1,366 273,366 408,287 136,287" fill="#dfe5ec" />
              <polygon points="28,162 273,162 273,345 28,345" fill="#f6f8fb" />
              <polygon points="273,162 410,82 410,265 273,345" fill="#dde3ea" />
              <polygon points="28,162 273,162 410,82 165,82" fill="#f9fafc" />
              <line x1="28" y1="251" x2="273" y2="251" />
              <line x1="273" y1="251" x2="410" y2="173" />
              <g fill="#dde3ea">
                <rect x="50" y="183" width="67" height="48" />
                <rect x="185" y="183" width="67" height="48" />
                <rect x="50" y="273" width="67" height="48" />
                <rect x="185" y="273" width="67" height="48" />
                <polygon points="299,178 342,153 342,198 299,223" />
                <polygon points="362,144 394,125 394,170 362,189" />
                <polygon points="299,270 342,245 342,290 299,315" />
              </g>
              <rect x="134" y="281" width="35" height="64" fill="#ced6de" />
              <ellipse cx="204" cy="122" rx="52" ry="22" fill="#8799a8" stroke="none" />
            </g>

            <g ref={domeRef} id="tfDome" opacity="0">
              <ellipse rx="100" ry="44" fill="url(#tfGlass)" stroke="#7e9684" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              <ellipse rx="92" ry="38" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d="M-52 -22 Q-5 -38 52 -26" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
        </div>

        <div className="tf-progress" aria-hidden="true"><i ref={progressRef} /></div>
      </div>
    </section>
  )
}
