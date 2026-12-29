import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import pyramidInstallOne from '../assets/media/p1.jpg'
import pyramidInstallTwo from '../assets/media/p2.jpg'
import pyramidInstallThree from '../assets/media/p3.jpg'
import pyramidRooftop from '../assets/media/p4.jpg'
import pyramidCeiling from '../assets/media/pyr3.jpg'
import pyramidInteriorOne from '../assets/media/pyr4.jpg'
import pyramidInteriorTwo from '../assets/media/pyr5.jpg'
import exportWorkshop from '../assets/media/pe1.jpg'
import exportLoading from '../assets/media/pe2.jpg'
import exportTruck from '../assets/media/pe3.jpg'
import packagingCraneLoading from '../assets/media/pk1.jpeg'
import packagingCraneTransfer from '../assets/media/pk2.jpeg'
import pyramidWorkshop from '../assets/media/pk3.jpeg'
import louverBuilding from '../assets/media/l1.jpg'
import louverHouse from '../assets/media/l2.jpg'
import louverApartment from '../assets/media/l3.jpg'
import louverManufacture from '../assets/media/lt1.jpg'
import louverInterior from '../assets/media/lt2.jpg'
import domeProduct from '../assets/media/do1.png'
import domeRooftop from '../assets/media/do2.png'
import domeInterior from '../assets/media/do3.JPG'
import domeTerrace from '../assets/media/do4.png'
import domeHallway from '../assets/media/do5.jpeg'
import domeWorkshop from '../assets/media/d4.jpg'
import domeStairwell from '../assets/media/d3.jpeg'
import domeCloseup from '../assets/media/doms.jpeg'
import filterTankOrange from '../assets/media/ta1.jpeg'
import filterTankCream from '../assets/media/ta2.jpeg'
import filterTankValve from '../assets/media/ta3.jpeg'
import filterTankProduct from '../assets/media/filter.webp'
import filterTankRange from '../assets/media/range.webp'
import filterTankWorkshop from '../assets/abb.jpeg'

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
  { src: filterTankOrange, alt: 'Orange FRP sand filter tank', categories: ['Sand filter tanks'] },
  { src: filterTankCream, alt: 'Cream FRP sand filter tank with filtration fittings', categories: ['Sand filter tanks'] },
  { src: filterTankValve, alt: 'FRP sand filter tank with valve assembly', categories: ['Sand filter tanks'] },
  { src: filterTankProduct, alt: 'Blue FRP sand filter tank with pressure gauge and valve', categories: ['Sand filter tanks'] },
  { src: filterTankRange, alt: 'Range of FRP sand filter tanks in multiple sizes', categories: ['Sand filter tanks'] },
  { src: filterTankWorkshop, alt: 'FRP sand filter tank being finished in the workshop', categories: ['Sand filter tanks'] },
  { src: pyramidInstallOne, alt: 'FRP pyramid skylight installation on a rooftop', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidInstallTwo, alt: 'Rooftop installation of a large FRP pyramid skylight', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidInstallThree, alt: 'FRP pyramid skylight being installed by workers', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidRooftop, alt: 'Completed rooftop FRP skylight structure', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidCeiling, alt: 'Interior view of a pyramid-shaped skylight', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidInteriorOne, alt: 'Room illuminated by a pyramid-shaped skylight', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidInteriorTwo, alt: 'Interior space with an FRP pyramid skylight', categories: ['FRP Skylight Pyramid'] },
  { src: pyramidWorkshop, alt: 'FRP pyramid skylight structure in the workshop', categories: ['FRP Skylight Pyramid'] },
  { src: domeProduct, alt: 'Low-profile circular FRP skylight dome product', categories: ['FRP Skylight Dome'] },
  { src: domeRooftop, alt: 'Circular FRP skylight dome installed on a rooftop', categories: ['FRP Skylight Dome'] },
  { src: domeInterior, alt: 'Circular FRP skylight dome in an interior ceiling', categories: ['FRP Skylight Dome'] },
  { src: domeTerrace, alt: 'Circular FRP skylight dome on a terrace roof', categories: ['FRP Skylight Dome'] },
  { src: domeHallway, alt: 'Circular FRP skylight dome above an interior hallway', categories: ['FRP Skylight Dome'] },
  { src: domeStairwell, alt: 'Circular skylight dome above a stairwell', categories: ['FRP Skylight Dome'] },
  { src: domeWorkshop, alt: 'Circular FRP skylight dome component in the workshop', categories: ['FRP Skylight Dome'] },
  { src: domeCloseup, alt: 'Close view of a circular FRP skylight dome', categories: ['FRP Skylight Dome'] },
  { src: louverBuilding, alt: 'Modern building with horizontal FRP louvers', categories: ['FRP Louvers'] },
  { src: louverHouse, alt: 'House exterior with vertical FRP louvers', categories: ['FRP Louvers'] },
  { src: louverApartment, alt: 'Apartment facade with FRP louvers', categories: ['FRP Louvers'] },
  { src: louverManufacture, alt: 'FRP louvers being manufactured', categories: ['FRP Louvers'] },
  { src: louverInterior, alt: 'Interior space with installed FRP louvers', categories: ['FRP Louvers'] },
  { src: exportWorkshop, alt: 'FRP tanks prepared for shipment', categories: ['Packaging & Exports'] },
  { src: exportLoading, alt: 'FRP tanks being loaded for delivery', categories: ['Packaging & Exports'] },
  { src: exportTruck, alt: 'FRP tanks secured on a delivery truck', categories: ['Packaging & Exports'] },
  { src: packagingCraneLoading, alt: 'FRP structure loaded onto a truck for shipment', categories: ['Packaging & Exports'] },
  { src: packagingCraneTransfer, alt: 'FRP structure lifted by crane for transport', categories: ['Packaging & Exports'] },
  ...customizedManufactureImages,
]

