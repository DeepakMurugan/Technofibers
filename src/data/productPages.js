import filter from '../assets/filter.webp'
import tankhero from '../assets/herotank.png'

import domeDetail from '../assets/d1.png'
import dome from '../assets/d2.png'
import domeProduct from '../assets/do1.png'
import domeInstallation from '../assets/do2.png'
import dome3 from '../assets/do3.JPG'
import dome4 from '../assets/do4.png'
import dome5 from '../assets/doms.jpeg'
import dome6 from '../assets/py1.jpeg'

import louverApplication from '../assets/lo.png'
import lo1 from '../assets/lt1.jpg'
import lo2 from '../assets/lt2.jpg'
import lo3 from '../assets/lt3.jpg'
import lo4 from '../assets/lt4.png'
import lo5 from '../assets/lt5.png'



import pyramid from '../assets/pyramid.jpeg'
import py1 from '../assets/pyr1.png'
import py2 from '../assets/pyr2.jpg'
import py3 from '../assets/pyr3.jpg'
import py4 from '../assets/pyr4.jpg'
import py5 from '../assets/pyr5.jpg'
import py6 from '../assets/pyr6.png'
import ta1 from '../assets/ta1.jpeg'
import ta2 from '../assets/ta2.jpeg'
import ta3 from '../assets/ta3.jpeg'
import customManufacturingHero from '../assets/golds.png'
import customManufacturingPrototype from '../assets/media/cu (7).jpg'
import customManufacturingArchitecture from '../assets/media/cu (5).jpg'
import customManufacturingFacade from '../assets/media/cu (20).jpg'




