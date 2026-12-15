import filter from '../assets/filter.webp'
import cutaway from '../assets/cutaway.webp'
import range from '../assets/range.webp'
import domeDetail from '../assets/d1.png'
import dome from '../assets/d2.png'
import pyramid from '../assets/pyramid.jpeg'

export const PRODUCT_PAGE_DETAILS = {
  'frp-sand-filter-tanks': {
    eyebrow: 'SWIMMING POOL FILTRATION',
    title: 'Hand-Laminated FRP Sand Filter Tanks',
    lead: 'Engineered for durability, corrosion resistance and reliable swimming pool filtration.',
    quoteLabel: 'REQUEST A QUOTE',
    catalogLabel: 'REQUEST CATALOG',
    image: filter,
    imageAlt: 'Blue hand-laminated FRP swimming pool sand filter tank',
    overviewImages: [
      { src: filter, alt: 'Blue hand-laminated FRP swimming pool sand filter tank' },
      { src: cutaway, alt: 'Cutaway diagram showing the sand filtration process inside an FRP tank' },
      { src: range, alt: 'Range of FRP sand filter tanks in different sizes' },
    ],
    overviewHeading: 'Product Overview',
    overview: [
      'Designed for efficient water filtration and reliable performance in residential and commercial swimming pools.',
      'Manufactured using hand-laminated fibreglass, our FRP sand filter tanks are designed to withstand internal water pressure, pool chemicals and mechanical loads. The filtration system removes dirt and suspended particles through a sand bed, returning filtered water to the pool circulation system.',
      'Equipped with a pressure gauge, multiport valve and accessible top cover, the filters support convenient operation and maintenance. Selected models feature an additional side access opening for easier filter media handling.',
      'Available in seven models, with a maximum operating pressure of 2.5 bar, our fibreglass sand filters accommodate different swimming pool filtration requirements.',
    ],
    featuresHeading: 'Key product features',
    features: [
      { title: 'Hand-Laminated FRP', text: 'Reinforced vessel construction', icon: 'stack' },
      { title: '2.5 Bar', text: 'Maximum operating pressure', icon: 'gauge' },
      { title: 'Corrosion Resistant', text: 'Suitable for pool environments', icon: 'shield' },
      { title: 'Easy Maintenance', text: 'Accessible filter components', icon: 'settings' },
      { title: 'Efficient Filtration', text: 'Consistent water clarity', icon: 'drops' },
      { title: '7 Available Models', text: 'Different filtration requirements', icon: 'cube' },
    ],
    rangeRows: [
      { code: '950FH', description: 'Ø 950 mm – High Model with Side Manhole', height: '116' },
      { code: '950F', description: 'Ø 950 mm – Standard Model', height: '101' },
      { code: '800FH', description: 'Ø 800 mm – High Model with Side Manhole', height: '110' },
      { code: '800F', description: 'Ø 800 mm – Standard Model', height: '90' },
      { code: '650FH', description: 'Ø 650 mm – High Model with Side Manhole', height: '110' },
      { code: '650F', description: 'Ø 650 mm – Standard Model', height: '75' },
      { code: '500F', description: 'Ø 500 mm – Standard Model', height: '60' },
    ],
    catalogRequest: true,
  },
  'frp-skylight-dome': {
    eyebrow: 'ARCHITECTURAL FRP SOLUTIONS',
    title: 'FRP Skylight Domes',
    lead: 'Designed to bring natural daylight into residential, commercial and architectural spaces.',
    quoteLabel: 'Request a quote',
    image: dome,
    imageAlt: 'Architectural interior with an FRP skylight dome',
    overviewImages: [
      { src: dome, alt: 'FRP skylight dome illuminating an interior' },
      { src: domeDetail, alt: 'Architectural cutaway showing a skylight dome above a staircase' },
    ],
    overviewEyebrow: 'PRODUCT DESCRIPTION',
    overviewHeading: 'How Can You Bring More Natural Light into Indoor Spaces?',
    overview: [
      'Spaces with limited windows or natural light often rely heavily on artificial lighting. FRP skylight domes offer a practical solution by allowing natural daylight to enter directly through the roof, creating brighter and more inviting interiors.',
      'Our translucent fibreglass skylight domes combine natural light transmission, weather resistance and lightweight construction without compromising architectural aesthetics.',
      'Ideal for staircases, courtyards, open-to-sky (OTS) areas and commercial buildings, these skylights can help reduce daytime dependence on artificial lighting and enhance indoor comfort. Available in customised dimensions to suit different architectural requirements.',
    ],
    featuresHeading: 'Key Product features',
    features: [
      { title: 'Natural Daylighting', icon: 'sun' },
      { title: 'Weather Resistance', icon: 'shield' },
      { title: 'Lightweight Construction', icon: 'feather' },
      { title: 'Corrosion Resistance', icon: 'shield' },
      { title: 'Customised Dimensions', icon: 'ruler' },
      { title: 'Architectural Integration', icon: 'building' },
    ],
    applications: ['Staircases', 'Courtyards & OTS', 'Commercial Spaces'],
    specificationsHeading: 'Product Specifications',
    specifications: [
      { parameter: 'Product', details: 'FRP Skylight Dome' },
      { parameter: 'Material', details: 'Fibreglass Reinforced Plastic' },
      { parameter: 'Shape', details: 'Circular' },
      { parameter: 'Profile', details: 'Low-profile Dome' },
      { parameter: 'Finish', details: 'Translucent' },
      { parameter: 'Diameter', details: 'Available sizes' },
      { parameter: 'Customisation', details: 'Based on project requirements' },
      { parameter: 'Application', details: 'Residential & Commercial' },
      { parameter: 'Country of Origin', details: 'India' },
    ],
    bottomContact: true,
  },
  'frp-skylight-pyramid': {
    eyebrow: 'ARCHITECTURAL DAYLIGHTING SOLUTIONS',
    title: 'FRP Skylight Pyramids',
    lead: 'Designed to transform roof openings into natural daylight sources for modern architectural spaces.',
    quoteLabel: 'Request a quote',
    image: pyramid,
    imageAlt: 'FRP skylight pyramid bringing daylight through a roof opening',
  },
}
