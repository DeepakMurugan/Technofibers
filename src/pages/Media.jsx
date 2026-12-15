import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import filterTank from '../assets/filter.webp'
import filterRange from '../assets/range.webp'
import filterHero from '../assets/tankhero.jpeg'
import filterGroup from '../assets/herotank.png'
import filterOrange from '../assets/ta1.jpeg'
import filterSide from '../assets/ta2.jpeg'
import filterFront from '../assets/ta3.jpeg'
import pyramid from '../assets/d1.png'
import dome from '../assets/d2.png'
import manufacturing from '../assets/ab.jpeg'

const CATEGORIES = [
  'All',
  'Sand filter tanks',
  'FRP Skylight Pyramid',
  'FRP Dome',
  'FRP Louvers',
  'Customized Manufacture',
  'Packaging & Exports',
]

const GALLERY_ITEMS = [
  { src: filterHero, alt: 'FRP sand filter tank with pressure gauge and side-mounted valve', category: 'Sand filter tanks' },
  { src: filterGroup, alt: 'FRP sand filter tanks in multiple sizes', category: 'Sand filter tanks' },
  { src: filterOrange, alt: 'Orange FRP sand filter tank with side access opening', category: 'Sand filter tanks' },
  { src: filterSide, alt: 'Side view of a light-colored FRP sand filter tank', category: 'Sand filter tanks' },
  { src: filterFront, alt: 'Front view of a light-colored FRP sand filter tank', category: 'Sand filter tanks' },
  { src: filterTank, alt: 'Blue FRP sand filter tank', category: 'Sand filter tanks' },
  { src: filterRange, alt: 'Range of FRP sand filter tanks', category: 'Sand filter tanks' },
  { src: pyramid, alt: 'Architectural cutaway showing a skylight above an interior', category: 'FRP Skylight Pyramid' },
  { src: dome, alt: 'Architectural interior with an FRP skylight dome', category: 'FRP Dome' },
  { src: manufacturing, alt: 'FRP product manufacturing in the workshop', category: 'Customized Manufacture' },
]

export default function Media() {
  const [activeCategory, setActiveCategory] = useState('All')
  const visibleItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory)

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
            <div className="media-gallery-grid">
              {visibleItems.map((item) => (
                <figure className="media-gallery-card card" key={`${item.category}-${item.src}`}>
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <figcaption>{item.category}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="media-gallery-empty" role="status">
              Images for {activeCategory} will be added to the gallery soon.
            </p>
          )}
        </div>
      </section>
    </>
  )
}
