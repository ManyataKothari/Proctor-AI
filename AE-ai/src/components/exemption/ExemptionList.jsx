const statusColors = {
  approved: { bg:'rgba(34,197,94,0.1)',  color:'#22c55e' },
  pending:  { bg:'rgba(245,158,11,0.1)', color:'#f59e0b' },
  rejected: { bg:'rgba(239,68,68,0.1)',  color:'#ef4444' },
}

const typeColors = {
  Medical:   { bg:'rgba(79,142,247,0.15)',  color:'#4f8ef7' },
  Event:     { bg:'rgba(249,115,22,0.15)',  color:'#f97316' },
  Emergency: { bg:'rgba(239,68,68,0.15)',   color:'#ef4444' },
  Academic:  { bg:'rgba(124,58,237,0.15)',  color:'#7c3aed' },
  Family:    { bg:'rgba(34,197,94,0.15)',   color:'#22c55e' },
  Other:     { bg:'rgba(107,112,128,0.15)', color:'#6b7080' },
}

export default function ExemptionList({ exemptions }) {
  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
      <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:12 }}>
        📬 Past Exemptions
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        {exemptions.map(ex => {
          const sc = statusColors[ex.status]
          const tc = typeColors[ex.type] || typeColors.Other
          return (
            <div key={ex.id} style={{
              background:'var(--surface2)', border:'1px solid var(--border)',
              borderRadius:9, padding:'10px 12px',
              display:'flex', alignItems:'center', gap:10
            }}>
              {/* Status dot */}
              <div style={{
                width:7, height:7, borderRadius:'50%',
                background:sc.color, flexShrink:0
              }} />

              {/* Info */}
              <div style={{ flex:1 }}>
                <div style={{ fontSize:11, fontWeight:500, display:'flex', alignItems:'center', gap:6 }}>
                  {ex.reason}
                  <span style={{
                    fontSize:9, padding:'1px 6px', borderRadius:8,
                    background:tc.bg, color:tc.color
                  }}>{ex.type}</span>
                </div>
                <div style={{ fontSize:9, color:'var(--muted)', marginTop:2 }}>
                  {ex.dates} · {ex.faculty} · {ex.lectures} lectures
                </div>
              </div>

              {/* Status badge */}
              <div style={{
                fontSize:9, padding:'3px 8px', borderRadius:10,
                fontWeight:500, background:sc.bg, color:sc.color
              }}>
                {ex.status.charAt(0).toUpperCase() + ex.status.slice(1)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}