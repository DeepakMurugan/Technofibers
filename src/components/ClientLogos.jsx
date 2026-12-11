import la2 from '../assets/mathirmandir.png'
import la3 from '../assets/leela.jpg'
import lo1 from '../assets/Hidesign.svg'
import lo2 from '../assets/Jayabheri.png'
import log from '../assets/last.png'

const CLIENT_LOGOS = [
  { src: la2, alt: 'mathirmandir', className: 'client-logo-mathirmandir' },
  { src: la3, alt: 'leela palace ', className: 'client-logo-leela' },
  { src: lo1, alt: 'Hidesign' },
  { src: lo2, alt: 'Jayabheri' },
  { src: log, alt: 'last school' },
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
                <div className={client.className ? `client-logo ${client.className}` : 'client-logo'} key={client.alt}>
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
