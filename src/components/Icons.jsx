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

const featurePaths = {
  stack: (<><path d="m3 7 9-4 9 4-9 4-9-4Z" /><path d="m3 12 9 4 9-4M3 17l9 4 9-4" /></>),
  gauge: (<><path d="M4 19a9 9 0 1 1 16 0" /><path d="m12 13 4-4M7 19h10" /></>),
  shield: (<><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>),
  settings: (<><path d="M12 3v2M12 19v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>),
  drops: (<><path d="M12 3.5S6 10 6 14a6 6 0 0 0 12 0c0-4-6-10.5-6-10.5Z" /><path d="M19 11s-3 3.3-3 5.2a3 3 0 0 0 6 0c0-1.9-3-5.2-3-5.2Z" /></>),
  cube: (<><path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z" /><path d="m3.5 8.3 8.5 5 8.5-5M12 13.3V21" /></>),
  sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>),
  wind: (<><path d="M3 8h12a3 3 0 1 0-3-3" /><path d="M2 12h17a2.5 2.5 0 1 1-2.5 2.5" /><path d="M4 16h8a2 2 0 1 1-2 2" /></>),
  'eye-off': (<><path d="M3 3l18 18" /><path d="M10.6 6.2A10.7 10.7 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.1 3.5" /><path d="M6.2 6.2C3.5 7.8 2 12 2 12s3.6 6 10 6c1 0 1.9-.2 2.8-.5" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>),
  feather: (<><path d="M20.2 3.8c-5.8-1-12.7 2-14.9 7.2-1.2 2.8-.5 5.5 1.5 7.2 1.7 1.5 4.4 1.7 6.9.4 5-2.7 7.4-9.2 6.5-14.8Z" /><path d="M4 21c3-5 7-8 13-12" /><path d="m9 16-1-4m5 1 1-4" /></>),
  ruler: (<><path d="M4 7h16v10H4z" /><path d="M8 7v4m4-4v2m4-2v4m4-4v2" /></>),
  building: (<><path d="M4 21V5l8-3 8 3v16M4 10h16M9 10v3m6-3v3m-6 3v2m6-2v2M2 21h20" /></>),
}

export function FeatureIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" {...s}>
      {featurePaths[name] || featurePaths.stack}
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
