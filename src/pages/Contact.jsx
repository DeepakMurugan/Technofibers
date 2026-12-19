import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import LocationSection from '../components/LocationSection.jsx'
import { PhoneBig, MailIcon, GlobeIcon, Arrow } from '../components/Icons.jsx'
import { CONTACT, PRODUCTS } from '../data/site.js'
import contactImage from '../assets/conus.png'

function EnquiryForm() {
  const [f, setF] = useState({ name: '', phone: '', email: '', product: '', message: '' })
  const [sent, setSent] = useState(false)
  const on = (k) => (e) => setF((current) => ({ ...current, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nProduct: ${f.product}\n\n${f.message}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Website enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <Reveal className="card form-card enquiry-form-card">
      <h2>Send us a message</h2>
      <form onSubmit={submit}>
        <div className="fgrid">
          <label>Full name<input required value={f.name} onChange={on('name')} autoComplete="name" /></label>
          <label>Phone<input type="tel" required value={f.phone} onChange={on('phone')} autoComplete="tel" /></label>
          <label>Email<input type="email" required value={f.email} onChange={on('email')} autoComplete="email" /></label>
          <label>Product
            <select value={f.product} onChange={on('product')}>
              <option value="">Select a product</option>
              {PRODUCTS.map((p) => (<option key={p.slug}>{p.name}</option>))}
            </select>
          </label>
          <label className="full">Message<textarea rows="4" required value={f.message} onChange={on('message')} /></label>
        </div>
        <button className="btn btn-primary btn-lg" type="submit">Send message <Arrow /></button>
        {sent && <p className="ok" role="status">Your email app should open with the message ready to send.</p>}
      </form>
    </Reveal>
  )
}

export default function Contact() {
  const { pathname } = useLocation()
  const isEnquiry = pathname === '/enquiry'
  const isQuoteRequest = pathname === '/request-a-quote'
  const hasQuoteForm = isEnquiry || isQuoteRequest

  return (
    <>
      <PageHero
        crumb={isEnquiry ? 'Enquiry' : isQuoteRequest ? 'Request A Quote' : 'Contact us'}
        eyebrow={hasQuoteForm ? 'Product Enquiry' : 'Reach us'}
        title={isEnquiry ? 'Business Enquiry' : isQuoteRequest ? 'Request a Quote' : 'Contact us'}
        text={hasQuoteForm ? 'Tell us about your product or project, and our team will get back to you.' : 'Questions about a product, a model or a repair job? Call, email or send us a message.'}
        rightContent={hasQuoteForm ? <EnquiryForm /> : <div className="contact-hero-media"><img src={contactImage} alt="Technofibers FRP products ready for delivery" /></div>}
        className="phero-contact"
      />

      {!hasQuoteForm && (
        <section className="sec contact-details-section">
          <div className="wrap contact contact-info-only">
            <div className="contact-cards">
              <Reveal as="a" className="card ccard" href={`tel:${CONTACT.tel}`}>
                <span className="ci"><PhoneBig /></span>
                <span><small>Phone</small><strong>{CONTACT.phone}</strong></span>
              </Reveal>
              <Reveal as="a" className="card ccard" href={`mailto:${CONTACT.email}`} delay={90}>
                <span className="ci"><MailIcon /></span>
                <span><small>Email</small><strong>{CONTACT.email}</strong></span>
              </Reveal>
              {/* <Reveal as="a" className="card ccard" href={`https://${CONTACT.web}`} target="_blank" rel="noreferrer" delay={180}>
                <span className="ci"><GlobeIcon /></span>
                <span><small>Website</small><strong>{CONTACT.web}</strong></span>
              </Reveal> */}
            </div>
          </div>
        </section>
      )}
      {!hasQuoteForm && <LocationSection />}
    </>
  )
}
