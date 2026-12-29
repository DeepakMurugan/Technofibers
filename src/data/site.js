import louverImage from '../assets/lo.png'

export const CONTACT = {
  phone: '+91 94433 97400',
  tel: '+919443397400',
  email: 'techfiberanbu@gmail.com',
  web: 'technofibers.in',
  since: 2000,
  address: '102, Divan Kandappa Nagar, North Periya Mudhaliarchavady, Kottakuppam, Tamil Nadu 605104, India',
}

export const PRODUCTS = [
  { slug: 'frp-sand-filter-tanks', name: 'FRP Sand Filter Tanks', short: 'Hand-laminated sand filters, F-500 to FH-950.', icon: 'tank' },
  { slug: 'frp-skylight-dome', name: 'FRP Skylight Dome', short: 'Daylight through a strong, weather-resistant dome.', icon: 'dome' },
  { slug: 'frp-skylight-pyramid', name: 'FRP Pyramid', short: 'Pyramid that bring light into your space.', icon: 'pyramid' },
  
  { slug: 'frp-louvers', name: 'FRP Louvers', short: 'Corrosion-resistant louvers for airflow and shade.', icon: 'louver', image: louverImage },
    { slug: 'frp-customized-manufacturer', name: 'FRP Customized Manufacturer', short: 'Custom FRP solutions for your project.', icon: 'louver' },

  { slug: 'frp-repair-renovation-work', name: 'FRP Repair & Renovation Work', short: 'Repair and renovation of existing FRP structures.', icon: 'repair' },
]

export const NAV_PRODUCTS = PRODUCTS.filter((product) => product.slug !== 'frp-repair-renovation-work')

const productMenuItems = NAV_PRODUCTS.map((product) => ({
  label: product.name,
  to: `/products/${product.slug}`,
}))
const pyramidMenuIndex = productMenuItems.findIndex((item) => item.to === '/products/frp-skylight-pyramid')
const [pyramidMenuItem] = productMenuItems.splice(pyramidMenuIndex, 1)
productMenuItems.splice(1, 0, { ...pyramidMenuItem, label: 'FRP Skylight Pyramid' })

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About us', to: '/about' },
  { label: 'Products', children: productMenuItems },
  { label: 'Media', to: '/media' },
  { label: 'International', children: [{ label: 'Italy', to: '/international/italy' }] },
  // { label: 'Downloads', to: '/downloads' },
  // { label: 'Blog', to: '/blog' },
  { label: 'Reach us', children: [{ label: 'Contact us', to: '/contact' }, { label: 'Enquiry', to: '/enquiry' }] },
]

export const MODELS = ['F-500', 'F-650', 'F-800', 'F-950', 'FH-650', 'FH-800', 'FH-950']
