export default function Sidebar() {
  return (
    <div style={{
      width: 210,
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      padding: 12,
      overflowY: 'auto',
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }}>
      <div style={{
        background: 'var(--surface2)',
        border: '1px solid var(--border)',
        borderRadius: 11, padding: 12, textAlign: 'center'
      }}>
        <div style={{
          width: 38, height: 38,
          background: 'linear-gradient(135deg, #4f8ef7, #7c3aed)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 600, color: '#fff',
          margin: '0 auto 6px'
        }}>AS</div>
        <div style={{ fontSize: 12, fontWeight: 600 }}>Freya Shah</div>
        <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 1 }}>Sem 4 · CS Engineering</div>
      </div>

      <div style={{
        background: 'var(--surface2)',
        border: '1px solid var(--border)',
        borderRadius: 11, padding: 12, textAlign: 'center'
      }}>
        <div style={{ fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>
          Including March
        </div>
        <div style={{ fontSize: 26, fontWeight: 600, fontFamily: 'var(--mono)', color: 'var(--red)' }}>
          75.7%
        </div>
        <div style={{ background: 'var(--surface)', borderRadius: 4, height: 5, overflow: 'hidden', margin: '5px 0' }}>
          <div style={{ height: '100%', width: '75.7%', background: '#ef4444', borderRadius: 4 }} />
        </div>
        <div style={{ fontSize: 9, color: 'var(--muted)' }}>156 / 206 lectures</div>
      </div>

      <div style={{
        background: 'rgba(245,158,11,0.1)',
        border: '1px solid rgba(245,158,11,0.2)',
        color: 'var(--yellow)',
        borderRadius: 8, padding: '7px 10px',
        fontSize: 10, fontWeight: 500
      }}>
        ⚠ Medium Risk Zone
      </div>

      <div style={{ fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        Semester Stats
      </div>

      {[
        ['January',     '65/72 (90%)'],
        ['February',    '55/76 (72%)'],
        ['March ↻',     '36/58 (62%)'],
        ['Safe buffer', '~3 classes'],
        ['Exemptions',  '1/3 used'],
      ].map(([label, val]) => (
        <div key={label} style={{
          display: 'flex', justifyContent: 'space-between',
          fontSize: 10, padding: '4px 0',
          borderBottom: '1px solid var(--border)'
        }}>
          <span style={{ color: 'var(--muted)' }}>{label}</span>
          <span style={{ fontFamily: 'var(--mono)', color: 'var(--accent)' }}>{val}</span>
        </div>
      ))}
    </div>
  )
}