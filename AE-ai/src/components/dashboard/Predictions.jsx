export default function Predictions() {
  const scenarios = [
    { label: 'Miss 4 more in March',        result: '73.8%', type: 'down', note: 'DANGER' },
    { label: 'Miss 2 more in March',        result: '74.9%', type: 'down', note: 'CLOSE'  },
    { label: 'Attend 5 more in March',      result: '76.5%', type: 'up',   note: 'safer'  },
    { label: 'Attend all remaining March',  result: '77.2%', type: 'up',   note: 'good'   },
  ]

  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
      <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:12 }}>
        🔮 Predictions
      </div>
      <div style={{
        background:'rgba(245,158,11,0.05)',
        border:'1px solid rgba(245,158,11,0.2)',
        borderRadius:10, padding:12
      }}>
        <div style={{ fontSize:11, fontWeight:600, color:'var(--yellow)', marginBottom:8 }}>
          ⚠ If current March trend continues...
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
          {scenarios.map(s => (
            <div key={s.label} style={{
              display:'flex', justifyContent:'space-between', alignItems:'center',
              fontSize:11, padding:'5px 8px',
              background:'var(--surface2)', borderRadius:6
            }}>
              <span>{s.label}</span>
              <span style={{
                fontFamily:'var(--mono)', fontSize:11,
                color: s.type === 'up' ? 'var(--green)' : 'var(--red)'
              }}>
                → {s.result} {s.type === 'up' ? '⬆' : '⬇'} {s.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}