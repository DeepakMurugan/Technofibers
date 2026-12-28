import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { Arrow } from '../components/Icons.jsx'
import ClientLogos from '../components/ClientLogos.jsx'
import logo from '../assets/logo.png'
import teamFounder from '../assets/team1.jpeg'
import teamManager from '../assets/team2.jpeg'
import teamAdmin from '../assets/team3.jpeg'
import LocationSection from '../components/LocationSection.jsx'
import PageHero from '../components/PageHero.jsx'
import globalMap from '../assets/map.jpeg'


const PROFILE = [
  'Based in Auroville, India, TechnoFibers is an established Fibreglass Reinforced Plastic (FRP) manufacturer and exporter with over  25 years of manufacturing experience.',
  'Our expertise spans hand-laminated fibreglass swimming pool filtration tanks, FRP skylight domes, pyramids, louvers and customised composite products for residential, commercial and architectural applications.',
  'With a strong foundation in skilled craftsmanship and manufacturing expertise, we develop products that combine functionality, durability and design flexibility. Our approach focuses on understanding customer requirements and delivering reliable, application-specific solutions.',
  'Serving domestic and international customers, TechnoFibers continues to focus on consistent manufacturing quality, product development and long-term business relationships.',
]

const LEADERSHIP = [
  { name: 'ANBAZHAGAN A', role: 'Founder ', image: teamFounder },
    { name: 'PUNITHAVATHI A', role: 'Admin Head', image: teamAdmin },

  { name: 'JAGANNATH A', role: 'Operation Manager', image: teamManager },
]

export default function About() {
  return (
    <>
      <PageHero crumb="About / Technofibers" eyebrow="About us" title="About - Technofibers" />

      <section className="sec about-profile" aria-labelledby="about-company-profile">
        <div className="wrap about-profile-layout">
          <Reveal className="about-profile-brand">
            <img src={logo} alt="TechnoFibers logo" loading="lazy" />
          </Reveal>
          <div className="about-profile-content">
            <Reveal className="sec-head about-profile-heading">
              <h2 id="about-company-profile"> Who We Are</h2>
            </Reveal>
            <Reveal className="about-profile-copy" delay={100}>
              {PROFILE.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec about-team" aria-labelledby="about-team-heading">
        <div className="wrap">
          <Reveal className="sec-head about-team-heading">
            <h2 id="about-team-heading">The People Behind TechnoFibers</h2>
          </Reveal>
          <div className="about-team-grid">
            {LEADERSHIP.map((person, index) => (
              <Reveal as="article" className="about-team-card" key={person.name} delay={index * 100}>
                <img className="about-team-photo" src={person.image} alt={`${person.name}, ${person.role}`} loading="lazy" />
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClientLogos />

      <LocationSection />


           <section className="global-reach" id="international" aria-labelledby="global-reach-title">
              <div className="wrap">
                <Reveal className="global-reach-heading">
                  <span className="eyebrow">International client network</span>
                  <h2 id="global-reach-title">Our Global Reach</h2>
                  <p>From our base in Auroville, India, we serve customers across India and international markets.</p>
                </Reveal>
                <Reveal className="global-reach-map" delay={100}>
                  <img src={globalMap} alt="World map illustration showing a connection between India and Italy" loading="lazy" />
                </Reveal>
              </div>
            </section>

      <section className="cta about-enquiry" aria-labelledby="about-business-enquiry">
        <div className="wrap cta-in">
          <Reveal>
            <h2 id="about-business-enquiry">Business Enquiry</h2>
            <p>Have a project in mind? Request a quote and we will help you pick the right product.</p>
          </Reveal>
          <Reveal className="cta-btns" delay={100}>
            <Link className="btn btn-white btn-lg" to="/request-a-quote">Request a Quote <Arrow /></Link>
            <Link className="btn btn-outline btn-lg" to="/contact">Contact us</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
