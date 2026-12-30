import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV, CONTACT } from '../data/site.js'
import { PhoneIcon, Chevron } from './Icons.jsx'
import logo from '../assets/technofibers-mark.png'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(null)
  const [dismissedSub, setDismissedSub] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const dismissedBounds = useRef(null)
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
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setSub(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])
  useEffect(() => {
    if (!dismissedSub) return undefined
    const onPointerMove = (event) => {
      const bounds = dismissedBounds.current
      if (!bounds || event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
        dismissedBounds.current = null
        setDismissedSub(null)
      }
    }
    window.addEventListener('pointermove', onPointerMove)
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [dismissedSub])

  const closeMenus = () => {
    setOpen(false)
    setSub(null)
  }
  const dismissSubmenu = (label, event) => {
    const dropdown = event.currentTarget.closest('.has-sub')
    const row = dropdown?.getBoundingClientRect()
    const submenu = dropdown?.querySelector('.sub')?.getBoundingClientRect()
    if (row && submenu) {
      dismissedBounds.current = {
        left: Math.min(row.left, submenu.left),
        right: Math.max(row.right, submenu.right),
        top: Math.min(row.top, submenu.top),
        bottom: Math.max(row.bottom, submenu.bottom),
      }
    }
    setDismissedSub(label)
  }

  return (
    <header className={`hdr ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap hdr-in">
        <Link to="/" className="brand" aria-label="Technofibers home">
          <img src={logo} alt="" width="34" height="42" />
          <span className="brand-word">technofibers</span>
        </Link>

        <nav id="primary-navigation" className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li
                key={item.label}
                className={`${item.children ? 'has-sub' : ''} ${sub === item.label ? 'sub-open' : ''} ${dismissedSub === item.label ? 'sub-dismissed' : ''}`}
              >
                {item.children ? (
                  <>
                    <div className="row">
                      <button
                        type="button"
                        className={`navlink nav-trigger${item.children.some((child) =>
                          pathname === child.to || pathname.startsWith(`${child.to}/`)
                        ) ? ' active' : ''}`}
                        aria-haspopup="true"
                        aria-expanded={sub === item.label}
                        aria-controls={`nav-sub-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                        onMouseEnter={() => {
                          if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
                          dismissedBounds.current = null
                          setDismissedSub(null)
                        }}
                        onClick={(event) => {
                          if (sub === item.label) {
                            setSub(null)
                            dismissSubmenu(item.label, event)
                          } else {
                            dismissedBounds.current = null
                            setDismissedSub(null)
                            setSub(item.label)
                          }
                        }}
                      >
                        {item.label}
                        <span className="chev" aria-hidden="true"><Chevron /></span>
                      </button>
                    </div>
                    <ul
                      id={`nav-sub-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      className={`sub${item.label === 'Products' ? ' sub-products' : ''}`}
                    >
                      {item.children.map((c) => (
                        <li key={c.to}>
                          <NavLink
                            to={c.to}
                            className="sublink"
                            onClick={(event) => {
                              setSub(null)
                              setOpen(false)
                              dismissSubmenu(item.label, event)
                            }}
                          >
                            {c.label}
                          </NavLink>
                        </li>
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
                    onClick={closeMenus}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="nav-cta-mobile">
            <a className="btn btn-ghost" href={`tel:${CONTACT.tel}`}><PhoneIcon /> Call us</a>
            <Link className="btn btn-primary" to="/enquiry">Request a Quote</Link>
          </div>
        </nav>

        <div className="hdr-cta">
          <a className="btn btn-ghost" href={`tel:${CONTACT.tel}`}><PhoneIcon /> <span>Call us</span></a>
          <Link className="btn btn-primary" to="/enquiry">Request a Quote</Link>
        </div>

        <button
          className={`burger ${open ? 'x' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="primary-navigation"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open)
            setSub(null)
            dismissedBounds.current = null
            setDismissedSub(null)
          }}
        >
          <i /><i /><i />
        </button>
      </div>
      <button
        className={`nav-backdrop ${open ? 'open' : ''}`}
        aria-label="Close navigation menu"
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        onClick={closeMenus}
      />
    </header>
  )
}
