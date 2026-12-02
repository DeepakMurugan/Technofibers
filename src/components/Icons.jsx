const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function ProductIcon({ name }) {
  const paths = {
    tank: (<><path d="M24 14h16" /><path d="M32 14v-4" /><path d="M20 20c0-3 5-6 12-6s12 3 12 6v28c0 3-5 6-12 6s-12-3-12-6z" /><path d="M20 30c0 3 5 6 12 6s12-3 12-6" /><path d="M20 46h-6M14 46v-8h6" /></>),
    dome: (<><path d="M8 46h48" /><path d="M12 46c0-14 9-26 20-26s20 12 20 26" /><path d="M32 20v26M22 24c-3 6-4 14-4 22M42 24c3 6 4 14 4 22" /></>),
    pyramid: (<><path d="M8 46h48" /><path d="M10 46L32 14l22 32" /><path d="M32 14v32M10 46l22-8 22 8" /></>),
    louver: (<><rect x="12" y="10" width="40" height="44" rx="3" /><path d="M16 20l32 6M16 30l32 6M16 40l32 6" /></>),
    repair: (<><path d="M40 12a10 10 0 0 0-9 14L12 45a5 5 0 0 0 7 7l19-19a10 10 0 0 0 14-9l-7 7-6-2-2-6z" /></>),
  }
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" {...s}>
      {paths[name]}
    </svg>
  )
}

export const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...s}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...s}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
)
export const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...s}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
)
export const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...s}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
)
export const PhoneBig = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...s}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
)
export const Chevron = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" {...s}><path d="M6 9l6 6 6-6" /></svg>
)
