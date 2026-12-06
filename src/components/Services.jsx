import Reveal from './Reveal.jsx'

const SERVICES = [
  {
    title: 'Product Design & Development',
    description: 'We develop customised FRP product designs based on client specifications, dimensions and application requirements.',
    icon: 'design',
  },
  {
    title: 'Mould & Tooling Development',
    description: 'We develop precision moulds to achieve consistent product dimensions, structural accuracy and surface finishes.',
    icon: 'tooling',
  },
  {
    title: 'FRP Manufacturing',
    description: 'We specialise in hand-laminated fibreglass manufacturing, focusing on durability, quality and application-specific performance.',
    icon: 'manufacturing',
  },
  {
    title: 'Packaging & Global Exports',
    description: 'We focus on secure product packaging and coordinated international shipments to meet customer requirements globally.',
    icon: 'installation',
  },
]

function ServiceIcon({ name }) {
  const icons = {
    design: (
      <>
        <circle cx="24" cy="24" r="15" />
        <path d="M24 9v15l11 11M11 37h15M11 37v-9" />
        <circle cx="24" cy="24" r="2" />
      </>
    ),
    tooling: (
      <>
        <path d="M28 10a10 10 0 0 0-12 12L8 30a5 5 0 0 0 7 7l8-8a10 10 0 0 0 12-12l-7 7-6-2-2-6z" />
        <path d="m29 29 10 10" />
      </>
    ),
    manufacturing: (
      <>
        <path d="M8 39V21l11 7V17l11 7V10l10 6v23z" />
        <path d="M15 34h4M25 34h4M34 34h2" />
      </>
    ),
    installation: (
      <>
        <path d="M8 34v-6a16 16 0 0 1 32 0v6z" />
        <path d="M5 34h38v5H5zM24 12v7M16 15l4 6M32 15l-4 6" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

export default function Services() {
  return (
    <section className="sec services-section" aria-labelledby="services-title">
      <div className="wrap">
        <Reveal className="sec-head services-intro">
          <span className="eyebrow">Our Core Services </span>
          <h2 id="services-title">End-to-End FRP Manufacturing Solutions </h2>
          <p>Technofibers provides customised FRP manufacturing solutions for industrial and architectural applications, focusing on quality, precision and durability to meet diverse customer requirements worldwide. </p>
        </Reveal>

        {/* <h3 className="services-subhead">Our core services</h3> */}
        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <Reveal as="article" className="card service-card" key={service.title} delay={index * 70}>
              <span className="service-icon"><ServiceIcon name={service.icon} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
