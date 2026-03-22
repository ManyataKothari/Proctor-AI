export default function TrendChart() {
  const bars = [
    { label:'Jan', height:63, color:'#22c55e' },
    { label:'Feb', height:50, color:'#f59e0b' },
    { label:'Mar*', height:43, color:'#ef4444' },
  ]

  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
      <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:8 }}>
        📈 Trend
      </div>
      <div style={{ display:'flex', alignItems:'flex-end', gap:6, height:70, marginBottom:6 }}>
        {bars.map(b => (
          <div key={b.label} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:3 }}>
            <div style={{ width:'100%', height:b.height, background:b.color, borderRadius:'3px 3px 0 0' }} />
            <div style={{ fontSize:9, color:'var(--muted)' }}>{b.label}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize:9, color:'var(--muted)' }}>*March ongoing — excluded from official %</div>
    </div>
  )
}