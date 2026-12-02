import Reveal from './Reveal.jsx'
import cutaway from '../assets/cutaway.webp'

const STEPS = [
  ['Water inlet', 'Dirty pool water enters through the inlet connection.'],
  ['Distribution', 'The internal system spreads the water over the filter bed.'],
  ['Filtration', 'Water crosses the sand. Dirt and particles stay in the media.'],
  ['Collection', 'Bottom nozzles collect filtered water and hold back the sand.'],
  ['Outlet', 'Clean water leaves the vessel and returns to the pool circuit.'],
]

export default function Flow() {
  return (
    <section className="sec sec-tint" id="how-it-works">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Working principle</span>
          <h2>How the filter works</h2>
          <p>Pool water passes through the sand bed. Dirt stays in the sand and clean water returns to the pool.</p>
        </Reveal>

        <div className="cut">
          <Reveal className="cut-img card">
            <img src={cutaway} alt="Cutaway diagram of the filter: inlet, sand bed, nozzles and outlet" loading="lazy" />
          </Reveal>
          <Reveal className="cut-facts" delay={120}>
            <div className="fact"><b>0.4–0.8 mm</b><span>Filter sand grade</span></div>
            <div className="fact"><b>50 / 40 / 35 m/h</b><span>Filtration velocity</span></div>
            <div className="labels">{["Top cover and gauge","Water inlet","Sand bed","Water outlet","Side Manuel","Filter nozzles","Drain"].map((l) => <span key={l}>{l}</span>)}</div>
            <div className="legend"><i className="d" /> Dirty water <i className="c" /> Clean water</div>
          </Reveal>
        </div>

        <div className="flow">
          <div className="flow-label l">Dirty water in</div>
          <div className="flow-label r">Clean water out</div>
          <div className="flow-line"><span /></div>
          <ol>
            {STEPS.map(([t, d], k) => (
              <Reveal as="li" key={t} delay={k * 110}>
                <b>{k + 1}</b>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal className="result">Result: clean water returns to the pool circuit.</Reveal>
      </div>
    </section>
  )
}
