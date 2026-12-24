export default function BrandLogo() {
  return (
    <div style={{ textAlign: 'center', padding: '0.5rem 0 0.25rem' }}>
      <div
        style={{
          fontSize: '2.4rem',
          fontWeight: 800,
          letterSpacing: '0.14em',
          lineHeight: 1.1,
          background: 'linear-gradient(90deg,#22d3ee,#a78bfa,#f472b6,#fbbf24)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        TEFAHAD
      </div>
      <div style={{ marginTop: '0.35rem', fontSize: '0.85rem', opacity: 0.75, letterSpacing: '0.04em' }}>
        Tasnimul Ehsan Fahad · Admin
      </div>
    </div>
  )
}
