import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal, { CountUp } from '../components/Reveal.jsx'
import Anatomy from '../components/Anatomy.jsx'
import Flow from '../components/Flow.jsx'
import ClientLogos from '../components/ClientLogos.jsx'
import Services from '../components/Services.jsx'
import ProductShowcase from '../components/ProductShowcase.jsx'
import { ProductIcon, Arrow, PhoneIcon } from '../components/Icons.jsx'
import { PRODUCTS, MODELS, CONTACT } from '../data/site.js'
import filter from '../assets/filter.webp'
import ring from '../assets/ring.webp'
import range from '../assets/d1.jpeg'
import pyramid from '../assets/d2.jpeg'
import ab from '../assets/ab.jpeg'
import lov from '../assets/lo.jpeg'


import filterRange from '../assets/range.webp'
import zCover from '../assets/zoom-cover.webp'
import zManuel from '../assets/zoom-manuel.webp'

const HERO_SLIDES = [
  {
    title: 'Swimming Pool Sand Filter Tanks',
    image: filter,
    alt: 'Technofibers FRP laminated sand filter',
  },
  {
    title: 'FRP Skylight Pyramid',
    image: range,
    alt: 'Technofibers swimming pool filter tank range',
  },
  {
    title: 'FRP Skylight Dome',
    image: pyramid,
    alt: 'Skylight dome on a modern building',
  },
  {
    title: 'FRP Louvers',
    image: lov,
    alt: 'Architectural skylight louvers',
  },
  
]

const MATERIALS = [
  ['FRP, fibreglass', 'Main filter vessel', 'Strength, chemical and corrosion resistance'],
  ['PP, polypropylene', 'Internal components', 'Lightweight, resists many pool chemicals'],
  ['ABS', 'Moulded components', 'Impact resistance and rigidity'],
  ['PVC', 'Internal piping, connections', 'Chemical and corrosion resistance'],
  ['INOX, stainless steel', 'Bolts and fasteners', 'Mechanical strength, corrosion resistance'],
  ['Nickel-plated brass', 'Nuts', 'Strong thread, protected surface'],
]

