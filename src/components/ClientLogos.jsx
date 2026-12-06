import la2 from '../assets/la2.png'
import la3 from '../assets/la3.png'
import lo1 from '../assets/lo1.png'
import lo2 from '../assets/lo2.png'
import log from '../assets/log.webp'

const CLIENT_LOGOS = [
  { src: la2, alt: 'Kajaria' },
  { src: la3, alt: 'Parryware' },
  { src: lo1, alt: 'UltraTech Cement' },
  { src: lo2, alt: 'Orbit Wires & Cables' },
  { src: log, alt: 'Pulkit TMT Bars' },
]

export default function ClientLogos() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <div className="clients-head">
          <span className="eyebrow">Trusted by</span>
          <h2 id="clients-title"><span>Our</span> Clients</h2>
        </div>
      </div>
      <div className="clients-viewport" role="region" aria-label="Client logos">
        <div className="clients-track">
          {[false, true].map((duplicate) => (
            <div className="clients-group" key={String(duplicate)} aria-hidden={duplicate}>
              {CLIENT_LOGOS.map((client) => (
                <div className="client-logo" key={client.alt}>
                  <img src={client.src} alt={duplicate ? '' : client.alt} loading="lazy" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
