export default function NavTabs({ tabs, active, onChange }) {
  return (
    <div style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      padding: '0 12px',
      overflowX: 'auto',
      flexShrink: 0
    }}>
      {tabs.map(tab => (
        <div
          key={tab}
          onClick={() => onChange(tab)}
          style={{
            padding: '10px 14px',
            fontSize: 11,
            fontWeight: 500,
            color: active === tab ? 'var(--accent)' : 'var(--muted)',
            cursor: 'pointer',
            borderBottom: active === tab ? '2px solid var(--accent)' : '2px solid transparent',
            whiteSpace: 'nowrap',
            transition: 'all 0.2s'
          }}
        >
          {tab}
        </div>
      ))}
    </div>
  )
}