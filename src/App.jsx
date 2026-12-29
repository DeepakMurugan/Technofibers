import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Media from './pages/Media.jsx'
import ComingSoon from './pages/ComingSoon.jsx'

const PAGE_METADATA = {
  '/': {
    title: 'FRP Manufacturer & Exporter in India | TechnoFibers',
    description: 'TechnoFibers is a leading FRP manufacturer and exporter of hand-laminated swimming pool sand filter tanks, skylights and customised FRP products.',
    canonical: 'https://technofibers.in/',
  },
  '/about': {
    title: 'About TechnoFibers | FRP Manufacturing Company in India',
    description: 'Discover TechnoFibers, an Auroville-based FRP manufacturing company with 25+ years of expertise in hand-laminated fibreglass products and exports.',
    canonical: 'https://technofibers.in/about',
  },
  '/products/frp-sand-filter-tanks': {
    title: 'FRP Sand Filter Tank Manufacturer | Swimming Pool',
    description: 'Explore hand-laminated FRP sand filter tanks for residential and commercial swimming pools. Available in seven models for reliable pool filtration.',
    canonical: 'https://technofibers.in/products/frp-sand-filter-tanks',
  },
  '/products/frp-skylight-pyramid': {
    title: 'FRP Skylight Pyramid Manufacturer | OTS Products',
    description: 'Explore single-piece FRP pyramid skylights for atriums, roof openings and courtyards. Customised dimensions for modern architectural requirements.',
    canonical: 'https://technofibers.in/products/frp-skylight-pyramid',
  },
  '/products/frp-skylight-dome': {
    title: 'FRP Skylight Dome Manufacturer | Staircases Products',
    description: 'Customised FRP skylight domes for natural daylighting in staircases, courtyards and commercial spaces. Lightweight, durable and translucent.',
    canonical: 'https://technofibers.in/products/frp-skylight-dome',
  },
  '/products/frp-louvers': {
    title: 'FRP Louvers Manufacturer in India | TechnoFibers',
    description: 'Horizontal and vertical FRP louvers for windows and architectural façades, designed for ventilation, sunlight control and privacy.',
    canonical: 'https://technofibers.in/products/frp-louvers',
  },
  '/media': {
    title: 'FRP Product & Project Gallery | TechnoFibers',
    description: 'Explore our FRP product gallery featuring swimming pool filter tanks, skylight domes, pyramids, louvers and customised architectural projects.',
    canonical: 'https://technofibers.in/media',
  },
  '/contact': {
    title: 'Contact TechnoFibers | FRP Manufacturer in India',
    description: "Find TechnoFibers' manufacturing location, address, phone number and email in India. Connect with our FRP manufacturing team.",
    canonical: 'https://technofibers.in/contact',
  },
  '/enquiry': {
    title: 'FRP Product & Manufacturing Enquiries | TechnoFibers',
    description: 'Submit your enquiry for FRP sand filter tanks, skylights, louvers and customised fibreglass products. Request quotations or discuss your requirements.',
    canonical: 'https://technofibers.in/enquiry',
  },
  '/request-a-quote': {
    title: 'FRP Product & Manufacturing Enquiries | TechnoFibers',
    description: 'Submit your enquiry for FRP sand filter tanks, skylights, louvers and customised fibreglass products. Request quotations or discuss your requirements.',
    canonical: 'https://technofibers.in/enquiry',
  },
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) return el.scrollIntoView({ behavior: 'smooth' })
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  const metadata = PAGE_METADATA[pathname]

  useEffect(() => {
    if (!metadata) return

    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', metadata.canonical)
  }, [metadata])

  return (
    <>
      <ScrollToTop />
      <Header />
      <main className={pathname.startsWith('/products/') ? 'product-page' : ''}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/enquiry" element={<Contact />} />
          <Route path="/request-a-quote" element={<Contact />} />
          <Route path="/media" element={<Media />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          {/* Pages not designed yet: products, downloads, blog, etc. */}
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
