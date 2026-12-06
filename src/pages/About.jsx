import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal, { CountUp } from '../components/Reveal.jsx'
import { ProductIcon, Arrow } from '../components/Icons.jsx'
import { PRODUCTS, CONTACT } from '../data/site.js'
import range from '../assets/range.webp'
import filter from '../assets/filter.webp'
import ring from '../assets/ring.webp'

const VALUES = [
  ['Corrosion resistant', 'FRP and PVC resist pool chemicals, so products last in harsh conditions.'],
  ['Strong by build', 'Hand-laminated vessels made to resist internal pressure and mechanical loads.'],
  ['Factory tested', 'Filter vessels are tested at 3.75 bar before they leave the factory.'],
  ['Easy to maintain', 'Top cover and Side Manuel give access for inspection and media handling.'],
]

export default function About() {
  return (
    <>
      <PageHero crumb="About us" eyebrow="About us" title="Making FRP products by hand since 1974" text="Technofibers builds strong, corrosion-resistant fibreglass products, from swimming pool filtration tanks to skylights and louvers." />

      <section className="sec">
        <div className="wrap split">
          <Reveal className="split-media">
            <div className="about-art">
              <img className="ring" src={ring} alt="" />
              <img src={filter} alt="Technofibers laminated sand filter" loading="lazy" />
            </div>
          </Reveal>
          <Reveal className="split-copy" delay={120}>
            <span className="eyebrow">Our story</span>
            <h2>Fibreglass craft, five decades on</h2>
            <p>Since {CONTACT.since}, Technofibers has been hand-laminating fibreglass products. Our flagship range of laminated sand filters is made for public swimming pools, with vessels built to resist water pressure, pool chemicals and mechanical loads.</p>
            <p>Alongside filtration tanks, we make FRP skylight domes and pyramids and louvers, and we take on repair and renovation of existing FRP work.</p>
            <Link className="btn btn-primary" to="/contact">Talk to our team <Arrow /></Link>
          </Reveal>
        </div>
      </section>

      <section className="stats wrap about-stats">
        <Reveal className="stat card"><b><CountUp to={CONTACT.since} /></b><span>year we started</span></Reveal>
        <Reveal className="stat card" delay={80}><b><CountUp to={5} /></b><span>product lines</span></Reveal>
        <Reveal className="stat card" delay={160}><b><CountUp to={7} /></b><span>filter models, F-500 to FH-950</span></Reveal>
        <Reveal className="stat card" delay={240}><b><CountUp to={3.75} decimals={2} /></b><span>bar factory test pressure</span></Reveal>
      </section>

      <section className="sec sec-tint">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Why Technofibers</span>
            <h2>Built to last</h2>
          </Reveal>
          <div className="vgrid">
            {VALUES.map(([t, d], k) => (
              <Reveal className="card vcard" key={t} delay={k * 90}>
                <b>{String(k + 1).padStart(2, '0')}</b>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">What we do</span>
            <h2>Our product lines</h2>
          </Reveal>
          <div className="plist">
            {PRODUCTS.map((p, k) => (
              <Reveal key={p.slug} delay={k * 70}>
                <Link className="card prow" to={`/products/${p.slug}`}>
                  <span className="pi">
                    {p.image
                      ? <img src={p.image} alt="" loading="lazy" />
                      : <ProductIcon name={p.icon} />}
                  </span>
                  <span><strong>{p.name}</strong><small>{p.short}</small></span>
                  <Arrow />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-tint">
        <div className="wrap split">
          <Reveal className="split-copy">
            <span className="eyebrow">Materials and quality</span>
            <h2>The right material for every part</h2>
            <p>FRP for the vessel, PVC for piping, polypropylene and ABS for internal and moulded components, and stainless steel and nickel-plated brass for bolts and nuts. Each material is chosen for strength and resistance to pool chemicals.</p>
          </Reveal>
          <Reveal className="split-media" delay={120}>
            <div className="card photo"><img src={range} alt="Technofibers filters in a row" loading="lazy" /></div>
          </Reveal>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-in">
          <Reveal><h2>Have a project in mind?</h2><p>Request a quote and we will help you pick the right product.</p></Reveal>
          <Reveal className="cta-btns" delay={100}>
            <Link className="btn btn-white btn-lg" to="/request-a-quote">Request a Quote</Link>
            <Link className="btn btn-outline btn-lg" to="/contact">Contact us</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
