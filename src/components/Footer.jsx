import { Link } from 'react-router-dom'
import { PRODUCTS, CONTACT } from '../data/site.js'
import logo from '../assets/technofibers-mark.png'

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <h4>All Products</h4>
          <ul>
            {PRODUCTS.map((p) => (<li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link></li>))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/media">Media</Link></li>
            <li><Link to="/downloads">Downloads</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
            <li><Link to="/enquiry">Enquiry</Link></li>
          </ul>
        </div>
        <div>
          <h4>Global Region</h4>
          <ul>
            <li><Link to="/international/italy">Italy</Link></li>
            <li><Link to="/international">All regions</Link></li>
          </ul>
        </div>
        <div className="ftr-brand">
          <div className="brand light"><img src={logo} alt="" width="34" height="42" /><span className="brand-word">technofibers</span></div>
          <p>Hand-laminated FRP products since {CONTACT.since}.</p>
          <p><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
        </div>
      </div>
      <div className="wrap ftr-bar">
        <span>© {new Date().getFullYear()} Technofibers. All rights reserved.</span>
        <span>{CONTACT.web}</span>
      </div>
    </footer>
  )
}
