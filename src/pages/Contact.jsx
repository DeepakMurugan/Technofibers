import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { PhoneBig, MailIcon, GlobeIcon, Arrow } from '../components/Icons.jsx'
import { CONTACT, PRODUCTS } from '../data/site.js'

export default function Contact() {
  const { pathname } = useLocation()
  const isEnquiry = pathname === '/enquiry'
  const [f, setF] = useState({ name: '', phone: '', email: '', product: '', message: '' })
  const [sent, setSent] = useState(false)
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // No backend yet: opens the visitor's mail app with the details filled in.
  // Swap this for a POST to your API / form service when ready.
  const submit = (e) => {
    e.preventDefault()
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nProduct: ${f.product}\n\n${f.message}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Website enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <PageHero
        crumb={isEnquiry ? 'Enquiry' : 'Contact us'}
        eyebrow={isEnquiry ? 'Product Enquiry' : 'Reach us'}
        title={isEnquiry ? 'Business Enquiry' : 'Contact us'}
        text={isEnquiry ? 'Tell us about your product or project, and our team will get back to you.' : 'Questions about a product, a model or a repair job? Call, email or send us a message.'}
      />

      <section className="sec">
        <div className="wrap contact">
          <div className="contact-cards">
            <Reveal as="a" className="card ccard" href={`tel:${CONTACT.tel}`}>
              <span className="ci"><PhoneBig /></span>
              <span><small>Phone</small><strong>{CONTACT.phone}</strong></span>
            </Reveal>
            <Reveal as="a" className="card ccard" href={`mailto:${CONTACT.email}`} delay={90}>
              <span className="ci"><MailIcon /></span>
              <span><small>Email</small><strong>{CONTACT.email}</strong></span>
            </Reveal>
            <Reveal as="a" className="card ccard" href={`https://${CONTACT.web}`} target="_blank" rel="noreferrer" delay={180}>
              <span className="ci"><GlobeIcon /></span>
              <span><small>Website</small><strong>{CONTACT.web}</strong></span>
            </Reveal>
          </div>

          <Reveal className="card form-card" delay={100}>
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
                <label className="full">Message<textarea rows="5" required value={f.message} onChange={on('message')} /></label>
              </div>
              <button className="btn btn-primary btn-lg" type="submit">Send message <Arrow /></button>
              {sent && <p className="ok" role="status">Your email app should open with the message ready to send.</p>}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
