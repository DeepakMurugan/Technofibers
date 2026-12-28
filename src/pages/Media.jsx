import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import filterTank from '../assets/filter.webp'
import filterLineup from '../assets/about.png'
import filterWorkshop from '../assets/herotank.png'
import filterHero from '../assets/tankhero.jpeg'
import filterRange from '../assets/range.webp'
import filterCutaway from '../assets/cutaway.webp'
import filterBase from '../assets/zoom-base.webp'
import filterCover from '../assets/zoom-cover.webp'
import filterManual from '../assets/zoom-manuel.webp'
import filterPipes from '../assets/zoom-pipes.webp'
import filterValve from '../assets/zoom-valve.webp'
import filterTankOne from '../assets/ta1.jpeg'
import filterTankTwo from '../assets/ta2.jpeg'
import filterTankThree from '../assets/ta3.jpeg'
import pyramidCutaway from '../assets/d1.png'
import pyramidInterior from '../assets/d2.png'
import domeProduct from '../assets/do1.png'
import domeInstall from '../assets/do2.png'
import domeProject from '../assets/do3.JPG'
import domeInteriorDetail from '../assets/do4.png'
import domeAltView from '../assets/do5.jpeg'
import domeProjectView from '../assets/doms.jpeg'
import louverCutaway from '../assets/lo.png'
import louverOne from '../assets/lt1.jpg'
import louverTwo from '../assets/lt2.jpg'
import louverThree from '../assets/lt3.jpg'
import louverFour from '../assets/lt4.png'
import louverFive from '../assets/lt5.png'
import pyramidView from '../assets/pyramid.jpeg'
import domeCircularInterior from '../assets/py1.jpeg'
import domeCircularCeiling from '../assets/py2.jpeg'
import domeCircularRoof from '../assets/py3.jpeg'
import pyramidOne from '../assets/pyr1.png'
import pyramidThree from '../assets/pyr3.jpg'
import pyramidFour from '../assets/pyr4.jpg'
import pyramidFive from '../assets/pyr5.jpg'
import pyramidSix from '../assets/pyr6.png'
import workshopOne from '../assets/ab.jpeg'
import workshopTwo from '../assets/abb.jpeg'
import exportWorkshop from '../assets/media/pe1.jpg'
import exportLoading from '../assets/media/pe2.jpg'
import exportTruck from '../assets/media/pe3.jpg'
import packagingCraneLoading from '../assets/media/pk1.jpeg'
import packagingCraneTransfer from '../assets/media/pk2.jpeg'
import packagingTankDispatch from '../assets/media/pk3.jpeg'
import pyramidInstall from '../assets/media/p1.jpg'
import pyramidBuild from '../assets/media/p2.jpg'
import pyramidProject from '../assets/media/p3.jpg'
import louverBuilding from '../assets/media/l1.jpg'
import louverHouse from '../assets/media/l2.jpg'
import louverApartment from '../assets/media/l3.jpg'
import domeInterior from '../assets/media/d1.jpg'
import domeHallway from '../assets/media/d2.jpeg'
import domeStairwell from '../assets/media/d3.jpeg'
import domeWorkshop from '../assets/media/d4.jpg'

const customizedManufactureImages = Object.entries(import.meta.glob(
  [
    '../assets/media/cu*.jpg',
    '!../assets/media/cu (6).jpg',
  ],
  { eager: true, import: 'default', query: '?url' },
))
  .sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true }))
  .map(([, src], index) => ({
    src,
    alt: `Customized FRP manufacturing project ${index + 1}`,
    categories: ['Customized Manufacture'],
  }))

const CATEGORIES = [
  'All',
  'Sand filter tanks',
  'FRP Skylight Pyramid',
  'FRP Skylight Dome',
  'FRP Louvers',
  'Customized Manufacture',
  'Packaging & Exports',
]

