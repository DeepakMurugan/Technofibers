import { Link } from 'react-router-dom'

export default function PageHero({ eyebrow, title, text, crumb, rightContent, className = '' }) {
  return (
    <section className={`phero ${className}${rightContent ? ' phero-with-content' : ''}`.trim()}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> <span>/</span> <b>{crumb}</b></nav>
        {rightContent ? (
          <div className="phero-grid">
            <div className="phero-copy">
              <span className="eyebrow">{eyebrow}</span>
              <h1>{title}</h1>
              {text && <p>{text}</p>}
            </div>
            <div className="phero-aside">{rightContent}</div>
          </div>
        ) : (
          <>
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            {text && <p>{text}</p>}
          </>
        )}
      </div>
      <div className="waves" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path className="w1" d="M0 60 C240 120 480 0 720 50 S1200 110 1440 40 V120 H0z" /><path className="w2" d="M0 80 C260 20 520 120 760 70 S1220 20 1440 80 V120 H0z" /></svg>
      </div>
    </section>
  )
}