export const PRODUCT_PAGE_DETAILS = {
  'frp-sand-filter-tanks': {
    eyebrow: 'SWIMMING POOL FILTRATION',
    title: 'Hand-Laminated FRP Sand Filter Tanks',
    lead: 'Engineered for durability, corrosion resistance and reliable swimming pool filtration.',
    quoteLabel: 'REQUEST A QUOTE',
    ctaTo: '/enquiry',
    catalogLabel: 'REQUEST CATALOG',
    heroImageLayout: 'wide',
    image: tankhero,
    imageAlt: 'Blue hand-laminated FRP swimming pool sand filter tank',
    overviewImages: [
      { src: ta1, alt: 'Blue hand-laminated FRP swimming pool sand filter tank' },
      { src: ta2, alt: 'Cutaway diagram showing the sand filtration process inside an FRP tank' },
      { src: ta3, alt: 'Range of FRP sand filter tanks in different sizes' },
      { src: filter, alt: 'Range of FRP sand filter tanks in different sizes' },

    
    
    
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
      { code: '950FH', description: 'Ø 950 mm – High Model with Side Manhole', height: '116', heightMm: '1160' },
      { code: '950F', description: 'Ø 950 mm – Standard Model', height: '101', heightMm: '1010' },
      { code: '800FH', description: 'Ø 800 mm – High Model with Side Manhole', height: '110', heightMm: '1100' },
      { code: '800F', description: 'Ø 800 mm – Standard Model', height: '90', heightMm: '900' },
      { code: '650FH', description: 'Ø 650 mm – High Model with Side Manhole', height: '110', heightMm: '1100' },
      { code: '650F', description: 'Ø 650 mm – Standard Model', height: '75', heightMm: '750' },
      { code: '500F', description: 'Ø 500 mm – Standard Model', height: '60', heightMm: '600' },
    ],
    catalogRequest: true,
  },
  'frp-skylight-dome': {
    eyebrow: 'ARCHITECTURAL FRP SOLUTIONS',
    title: 'FRP Skylight Dome',
    lead: 'Designed to bring natural daylight into residential, commercial and architectural spaces.',
    quoteLabel: 'Request a quote',
    image: dome,
    imageAlt: 'Architectural interior with an FRP skylight dome',
    overviewImages: [
      { src: domeProduct, alt: 'Translucent FRP skylight dome product' },
      { src: domeInstallation, alt: 'FRP skylight dome installed on a rooftop' },
      { src: dome5, alt: 'FRP skylight dome installed on a rooftop' },
    ],
    overviewEyebrow: 'PRODUCT DESCRIPTION',
    overviewHeading: 'How Can You Bring More Natural Light into Indoor Spaces?',
    overview: [
      'Spaces with limited windows or natural light often rely heavily on artificial lighting. FRP skylight domes offer a practical solution by allowing natural daylight to enter directly through the roof, creating brighter and more inviting interiors.',
      'Our translucent fibreglass skylight domes combine natural light transmission, weather resistance and lightweight construction without compromising architectural aesthetics.',
      'Ideal for staircases, courtyards, open-to-sky (OTS) areas and commercial buildings, these skylights can help reduce daytime dependence on artificial lighting and enhance indoor comfort. Available in customised dimensions to suit different architectural requirements.',
    ],
    featuresHeading: 'Key Product Features',
    features: [
      { title: 'Natural Daylighting', icon: 'sun' },
      { title: 'Weather Resistance', icon: 'shield' },
      { title: 'Lightweight Construction', icon: 'feather' },
      { title: 'Corrosion Resistance', icon: 'shield' },
      { title: 'Customised Dimensions', icon: 'ruler' },
      { title: 'Architectural Integration', icon: 'building' },
    ],
    applications: [
      { title: 'Staircases', src: dome5, alt: 'FRP skylight dome illuminating a staircase' },
      { title: 'Courtyards & OTS', src: dome3, alt: 'FRP skylight dome installed on a rooftop' },
      { title: 'Commercial Spaces', src: dome4, alt: 'Natural light entering through an FRP skylight dome' },
    ],
    specificationsHeading: 'FRP Skylight Dome Product Specifications',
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
  },
  'frp-louvers': {
    eyebrow: 'ARCHITECTURAL FRP SOLUTIONS',
    title: 'FRP Louvers',
    lead: 'Designed for natural ventilation, sunlight control and modern architectural applications.',
    quoteLabel: 'Make an Enquiry',
    ctaTo: '/enquiry',
    image: louverApplication,
    imageAlt: 'Architectural cutaway showing FRP louvers on a building',
    overviewImages: [
      { src: lo1, alt: 'Architectural cutaway showing FRP louvers on a building' },
      { src: lo2, alt: 'Translucent FRP skylight dome product' },
      { src: lo3, alt: 'FRP skylight dome installed on a rooftop' },
    ],
    overviewEyebrow: 'PRODUCT DESCRIPTION',
    overviewHeading: 'How Can Louvers Improve Ventilation and Privacy?',
    overview: [
      'Modern buildings require a balance between natural ventilation, daylight, privacy and indoor comfort. FRP louvers offer a practical architectural solution for managing airflow and direct sunlight.',
      'Manufactured using fibreglass reinforced plastic, our louvers combine lightweight construction, corrosion resistance and durability for interior and exterior applications.',
      'Available in horizontal and vertical configurations, FRP louvers complement residential and commercial building designs. Their design helps regulate natural light, improve air circulation and maintain privacy, depending on the louver position and installation.',
    ],
    featuresHeading: 'Key Product Features',
    features: [
      { title: 'Natural Ventilation', text: 'Improved airflow', icon: 'wind' },
      { title: 'Sunlight Control', text: 'Managed daylight exposure', icon: 'sun' },
      { title: 'Enhanced Privacy', text: 'Controlled visibility', icon: 'eye-off' },
      { title: 'Corrosion Resistance', text: 'Suitable for exterior use', icon: 'shield' },
      { title: 'Lightweight Construction', text: 'FRP structure', icon: 'feather' },
      { title: 'Architectural Integration', text: 'Modern façade designs', icon: 'building' },
    ],
    applications: [
      { title: 'Residential Buildings', src: lo3, alt: 'Architectural cutaway showing louvers on a residential building' },
      { title: 'Commercial Buildings', src: lo4, alt: 'Translucent FRP skylight dome product' },
      { title: 'Window & Architectural Façades', src: lo5, alt: 'FRP skylight dome installed on a rooftop' },
    ],
    specificationsHeading: 'FRP Louvers - Product Specifications',
    specifications: [
      { parameter: 'Product Name', details: 'FRP Louvers' },
      { parameter: 'Material', details: 'Fibreglass Reinforced Plastic (FRP)' },
      { parameter: 'Configuration', details: 'Horizontal / Vertical' },
      { parameter: 'Dimensions', details: 'Based on Project Requirements' },
      { parameter: 'Finish', details: 'Smooth Surface' },
      { parameter: 'Colour', details: 'White' },
      { parameter: 'Function', details: 'Ventilation, Shading & Privacy' },
      { parameter: 'Installation', details: 'Windows & Architectural Façades' },
      { parameter: 'Application', details: 'Interior & Exterior' },
      { parameter: 'Building Type', details: 'Residential & Commercial' },
      { parameter: 'Country of Origin', details: 'India' },
      { parameter: 'Supply', details: 'Domestic & International' },
    ],
  },
  'frp-customized-manufacturer': {
    eyebrow: 'CUSTOM FRP MANUFACTURING',
    title: 'Customised FRP Manufacturing Solutions',
    lead: 'Transforming your designs and requirements into functional, durable fibreglass products.',
    quoteLabel: 'Contact us',
    ctaTo: '/contact',
    image: customManufacturingHero,
    imageAlt: 'Gold-domed architectural building viewed from ground level',
    overviewImages: [
      { src: customManufacturingPrototype, alt: 'Custom FRP product prototype' },
      { src: customManufacturingArchitecture, alt: 'Custom FRP architectural canopy' },
      { src: customManufacturingFacade, alt: 'Custom FRP architectural facade installation' },
    ],
    overviewHeading: 'Looking for Custom-Made Fibreglass Products ?',
    overview: [
      'Every project comes with unique design, dimensional and functional requirements. Standard products may not always provide the right solution.',
      'TechnoFibers specialises in custom FRP manufacturing, developing fibreglass products based on customer specifications, drawings and application requirements.',
      'From architectural elements to industrial components, our manufacturing capabilities accommodate different shapes, sizes and product configurations. We deliver practical, durable FRP solutions tailored to your specific requirements.',
    ],
    showCustomManufactureGallery: true,
  },
  'frp-skylight-pyramid': {
    eyebrow: 'ARCHITECTURAL DAYLIGHTING SOLUTIONS',
    title: 'FRP Skylight Pyramids',
    lead: 'Designed to transform roof openings into natural daylight sources for modern architectural spaces.',
    quoteLabel: 'Make an Enquiry',
    ctaTo: '/enquiry',
    image: domeDetail,
    imageAlt: 'Architectural cutaway with a skylight installed in a roof opening',
    overviewImages: [
      { src: pyramid, alt: 'Pyramid skylight bringing daylight into a home' },
      { src: py1, alt: 'FRP skylight installed above a staircase' },
      { src: py2, alt: 'Translucent skylight viewed from below' },
      { src: py3, alt: 'FRP skylight installed on a rooftop' },
     { src: py4, alt: 'FRP skylight installed above a staircase' },
      { src: py5, alt: 'Translucent skylight viewed from below' },
      { src: py6, alt: 'FRP skylight installed on a rooftop' },
   
   
   
   
    ],
    overviewEyebrow: 'PRODUCT DESCRIPTION',
    overviewHeading: 'How Can Skylights Improve Natural Lighting?',
    overview: [
      'FRP skylight pyramids provide an effective roofing solution for spaces with limited natural light. Their translucent, single-piece fibreglass design allows daylight to enter while protecting roof openings from external weather conditions.',
      'Ideal for courtyards, atriums, staircases and open-to-sky (OTS) areas, our pyramid skylights create brighter interiors and help reduce dependence on artificial lighting during the day.',
    ],
    featuresHeading: 'Key Product Features',
    features: [
      { title: 'Natural Light Distribution', icon: 'sun' },
      { title: 'Single-Piece Construction', icon: 'stack' },
      { title: 'Weather Resistance', icon: 'shield' },
      { title: 'Lightweight Structure', icon: 'feather' },
      { title: 'Customised Dimensions', icon: 'ruler' },
      { title: 'Architectural Flexibility', icon: 'building' },
    ],
    applications: [
      { title: 'Residential Courtyards', src: py3, alt: 'Architectural cutaway showing a pyramid skylight above a home' },
      { title: 'Commercial Spaces', src: py5, alt: 'FRP skylight installed above a staircase' },
      { title: 'Atriums & OTS', src: py4, alt: 'FRP skylight installed on a rooftop' },
    ],
    specificationsHeading: 'FRP Skylight Pyramid - Product Specifications',
    specifications: [
      { parameter: 'Product', details: 'FRP Skylight Pyramid' },
      { parameter: 'Material', details: 'Fibreglass Reinforced Plastic (FRP)' },
      { parameter: 'Shape', details: 'Square / Rectangular' },
      { parameter: 'Profile', details: 'Low-Profile Pyramid' },
      { parameter: 'Construction', details: 'Single-Piece Structure' },
      { parameter: 'Finish', details: 'Translucent' },
      { parameter: 'Light Transmission', details: 'Natural Daylight' },
      { parameter: 'Dimensions', details: 'Customisable' },
      { parameter: 'Colour', details: 'Available Options' },
      { parameter: 'Installation', details: 'Rooftop Mounted' },
      { parameter: 'Country of Origin', details: 'India' },
    ],
  },
}
