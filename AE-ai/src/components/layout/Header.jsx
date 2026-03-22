export default function Header() {
  return (
    <div style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      flexShrink: 0,
      position: 'relative'
    }}>

      {/* Atlas Skilltech University Logo */}
      <img
        src="/atlas-logo.png"
        alt="Atlas Skilltech University"
        style={{
          height: 38,
          width: 'auto',
          objectFit: 'contain'
        }}
      />

      {/* Divider */}
      <div style={{
        width: 1,
        height: 32,
        background: 'var(--border2)'
      }} />

      {/* Proctor AI text */}
      <div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Proctor AI</div>
        <div style={{ fontSize: 10, color: 'var(--muted)' }}>Atlas Skilltech University · Attendance & Exemption Agent</div>
      </div>

      {/* Active badge — positioned to the right */}
      <div style={{
        position: 'absolute',
        right: 16,
        display: 'flex', alignItems: 'center', gap: 6,
        fontSize: 10, color: 'var(--green)'
      }}>
        <span style={{
          width: 6, height: 6,
          background: 'var(--green)',
          borderRadius: '50%',
          display: 'inline-block',
          animation: 'pulse 2s infinite'
        }} />
        Active
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }
        `}</style>
      </div>

    </div>
  )
}