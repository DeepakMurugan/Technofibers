import { CONTACT } from '../data/site.js'

export default function LocationSection() {
  const map = (
    <div className="location-section-map">
      <iframe
        title="Technofibers location map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3902.8346161382965!2d79.8453775!3d11.985943100000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53656aa8f015b5%3A0xe68a6083bcc0ce05!2sTechnofibers%20-%20FRP%20Manufactures%20%26%20Exporters!5e0!3m2!1sen!2sin!4v1796988233082!5m2!1sen!2sin"
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  )

  return (
    <>
      <section className="location-section" aria-labelledby="location-section-title">
        <div className="wrap">
          <div className="location-section-country"><span>India</span></div>
          <div className="location-section-grid">
            <div className="location-section-copy">
              <h2 id="location-section-title">Our Location</h2>
              <p className="location-section-company">Technofibers - FRP Manufactures & Exporters</p>
              <h3>Address</h3>
              <address>{CONTACT.address}</address>
              <div className="location-section-contact">
                <div>
                  <h3>Phone</h3>
                  <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
                </div>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
              </div>
            </div>
            {map}
          </div>
        </div>
      </section>
    </>
  )
}
