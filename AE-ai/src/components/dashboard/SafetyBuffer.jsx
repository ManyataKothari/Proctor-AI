export default function SafetyBuffer() {
  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
      <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:8 }}>
        🎯 Safety Buffer
      </div>
      <div style={{ fontSize:10, color:'var(--muted)', marginBottom:8 }}>
        Classes you can still miss
      </div>
      <div style={{ fontSize:24, fontWeight:600, fontFamily:'var(--mono)', color:'var(--yellow)' }}>
        3 <span style={{ fontSize:12, color:'var(--muted)' }}>classes</span>
      </div>
      <div style={{ border:'none', borderTop:'1px solid var(--border)', margin:'8px 0' }} />
      <div style={{ fontSize:10, color:'var(--muted)' }}>
        To safely reach{' '}
        <span style={{ color:'var(--green)' }}>80%</span>
        , attend{' '}
        <span style={{ color:'var(--accent)', fontWeight:600 }}>12 consecutive</span>
        {' '}lectures
      </div>
    </div>
  )
}