export default function Media() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const closeButtonRef = useRef(null)
  const lastTriggerRef = useRef(null)
  const lightboxOpen = lightboxIndex !== null
  const categoryItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.categories.includes(activeCategory))
  const visibleItems = categoryItems.filter((item, index, items) => (
    items.findIndex((candidate) => candidate.src === item.src) === index
  ))
  const useMarquee = visibleItems.length >= 10
  const marqueeRows = [
    visibleItems.filter((_, index) => index % 2 === 0),
    visibleItems.filter((_, index) => index % 2 === 1),
  ].map((rowItems) => {
    const repeatCount = useMarquee
      ? Math.max(1, Math.ceil(1300 / (Math.max(1, rowItems.length) * 190)))
      : 1
    return {
      items: rowItems,
      loopItems: Array.from({ length: repeatCount }, () => rowItems).flat(),
    }
  })

  useEffect(() => {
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
              {marqueeRows.map(({ items, loopItems }, rowIndex) => items.length > 0 && (
                <div
                  className={`media-gallery-row${rowIndex === 1 ? ' media-gallery-row--reverse' : ''}${useMarquee ? '' : ' media-gallery-row--static'}`}
                  key={rowIndex}
                  role="group"
                  aria-label={`Gallery row ${rowIndex + 1}`}
                >
                  <div className="media-gallery-track">
                    {(useMarquee ? [false, true] : [false]).map((isClone) => (
                      <ul
                        className="media-gallery-group"
                        key={String(isClone)}
                        aria-label={isClone ? undefined : `${activeCategory} gallery images`}
                        aria-hidden={isClone || undefined}
                      >
                        {loopItems.map(({ src, alt }, loopIndex) => {
                          const itemIndex = visibleItems.findIndex((item) => item.src === src)
                          const isRepeatedItem = loopIndex >= items.length
                          return (
                            <li
                              className={`media-gallery-card${isRepeatedItem ? ' media-gallery-card--repeat' : ''}`}
                              key={`${src}-${isClone ? 'clone' : 'original'}-${loopIndex}`}
                              aria-hidden={isRepeatedItem || isClone || undefined}
                            >
                              <button
                                className="media-gallery-image-button"
                                type="button"
                                tabIndex={isClone || isRepeatedItem ? -1 : undefined}
                                aria-label={`Open image ${itemIndex + 1}: ${alt}`}
                                onClick={(event) => {
                                  lastTriggerRef.current = event.currentTarget
                                  setLightboxIndex(itemIndex)
                                }}
                              >
                                <img src={src} alt={isClone || isRepeatedItem ? '' : alt} loading="lazy" />
                                <span className="media-gallery-zoom" aria-hidden="true">
                                  <svg viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 4.12 11.53L20 20.9M15 10.5h-9m4.5-4.5v9" /></svg>
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    ))}
                  </div>
                </div>
              ))}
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
