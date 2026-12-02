import { Link, useLocation } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'

export default function ComingSoon() {
  const { pathname } = useLocation()
  const name = pathname.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'page'
  return (
    <>
      <PageHero crumb={name} eyebrow="Coming soon" title={name.replace(/\b\w/g, (c) => c.toUpperCase())} text="This page is being designed. Please check back soon." />
      <section className="sec"><div className="wrap" style={{ textAlign: 'center' }}>
        <Link className="btn btn-primary" to="/">Back to home</Link>
      </div></section>
    </>
  )
}
