import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Arrow, FeatureIcon } from '../components/Icons.jsx'
import ComingSoon from './ComingSoon.jsx'
import { CONTACT, PRODUCTS } from '../data/site.js'
import { PRODUCT_PAGE_DETAILS } from '../data/productPages.js'
import customizedManufactureImages from '../data/customizedManufactureImages.js'

function ProductImageCarousel({ images, label }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const pointerStartX = useRef(null)

  useEffect(() => {
    if (images.length < 2 || paused) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % images.length)
    }, 3000)

    return () => window.clearInterval(intervalId)
  }, [images.length, paused])

  const moveSlide = (direction) => {
    setActiveIndex((index) => (index + direction + images.length) % images.length)
  }

  const handlePointerUp = (event) => {
    if (pointerStartX.current === null) return

    const distance = event.clientX - pointerStartX.current
    pointerStartX.current = null
    if (Math.abs(distance) > 40) moveSlide(distance < 0 ? 1 : -1)
  }

  return (
    <div
      className="product-overview-carousel"
      role="group"
      aria-label={`${label} images`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
      onPointerDown={(event) => { pointerStartX.current = event.clientX }}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { pointerStartX.current = null }}
    >
      {images.map((image, index) => (
        <img
          className={`product-overview-slide${index === activeIndex ? ' is-active' : ''}`}
          key={image.src}
          src={image.src}
          alt={image.alt}
          aria-hidden={index !== activeIndex}
          draggable="false"
        />
      ))}
      {images.length > 1 && (
        <>
          <button
            className="product-overview-carousel-button previous"
            type="button"
            aria-label="Previous product image"
            onClick={() => moveSlide(-1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button
            className="product-overview-carousel-button next"
            type="button"
            aria-label="Next product image"
            onClick={() => moveSlide(1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </>
      )}
    </div>
  )
}

function ProductApplicationsCarousel({ applications }) {
  const trackRef = useRef(null)

  const scrollByCard = (direction) => {
    const track = trackRef.current
    const card = track?.querySelector('.product-application')
    if (!track || !card) return

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: 'smooth',
    })
  }

  return (
    <div className="product-application-slider">
      <div className="product-application-controls">
        <button
          className="product-application-control"
          type="button"
          aria-label="Previous product application"
          onClick={() => scrollByCard(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <button
          className="product-application-control"
          type="button"
          aria-label="Next product application"
          onClick={() => scrollByCard(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
      <ul
        className="product-application-grid"
        ref={trackRef}
        tabIndex={0}
        aria-label="Product application images"
      >
        {applications.map((application) => (
          <li className="product-application" key={application.title}>
            <img src={application.src} alt={application.alt} loading="lazy" />
            <strong>{application.title}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CatalogRequestDialog({ open, onClose, productTitle }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const submitRequest = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `Product: ${productTitle}`,
      `Message: ${formData.get('message') || 'No additional details'}`,
    ].join('\n')
    const subject = encodeURIComponent(`Product catalogue request: ${productTitle}`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${encodeURIComponent(body)}`
  }

  return (
    <dialog
      className="catalog-request-dialog"
      ref={dialogRef}
      aria-labelledby="catalog-request-title"
      aria-describedby="catalog-request-description"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="catalog-request-dialog-content">
        <button className="catalog-request-dialog-close" type="button" aria-label="Close catalogue request" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
        <h2 id="catalog-request-title">Request a product catalogue</h2>
        <p id="catalog-request-description" className="catalog-request-dialog-intro">
          Share your details and your email app will open with a catalogue request for {productTitle}.
        </p>
        <form className="catalog-request-form" onSubmit={submitRequest}>
          <div className="fgrid">
            <label>Full name<input name="name" required autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label className="full">Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
            <label className="full">Message (optional)<textarea name="message" rows="3" /></label>
          </div>
          <button className="btn btn-primary btn-lg" type="submit">Send catalogue request <Arrow /></button>
        </form>
      </div>
    </dialog>
  )
}

function CustomManufactureGallery() {
  const rows = [
    customizedManufactureImages.filter((_, index) => index % 2 === 0),
    customizedManufactureImages.filter((_, index) => index % 2 === 1),
  ]

  return (
    <section className="sec custom-manufacture-products" aria-labelledby="custom-manufacture-products-heading">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="custom-manufacture-products-heading">Our Customised FRP Products</h2>
        </div>
        <div className="custom-manufacture-marquee">
          {rows.map((row, rowIndex) => (
            <div
              className={`custom-manufacture-marquee-row${rowIndex === 1 ? ' custom-manufacture-marquee-row--reverse' : ''}`}
              key={rowIndex}
              role="group"
              aria-label={`Custom FRP products row ${rowIndex + 1}`}
              tabIndex={0}
            >
              <div className="custom-manufacture-marquee-track">
                {[false, true].map((isClone) => (
                  <ul
                    className="custom-manufacture-marquee-group"
                    key={String(isClone)}
                    aria-hidden={isClone || undefined}
                  >
                    {row.map(({ src, alt }) => (
                      <li className="custom-manufacture-marquee-card" key={`${src}-${isClone ? 'clone' : 'original'}`}>
                        <img src={src} alt={isClone ? '' : alt} loading="lazy" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const [heightUnit, setHeightUnit] = useState('cm')
  const [catalogDialogOpen, setCatalogDialogOpen] = useState(false)
  const product = PRODUCTS.find((item) => item.slug === slug)
  const details = slug ? PRODUCT_PAGE_DETAILS[slug] : undefined

  if (!product || !details) return <ComingSoon />

  const overviewImages = details.overviewImages || (details.image ? [{ src: details.image, alt: details.imageAlt }] : [])
  const wideHeroImage = details.heroImageLayout === 'wide'

  return (
    <>
      <section className="product-detail-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <Link to="/#products">Products</Link> <span>/</span> <b>{details.title.replace(/^Hand-Laminated\s+/i, '')}</b>
          </nav>
          <div className={`product-detail-hero-grid${details.image ? '' : ' no-media'}${wideHeroImage ? ' product-detail-hero-grid--wide' : ''}`}>
            <div className="product-detail-intro">
              <span className="eyebrow">{details.eyebrow}</span>
              <h1>{details.title}</h1>
              <p>{details.lead}</p>
              <div className="product-detail-actions">
                <Link className="btn btn-primary btn-lg" to={details.ctaTo || '/contact'}>{details.quoteLabel} <Arrow /></Link>
                {details.catalogRequest && (
                  <button className="btn btn-ghost btn-lg" type="button" onClick={() => setCatalogDialogOpen(true)}>
                    {details.catalogLabel} <Arrow />
                  </button>
                )}
              </div>
            </div>
            {details.image && (
              <div className={`product-detail-hero-media${wideHeroImage ? ' product-detail-hero-media--wide' : ''}`}>
                <img src={details.image} alt={details.imageAlt || details.title} loading="eager" />
              </div>
            )}
          </div>
        </div>
        <div className="waves" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path className="w1" d="M0 60 C240 120 480 0 720 50 S1200 110 1440 40 V120 H0z" />
            <path className="w2" d="M0 80 C260 20 520 120 760 70 S1220 20 1440 80 V120 H0z" />
          </svg>
        </div>
      </section>

      {details.catalogRequest && (
        <CatalogRequestDialog
          open={catalogDialogOpen}
          onClose={() => setCatalogDialogOpen(false)}
          productTitle={details.title}
        />
      )}

      {details.overview && (
        <section className="sec product-overview" aria-labelledby={`product-overview-${slug}`}>
          <div className="wrap">
            <div className={`product-overview-layout${overviewImages.length ? '' : ' no-media'}`}>
              {overviewImages.length > 0 && (
                <ProductImageCarousel images={overviewImages} label={details.title} />
              )}
              <div className="product-overview-content">
                <div className="product-section-heading">
                  {details.overviewEyebrow && <span className="eyebrow">{details.overviewEyebrow}</span>}
                  <h2 id={`product-overview-${slug}`}>{details.overviewHeading}</h2>
                </div>
                <div className="product-overview-copy">
                  {details.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {details.showCustomManufactureGallery && <CustomManufactureGallery />}

      {details.features && (
        <section
          className={`sec sec-tint${slug === 'frp-skylight-pyramid' ? ' pyramid-features' : ''}${slug === 'frp-skylight-dome' ? ' dome-features' : ''}${slug === 'frp-louvers' ? ' louver-features' : ''}`}
          aria-labelledby={`product-features-${slug}`}
        >
          <div className="wrap">
            <div className="sec-head">
              <h2 id={`product-features-${slug}`}>{details.featuresHeading}</h2>
            </div>
            <div className="product-feature-grid">
              {details.features.map((feature, index) => (
                <article className="card product-feature-card" key={feature.title}>
                  <span className="product-feature-mark" aria-hidden="true">
                    <FeatureIcon name={feature.icon || ['stack', 'gauge', 'shield', 'settings', 'drops', 'cube'][index % 6]} />
                  </span>
                  <h3>{feature.title}</h3>
                  {feature.text && <p>{feature.text}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {details.rangeRows && (
        <section className="sec product-range" aria-labelledby={`product-range-${slug}`}>
          <div className="wrap">
            <div className="sec-head">
              <h2 id={`product-range-${slug}`}>Product Range - Our Model</h2>
            </div>
            <div className="product-table-wrap">
              <div className="product-table-title">
                <span>Product Range &amp; Dimensions</span>
                <div className="product-range-unit-toggle" role="group" aria-label="Height unit">
                  <button type="button" aria-pressed={heightUnit === 'cm'} onClick={() => setHeightUnit('cm')}>cm</button>
                  <button type="button" aria-pressed={heightUnit === 'mm'} onClick={() => setHeightUnit('mm')}>mm</button>
                </div>
              </div>
              <table className="product-data-table">
                <thead>
                  <tr><th>Product Code</th><th>Description</th><th>Height ({heightUnit})</th></tr>
                </thead>
                <tbody>
                  {details.rangeRows.map((row) => (
                    <tr key={row.code}>
                      <td data-l="Product Code">{row.code}</td>
                      <td data-l="Description">{row.description}</td>
                      <td data-l={`Height (${heightUnit})`}>{heightUnit === 'cm' ? row.height : row.heightMm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {details.applications && (
        <section className="sec product-applications" aria-labelledby={`product-applications-${slug}`}>
          <div className="wrap">
            <div className="sec-head product-applications-head">
              <h2 id={`product-applications-${slug}`}>Product Applications</h2>
            </div>
            <ProductApplicationsCarousel applications={details.applications} />
          </div>
        </section>
      )}

      {details.specifications && (
        <section className="sec sec-tint product-specifications" aria-labelledby={`product-specifications-${slug}`}>
          <div className="wrap">
            <div className="sec-head">
              <h2 id={`product-specifications-${slug}`}>{details.specificationsHeading}</h2>
            </div>
            <div className="product-table-wrap">
              <table className="product-data-table">
                <thead>
                  <tr><th>Parameter</th><th>Specification</th></tr>
                </thead>
                <tbody>
                  {details.specifications.map((specification) => (
                    <tr key={specification.parameter}>
                      <td data-l="Parameter">{specification.parameter}</td>
                      <td data-l="Specification">{specification.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="cta product-detail-cta" aria-labelledby={`product-enquiry-${slug}`}>
        <div className="wrap cta-in">
          <div className="product-detail-cta-copy">
            <h2 id={`product-enquiry-${slug}`}>Business Enquiry</h2>
            <p>Have a project in mind? Request a quote and we will help you pick the right product.</p>
          </div>
          <div className="cta-btns">
            <Link className="btn btn-white btn-lg" to={details.ctaTo || '/contact'}>Request a Quote <Arrow /></Link>
            <Link className="btn btn-outline btn-lg" to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