const GALLERY_ITEMS = [
  { src: filterTank, alt: 'FRP sand filter tank', categories: ['Sand filter tanks'] },
  // { src: filterLineup, alt: 'FRP sand filter tanks in multiple sizes', categories: ['Sand filter tanks'] },
  { src: filterWorkshop, alt: 'FRP sand filter tanks in multiple sizes', categories: ['Sand filter tanks'] },
  // { src: filterHero, alt: 'FRP sand filter tank installation', categories: ['Sand filter tanks'] },
  // { src: filterRange, alt: 'Range of FRP sand filter tanks', categories: ['Sand filter tanks'] },
  // { src: filterCutaway, alt: 'Cutaway view of an FRP sand filtration tank', categories: ['Sand filter tanks'] },
  // { src: filterBase, alt: 'Base detail of an FRP sand filter tank', categories: ['Sand filter tanks'] },
  // { src: filterCover, alt: 'Top cover detail of an FRP sand filter tank', categories: ['Sand filter tanks'] },
  // { src: filterManual, alt: 'Manual valve on an FRP sand filter tank', categories: ['Sand filter tanks'] },
  // { src: filterPipes, alt: 'Piping connections for an FRP sand filter tank', categories: ['Sand filter tanks'] },
  // { src: filterValve, alt: 'Multiport valve on an FRP sand filter tank', categories: ['Sand filter tanks'] },
  { src: filterTankOne, alt: 'FRP sand filter tank with top-mounted valve', categories: ['Sand filter tanks'] },
  { src: filterTankTwo, alt: 'Close view of an FRP sand filter tank access cover', categories: ['Sand filter tanks'] },
  { src: filterTankThree, alt: 'FRP sand filter tank and valve assembly', categories: ['Sand filter tanks'] },
  { src: exportWorkshop, alt: 'Packaged FRP tanks prepared for shipment', categories: ['Sand filter tanks', 'Packaging & Exports'] },
  { src: exportLoading, alt: 'FRP tanks being loaded for delivery', categories: ['Sand filter tanks', 'Packaging & Exports'] },
  { src: exportTruck, alt: 'FRP tanks secured on a delivery truck', categories: ['Sand filter tanks', 'Packaging & Exports'] },
  { src: pyramidCutaway, alt: 'Architectural cutaway with a skylight pyramid', categories: ['FRP Skylight Pyramid'] },
  // { src: pyramidInterior, alt: 'Interior cutaway with a square skylight pyramid', categories: ['FRP Skylight Pyramid'] },
  // { src: pyramidView, alt: 'FRP skylight pyramid bringing daylight into a home', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidOne, alt: 'FRP skylight installation above a staircase', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidThree, alt: 'FRP skylight pyramid installed on a rooftop', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidFour, alt: 'FRP skylight pyramid above an interior', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidFive, alt: 'Translucent FRP pyramid skylight', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidSix, alt: 'Completed rooftop FRP skylight installation', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidInstall, alt: 'FRP skylight pyramid installation in progress', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidBuild, alt: 'Large FRP skylight pyramid on a rooftop', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidProject, alt: 'Completed rooftop FRP skylight pyramid', categories: ['FRP Skylight Pyramid'] },
  { src: domeCircularInterior, alt: 'Circular FRP skylight illuminating an interior', categories: ['FRP Skylight Dome'] },
  { src: domeCircularCeiling, alt: 'Circular FRP skylight fitted into a ceiling', categories: ['FRP Skylight Dome'] },
  { src: domeCircularRoof, alt: 'Circular FRP skylight installed on a rooftop', categories: ['FRP Skylight Dome'] },
  { src: domeProduct, alt: 'Translucent FRP skylight dome product', categories: ['FRP Skylight Dome'] },
  { src: domeInstall, alt: 'FRP skylight dome installed on a rooftop', categories: ['FRP Skylight Dome'] },
  { src: domeProject, alt: 'Completed FRP skylight dome project', categories: ['FRP Skylight Dome'] },
  { src: domeInteriorDetail, alt: 'Natural light through an FRP skylight dome', categories: ['FRP Skylight Dome'] },
  { src: domeAltView, alt: 'FRP skylight dome in a commercial interior', categories: ['FRP Skylight Dome'] },
  { src: domeProjectView, alt: 'Installed FRP skylight dome project', categories: ['FRP Skylight Dome'] },
  { src: domeInterior, alt: 'View through an installed circular FRP skylight dome', categories: ['FRP Skylight Dome'] },
  { src: domeHallway, alt: 'Circular FRP skylight dome above an interior hallway', categories: ['FRP Skylight Dome'] },
  { src: domeStairwell, alt: 'Circular skylight dome above a stairwell', categories: ['FRP Skylight Dome'] },
  { src: domeWorkshop, alt: 'Circular FRP skylight dome component in the workshop', categories: ['FRP Skylight Dome', ] },
  { src: louverCutaway, alt: 'Architectural cutaway showing FRP louvers', categories: ['FRP Louvers'] },
  { src: louverOne, alt: 'FRP louver profiles being prepared in the workshop', categories: ['FRP Louvers', 'Customized Manufacture'] },
  { src: louverTwo, alt: 'Interior with a wide FRP louver installation', categories: ['FRP Louvers'] },
  { src: louverThree, alt: 'Building facade fitted with FRP louvers', categories: ['FRP Louvers'] },
  { src: louverFour, alt: 'Residential building with horizontal FRP louvers', categories: ['FRP Louvers'] },
  { src: louverFive, alt: 'Residential windows fitted with FRP louvers', categories: ['FRP Louvers'] },
  { src: louverBuilding, alt: 'Modern building with horizontal FRP louvers', categories: ['FRP Louvers'] },
  { src: louverHouse, alt: 'House exterior with vertical FRP louvers', categories: ['FRP Louvers'] },
  { src: louverApartment, alt: 'Apartment facade with FRP louvers', categories: ['FRP Louvers'] },
  // { src: customCanopy, alt: 'Custom-built outdoor FRP canopy structure', categories: ['Customized Manufacture'] },
  { src: workshopOne, alt: 'FRP tank finishing work in the workshop', categories: ['Sand filter tanks', ] },
  { src: workshopTwo, alt: 'FRP tank manufacturing in the workshop', categories: ['Sand filter tanks', ] },
  { src: packagingCraneLoading, alt: 'FRP structure loaded onto a truck for shipment', categories: ['Packaging & Exports'] },
  { src: packagingCraneTransfer, alt: 'FRP structure lifted by crane for transport', categories: ['Packaging & Exports'] },
  { src: packagingTankDispatch, alt: 'FRP tanks staged for dispatch', categories: ['Packaging & Exports'] },
  ...customizedManufactureImages,
]