const PRODUCT_IMAGES = {
  'frp-sand-filter-tanks': filter,
  'frp-skylight-dome': pyramid,
  'frp-pyramid': range,
  'frp-customized-manufacturer': filterRange,
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [previousSlide, setPreviousSlide] = useState(null)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [exitOffset, setExitOffset] = useState(0)
  const [slideDirection, setSlideDirection] = useState(1)
  const pointerStart = useRef(null)
  const slide = HERO_SLIDES[activeSlide]

  const changeSlide = (nextSlide, direction = 1) => {
    if (nextSlide === activeSlide) return
    setPreviousSlide(activeSlide)
    setSlideDirection(direction)
    setActiveSlide(nextSlide)
  }

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    pointerStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
    setExitOffset(0)
  }

  const handlePointerMove = (event) => {
    if (pointerStart.current === null || event.pointerId !== pointerStart.current.id) return

    const distanceX = event.clientX - pointerStart.current.x
    const distanceY = event.clientY - pointerStart.current.y
    if (Math.abs(distanceX) <= Math.abs(distanceY)) return

    setDragOffset(distanceX)
  }

  const handlePointerUp = (event) => {
    if (pointerStart.current === null || event.pointerId !== pointerStart.current.id) return

    const distanceX = event.clientX - pointerStart.current.x
    const distanceY = event.clientY - pointerStart.current.y
    pointerStart.current = null
    setIsDragging(false)

    if (Math.abs(distanceX) < 48 || Math.abs(distanceX) <= Math.abs(distanceY)) {
      setDragOffset(0)
      return
    }

    const direction = distanceX < 0 ? 1 : -1
    setExitOffset(distanceX)
    setDragOffset(0)
    changeSlide((activeSlide + direction + HERO_SLIDES.length) % HERO_SLIDES.length, direction)
  }

  const handlePointerCancel = () => {
    pointerStart.current = null
    setIsDragging(false)
    setDragOffset(0)
  }

  useEffect(() => {
    if (isDragging) return undefined

    const timer = window.setTimeout(() => {
      setPreviousSlide(activeSlide)
      setSlideDirection(1)
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length)
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [activeSlide, isDragging])

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            {/* <span className="eyebrow">FRP Manufacturer</span> */}
            <h1>
              <span>Leading FRP Manufacturer in India</span>
              <span className="hero-title-line" key={activeSlide}>{slide.title}</span>
            </h1>
            <p>Swimming pool filtration tanks, skylight domes and pyramids, louvers, and FRP repair and renovation work.</p>
            <div className="hero-btns">
              <Link className="btn btn-primary btn-lg" to="/request-a-quote">Request a Quote <Arrow /></Link>
              <a className="btn btn-ghost btn-lg" href="#products">Explore products</a>
            </div>
          </div>

          <div
            className="hero-art"
            aria-hidden="false"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            <img className="ring" src={ring} alt="" draggable={false} />
            <div className="hero-product-mask">
              {previousSlide !== null && (
                <img
                  key={`out-${previousSlide}`}
                  className={`hero-product ${previousSlide === 0 ? 'hero-product-filter' : ''} hero-product-exit`}
                  src={HERO_SLIDES[previousSlide].image}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  style={{
                    '--drag-offset': `${exitOffset}px`,
                    '--hero-exit-x': slideDirection > 0 ? '-155%' : '55%',
                  }}
                />
              )}
              <img
                key={`in-${activeSlide}`}
                src={slide.image}
                alt={slide.alt}
                fetchPriority={activeSlide === 0 ? 'high' : undefined}
                onAnimationEnd={previousSlide !== null ? () => {
                  setPreviousSlide(null)
                  setExitOffset(0)
                } : undefined}
                draggable={false}
                className={`hero-product ${activeSlide === 0 ? 'hero-product-filter' : ''} ${previousSlide !== null ? 'hero-product-enter' : ''} ${isDragging ? 'hero-product-dragging' : ''}`}
                style={{
                  transform: dragOffset ? `translate(calc(-50% + ${dragOffset}px), -50%)` : undefined,
                  '--hero-enter-x': slideDirection > 0 ? '55%' : '-155%',
                }}
              />
            </div>
            {activeSlide < 1 && (
              <>
                <span className="chip c1"><i />Pressure gauge</span>
                <span className="chip c2"><i />Multiport valve  </span>


                <span className="chip c3"><i />Side Manuel </span>
              </>
            )}
          </div>
        </div>
        <div className="waves" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path className="w1" d="M0 60 C240 120 480 0 720 50 S1200 110 1440 40 V120 H0z" /><path className="w2" d="M0 80 C260 20 520 120 760 70 S1220 20 1440 80 V120 H0z" /></svg>
        </div>
      </section>

      {/* STATS */}
      <section className="stats wrap">
        <Reveal className="stat card"><b>25+ </b><span>Experience </span></Reveal>
                <Reveal className="stat card"><b>200+ </b><span>Projects  </span></Reveal>
        <Reveal className="stat card"><b>50+ </b><span>  products Manufactured </span></Reveal>
        <Reveal className="stat card"><b>25+ </b><span>custom FRP solution </span></Reveal>

        
        
              </section>


      {/* ABOUT */}
      <section className="sec home-about">
        <div className="wrap">
          <Reveal className="home-about-heading">
            <span className="home-about-label">About us</span>
            <span className="home-about-rule" aria-hidden="true" />
          </Reveal>
          <div className="home-about-layout">
            <Reveal className="home-about-media">
              <img src={ab} alt="Technofibers swimming pool filter tanks in a range of sizes" loading="lazy" />
            </Reveal>
            <Reveal className="home-about-copy" delay={120}>
              <h2>FRP Solution for Residential and Commercial Projects</h2>
              <p>The growing demand for lightweight, corrosion-resistant and durable products has made Fibreglass Reinforced Plastic (FRP) a preferred choice across various industries.</p>
              <p><b>TechnoFibers</b> is an FRP manufacturer and exporter based in Auroville, India, with <b>25+ years of experience </b>  in manufacturing hand-laminated fibreglass swimming pool filtration tanks, FRP skylight domes, pyramids and customised fibreglass products. </p>
              <p>Combining skilled craftsmanship, manufacturing expertise and quality materials, we deliver reliable FRP solutions to customers globally. Our commitment to precision, durability and consistent quality drives every product we manufacture.</p>
              <Link className="btn btn-primary home-about-link" to="/about">Know More About Us <Arrow /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <Services />

      {/* <ProductShowcase /> */}

      {/* PRODUCTS */}
      <section className="sec" id="products">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Products</span>
            <h2>Our Products</h2>
            <p>Lightweight, durable and corrosion-resistant FRP solutions, built to international standards. </p>
          </Reveal>
          <div className="pgrid">
            {PRODUCTS.slice(0, 5).map((p, k) => (
              <Reveal as="article" className={`pcard card ${k === 0 ? 'feat' : ''}`} key={p.slug} delay={k * 80}>
                <Link to={`/products/${p.slug}`} className="pcard-link">
                  <div className="pcard-media">
                    {PRODUCT_IMAGES[p.slug] || p.image
                      ? <img src={PRODUCT_IMAGES[p.slug] || p.image} alt="" loading="lazy" />
                      : <ProductIcon name={p.icon} />}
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



   

            <ClientLogos />

      <section className="home-location" aria-labelledby="home-location-title">
        <div className="wrap">
          <div className="home-location-country"><span>India</span></div>
          <div className="home-location-grid">
            <div className="home-location-copy">
              <h2 id="home-location-title">Our Location</h2>
              <p className="home-location-company">TechnoFibers</p>
              <h3>Address</h3>
              <address>{CONTACT.address}</address>
              <div className="home-location-contact">
                <div>
                  <h3>Phone</h3>
                  <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
                </div>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
              </div>
            </div>
            <div className="home-location-map">
              <h3>Map Pin</h3>
              <iframe
                title="Technofibers location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3902.8346161382965!2d79.8453775!3d11.985943100000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53656aa8f015b5%3A0xe68a6083bcc0ce05!2sTechnofibers%20-%20FRP%20Manufactures%20%26%20Exporters!5e0!3m2!1sen!2sin!4v1796988233082!5m2!1sen!2sin"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
             
            </div>
          </div>
        </div>
      </section>



      



      {/* CTA */}
      {/* <section className="cta">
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
      </section> */}



    </>

    
  )
}
