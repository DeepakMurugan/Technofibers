import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV, CONTACT } from '../data/site.js'
import { PhoneIcon, Chevron } from './Icons.jsx'
import logo from '../assets/technofibers-mark.png'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => { setOpen(false); setSub(null) }, [pathname, hash])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`hdr ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap hdr-in">
        <Link to="/" className="brand" aria-label="Technofibers home">
          <img src={logo} alt="" width="34" height="42" />
          <span className="brand-word">technofibers</span>
        </Link>

        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.label} className={`${item.children ? 'has-sub' : ''} ${sub === item.label ? 'sub-open' : ''}`}>
                {item.children ? (
                  <>
                    <div className="row">
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) => {
                          const childIsActive = item.children.some((child) =>
                            pathname === child.to || pathname.startsWith(`${child.to}/`)
                          )
                          const sectionIsActive = item.to.includes('#') &&
                            pathname === item.to.split('#')[0] &&
                            hash === `#${item.to.split('#')[1]}`
                          const routeIsActive = !item.to.includes('#') && item.to !== '/' && isActive
                          return `navlink${(routeIsActive || sectionIsActive || childIsActive) ? ' active' : ''}`
                        }}
                      >
                        {item.label}
                      </NavLink>
                      <button className="chev" aria-label={`Toggle ${item.label} menu`} aria-expanded={sub === item.label} onClick={() => setSub(sub === item.label ? null : item.label)}>
                        <Chevron />
                      </button>
                    </div>
                    <ul className="sub">
                      {item.children.map((c) => (
                        <li key={c.to}><NavLink to={c.to} className="sublink">{c.label}</NavLink></li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `navlink${(isActive && (item.to !== '/' || !hash)) ? ' active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="nav-cta-mobile">
            <a className="btn btn-ghost" href={`tel:${CONTACT.tel}`}><PhoneIcon /> Call us</a>
            <Link className="btn btn-primary" to="/request-a-quote">Request a Quote</Link>
          </div>
        </nav>

        <div className="hdr-cta">
          <a className="btn btn-ghost" href={`tel:${CONTACT.tel}`}><PhoneIcon /> <span>Call us</span></a>
          <Link className="btn btn-primary" to="/request-a-quote">Request a Quote</Link>
        </div>

        <button className={`burger ${open ? 'x' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
      </div>
    </header>
  )
}
