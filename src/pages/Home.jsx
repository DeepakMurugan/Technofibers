import { Link } from 'react-router-dom'
import Reveal, { CountUp } from '../components/Reveal.jsx'
import Anatomy from '../components/Anatomy.jsx'
import Flow from '../components/Flow.jsx'
import { ProductIcon, Arrow, PhoneIcon } from '../components/Icons.jsx'
import { PRODUCTS, MODELS, CONTACT } from '../data/site.js'
import filter from '../assets/filter.webp'
import ring from '../assets/ring.webp'
import range from '../assets/range.webp'
import zCover from '../assets/zoom-cover.webp'
import zManuel from '../assets/zoom-manuel.webp'

const MATERIALS = [
  ['FRP, fibreglass', 'Main filter vessel', 'Strength, chemical and corrosion resistance'],
  ['PP, polypropylene', 'Internal components', 'Lightweight, resists many pool chemicals'],
  ['ABS', 'Moulded components', 'Impact resistance and rigidity'],
  ['PVC', 'Internal piping, connections', 'Chemical and corrosion resistance'],
  ['INOX, stainless steel', 'Bolts and fasteners', 'Mechanical strength, corrosion resistance'],
  ['Nickel-plated brass', 'Nuts', 'Strong thread, protected surface'],
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <span className="eyebrow">FRP manufacturer</span>
            <h1>Hand-laminated fibreglass products, built to last.</h1>
            <p>Swimming pool filtration tanks, skylight domes and pyramids, louvers, and FRP repair and renovation work.</p>
            <div className="hero-btns">
              <Link className="btn btn-primary btn-lg" to="/request-a-quote">Request a Quote <Arrow /></Link>
              <a className="btn btn-ghost btn-lg" href="#products">Explore products</a>
            </div>
            <span className="since">Since {CONTACT.since}</span>
          </div>

          <div className="hero-art" aria-hidden="false">
            <img className="ring" src={ring} alt="" />
            <img className="tank" src={filter} alt="Technofibers FRP laminated sand filter" fetchPriority="high" />
            <span className="chip c1"><i />Pressure gauge</span>
            <span className="chip c2"><i />Multiport valve</span>
            <span className="chip c3"><i />Side Manuel</span>
          </div>
        </div>
        <div className="waves" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path className="w1" d="M0 60 C240 120 480 0 720 50 S1200 110 1440 40 V120 H0z" /><path className="w2" d="M0 80 C260 20 520 120 760 70 S1220 20 1440 80 V120 H0z" /></svg>
        </div>
      </section>

      {/* STATS */}
      <section className="stats wrap">
        <Reveal className="stat card"><b>FRP</b><span>Hand-laminated fibreglass vessel</span></Reveal>
        <Reveal className="stat card" delay={80}><b><CountUp to={2.5} decimals={1} /></b><span>bar maximum operating pressure</span></Reveal>
        <Reveal className="stat card" delay={160}><b><CountUp to={3.75} decimals={2} /></b><span>bar factory test pressure</span></Reveal>
        <Reveal className="stat card" delay={240}><b><CountUp to={7} /></b><span>models, from F-500 to FH-950</span></Reveal>
      </section>

      {/* PRODUCTS */}
      <section className="sec" id="products">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Products</span>
            <h2>What we make</h2>
            <p>Strong, corrosion-resistant FRP products for pools, buildings and industry.</p>
          </Reveal>
          <div className="pgrid">
            {PRODUCTS.map((p, k) => (
              <Reveal as="article" className={`pcard card ${k === 0 ? 'feat' : ''}`} key={p.slug} delay={k * 80}>
                <Link to={`/products/${p.slug}`} className="pcard-link">
                  <div className="pcard-media">
                    {k === 0 ? <img src={filter} alt={p.name} loading="lazy" /> : <ProductIcon name={p.icon} />}
                  </div>
                  <div className="pcard-body">
                    <h3>{p.name}</h3>
                    <p>{p.short}</p>
                    <span className="more">View details <Arrow /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BUILT FOR */}
      <section className="sec sec-tint">
        <div className="wrap split">
          <Reveal className="split-copy">
            <span className="eyebrow">The filter</span>
            <h2>Built for public swimming pools</h2>
            <p>The main vessel is hand-laminated fibreglass, made to resist internal water pressure, pool chemicals and mechanical loads.</p>
            <ul className="ticks">
              <li><strong>Corrosion resistant</strong> FRP and PVC resist pool chemicals</li>
              <li><strong>Strong vessel</strong> Factory tested at 3.75 bar</li>
              <li><strong>Easy media access</strong> Side Manuel on FH-650, FH-800, FH-950</li>
            </ul>
          </Reveal>
          <Reveal className="split-media" delay={120}>
            <div className="duo">
              <img src={zCover} alt="Top cover with pressure gauge" loading="lazy" />
              <img src={zManuel} alt="Side Manuel on the blue tank" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      <Anatomy />
      <Flow />

      {/* MATERIALS */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Materials</span>
            <h2>What the filter is made of</h2>
          </Reveal>
          <Reveal className="table-wrap card">
            <table>
              <thead><tr><th>Material</th><th>Used for</th><th>Properties</th></tr></thead>
              <tbody>{MATERIALS.map((r) => (<tr key={r[0]}><td data-l="Material"><strong>{r[0]}</strong></td><td data-l="Used for">{r[1]}</td><td data-l="Properties">{r[2]}</td></tr>))}</tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* PRESSURE */}
      <section className="sec sec-navy">
        <div className="wrap">
          <Reveal className="sec-head light">
            <span className="eyebrow">Pressure</span>
            <h2>Operating and test pressure</h2>
          </Reveal>
          <div className="press">
            <Reveal className="pbox dark"><b><CountUp to={2.5} decimals={2} /></b><span>bar operating pressure</span></Reveal>
            <Reveal className="pbox mid" delay={100}><b><CountUp to={3.75} decimals={2} /></b><span>bar test pressure</span></Reveal>
            <Reveal className="pbox bright" delay={200}><b><CountUp to={1.5} decimals={1} suffix="×" /></b><span>test-to-operating ratio</span></Reveal>
          </div>
          <p className="press-note">Test pressure checks vessel integrity at the factory. It is never the normal working pressure.</p>
        </div>
      </section>

      {/* RANGE */}
      <section className="sec">
        <div className="wrap split">
          <Reveal className="split-media">
            <div className="card photo"><img src={range} alt="Technofibers filter range lined up" loading="lazy" /></div>
          </Reveal>
          <Reveal className="split-copy" delay={120}>
            <span className="eyebrow">Model data</span>
            <h2>Sizes and performance</h2>
            <p>Seven models to match your pool, from the compact F-500 to the FH-950. Flow rates are rated at 50, 40 and 35 m/h filtration velocity.</p>
            <div className="models">{MODELS.map((m) => (<span key={m}>{m}</span>))}</div>
            <Link className="btn btn-primary" to="/downloads">Download the catalogue <Arrow /></Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="wrap cta-in">
          <Reveal>
            <h2>Need a quote or technical advice?</h2>
            <p>Tell us about your project and our team will get back to you.</p>
          </Reveal>
          <Reveal className="cta-btns" delay={100}>
            <Link className="btn btn-white btn-lg" to="/request-a-quote">Request a Quote</Link>
            <a className="btn btn-outline btn-lg" href={`tel:${CONTACT.tel}`}><PhoneIcon /> {CONTACT.phone}</a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