export default function Media() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const trackRef = useRef(null)
  const closeButtonRef = useRef(null)
  const lastTriggerRef = useRef(null)
  const lightboxOpen = lightboxIndex !== null
  const visibleItems = activeCategory === 'All'
    ? GALLERY_ITEMS
<<<<<<< HEAD
    : GALLERY_ITEMS.filter((item, index, items) => (
      item.categories.includes(activeCategory)
      && items.findIndex((candidate) => candidate.src === item.src && candidate.categories.includes(activeCategory)) === index
    ))
=======
    : GALLERY_ITEMS.filter((item) => item.categories.includes(activeCategory))
>>>>>>> 425be608c9326a1d359aa3fb24edc688cbb2bb45

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
  }, [activeCategory])

  useEffect(() => {
<<<<<<< HEAD
    const track = trackRef.current
    if (!track || lightboxOpen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const interval = window.setInterval(() => {
      if (document.hidden) return

      const maxScroll = track.scrollWidth - track.clientWidth
      if (maxScroll <= 0) return

      track.scrollTo({
        left: track.scrollLeft >= maxScroll - 8 ? 0 : track.scrollLeft + track.clientWidth,
        behavior: 'smooth',
      })
    }, 5000)

    return () => window.clearInterval(interval)
  }, [activeCategory, lightboxOpen, visibleItems.length])

  useEffect(() => {
=======
>>>>>>> 425be608c9326a1d359aa3fb24edc688cbb2bb45
    if (!lightboxOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
        window.requestAnimationFrame(() => lastTriggerRef.current?.focus())
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setLightboxIndex((index) => (index + 1) % visibleItems.length)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setLightboxIndex((index) => (index - 1 + visibleItems.length) % visibleItems.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxOpen, visibleItems.length])

  const scrollByCard = (direction) => {
    const track = trackRef.current
    const card = track?.querySelector('.media-gallery-card')
    if (!track || !card) return

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: 'smooth',
    })
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus())
  }

  return (
    <>
      <PageHero
        crumb="Media"
        eyebrow="Media"
        title="Media"
        text="Explore our products, manufacturing capabilities and completed projects."
      />
      <section className="sec media-gallery" aria-labelledby="media-gallery-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="media-gallery-heading">Explore Our Gallery</h2>
          </div>
          <div className="media-gallery-filters" role="group" aria-label="Filter gallery">
            {CATEGORIES.map((category) => (
              <button
                className={`media-gallery-filter${activeCategory === category ? ' active' : ''}`}
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          {visibleItems.length > 0 ? (
            <div className="media-gallery-carousel">
              <div className="media-gallery-carousel-controls">
                <button
                  className="media-gallery-carousel-control"
                  type="button"
                  aria-label="Previous gallery images"
                  onClick={() => scrollByCard(-1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <button
                  className="media-gallery-carousel-control"
                  type="button"
                  aria-label="Next gallery images"
                  onClick={() => scrollByCard(1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
                </button>
              </div>
              <ul
                className="media-gallery-grid"
                ref={trackRef}
                tabIndex={0}
                aria-label={`${activeCategory} gallery images`}
              >
                {visibleItems.map((item, index) => (
                  <li className="media-gallery-card" key={`${item.categories.join('-')}-${item.src}`}>
                    <button
                      className="media-gallery-image-button"
                      type="button"
                      aria-label={`Open image ${index + 1}: ${item.alt}`}
                      onClick={(event) => {
                        lastTriggerRef.current = event.currentTarget
                        setLightboxIndex(index)
                      }}
                    >
                      <img src={item.src} alt={item.alt} loading="lazy" />
                      <span className="media-gallery-zoom" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 4.12 11.53L20 20.9M15 10.5h-9m4.5-4.5v9" /></svg>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="media-gallery-empty" role="status">
              Images for {activeCategory} will be added to the gallery soon.
            </p>
          )}
        </div>
      </section>
      {lightboxIndex !== null && (
        <div
          className="media-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox()
          }}
        >
          <button
            className="media-lightbox-close"
            type="button"
            aria-label="Close image viewer"
            onClick={closeLightbox}
            ref={closeButtonRef}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
          {visibleItems.length > 1 && (
            <>
              <button
                className="media-lightbox-arrow previous"
                type="button"
                aria-label="Previous image"
                onClick={(event) => {
                  event.stopPropagation()
                  setLightboxIndex((index) => (index - 1 + visibleItems.length) % visibleItems.length)
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button
                className="media-lightbox-arrow next"
                type="button"
                aria-label="Next image"
                onClick={(event) => {
                  event.stopPropagation()
                  setLightboxIndex((index) => (index + 1) % visibleItems.length)
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </>
          )}
          <div className="media-lightbox-stage" onClick={(event) => event.stopPropagation()}>
            <img src={visibleItems[lightboxIndex].src} alt={visibleItems[lightboxIndex].alt} />
          </div>
          <span className="media-lightbox-count" aria-live="polite">
            {lightboxIndex + 1} / {visibleItems.length}
          </span>
        </div>
      )}
    </>
  )
}
