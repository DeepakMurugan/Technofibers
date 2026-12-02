import { useState } from 'react'
import Reveal from './Reveal.jsx'
import filter from '../assets/filter.webp'
import zCover from '../assets/zoom-cover.webp'
import zValve from '../assets/zoom-valve.webp'
import zPipes from '../assets/zoom-pipes.webp'
import zManuel from '../assets/zoom-manuel.webp'
import zBase from '../assets/zoom-base.webp'

// hotspot x/y are % positions on the filter image
const PARTS = [
  { n: 1, title: 'Top cover and gauge', sub: 'Access and pressure reading', img: zCover, loc: 'Top of the vessel', text: 'The top cover gives access for inspection and maintenance. The gauge shows the working pressure, up to 2.5 bar.', x: 58, y: 12 },
  { n: 2, title: 'Multiport valve', sub: 'Sets the water path', img: zValve, loc: 'Left side of the vessel', text: 'One lever sets the water path through the filter. A clear sight glass lets you see the water.', x: 17, y: 34 },
  { n: 3, title: 'Pipes and unions', sub: 'Link valve to vessel', img: zPipes, loc: 'Left side, between valve and vessel', text: 'Black pipework and union connectors join the valve to the vessel. PVC resists chemicals and corrosion.', x: 30, y: 52 },
  { n: 4, title: 'Side Manuel', sub: 'Access for media handling', img: zManuel, loc: 'Lower front of the vessel', text: 'The Side Manuel gives extra access for inspection and for handling the filter media. Available on FH-650, FH-800 and FH-950.', x: 50, y: 70 },
  { n: 5, title: 'Base ring', sub: 'Carries the vessel', img: zBase, loc: 'Bottom of the vessel', text: 'The black ring carries the vessel and keeps it stable on the floor.', x: 53, y: 87 },
]

export default function Anatomy() {
  const [i, setI] = useState(0)
  const p = PARTS[i]
  return (
    <section className="sec" id="anatomy">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Anatomy</span>
          <h2>Five parts, one tank</h2>
          <p>Tap a part to zoom in. Every FRP laminated sand filter is built around the same five parts.</p>
        </Reveal>

        <div className="anat">
          <Reveal className="anat-stage">
            <div className="anat-ring" />
            <div className="anat-fig">
              <img src={filter} alt="Technofibers laminated sand filter with five numbered parts" />
              {PARTS.map((q, k) => (
                <button key={q.n} className={`hot ${k === i ? 'on' : ''}`} style={{ left: `${q.x}%`, top: `${q.y}%` }} onClick={() => setI(k)} aria-label={q.title}>
                  {q.n}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="anat-side">
            <ul className="anat-list">
              {PARTS.map((q, k) => (
                <li key={q.n}>
                  <button className={k === i ? 'on' : ''} onClick={() => setI(k)}>
                    <b>{q.n}</b>
                    <span><strong>{q.title}</strong><small>{q.sub}</small></span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="zoom" key={p.n}>
              <div className="zoom-img">
                <span className="tag">Zoom · part {p.n} of 5</span>
                <img src={p.img} alt={p.title} loading="lazy" />
              </div>
              <div className="zoom-body">
                <span className="eyebrow">Location</span>
                <strong>{p.loc}</strong>
                <p>{p.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
