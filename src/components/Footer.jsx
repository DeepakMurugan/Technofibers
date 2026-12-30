import { Link } from 'react-router-dom'
import { NAV_PRODUCTS, CONTACT } from '../data/site.js'
import logo from '../assets/technofibers-mark.png'

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div className="ftr-brand">
          <Link to="/" className="brand light" aria-label="Technofibers home">
            <img src={logo} alt="" width="34" height="42" />
            <span className="brand-word">technofibers</span>
          </Link>
          <p>FRP manufacturer and exporter based in Auroville, India, delivering customised fibreglass solutions worldwide.</p>
          <div className="ftr-contact">
            <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
        </div>
        <div>
          <h4>All Products</h4>
          <ul>
            {NAV_PRODUCTS.map((p) => (<li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link></li>))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/media">Media</Link></li>
            {/* <li><Link to="/blog">Blog</Link></li> */}
            <li><Link to="/contact">Contact us</Link></li>
            <li><Link to="/enquiry">Enquiry</Link></li>
          </ul>
        </div>
        <div>
          <h4>Global Region</h4>
          <ul>
            <li><Link to="/international/italy">Italy</Link></li>
            {/* <li><Link to="/international">All regions</Link></li> */}
          </ul>
        </div>
      </div>
      <div className="wrap ftr-bar">
        <span>© {new Date().getFullYear()} Technofibers. All rights reserved.</span>
        <div className="ftr-bar-meta">
          {/* <span>{CONTACT.web}</span> */}
          <span className="ftr-credit">
            Designed and Developed by{' '}
            <a
              href="https://dtechgrow.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit DTECH GROW"
            >
              DTECH GROW
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
