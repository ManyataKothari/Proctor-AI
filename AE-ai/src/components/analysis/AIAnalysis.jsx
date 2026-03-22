export default function AIAnalysis() {
  return (
    <>
      {/* Deep Analysis Card */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
        <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:12 }}>
          🤖 Deep Analysis
        </div>

        {/* Official stats insight */}
        <div style={{
          background:'rgba(79,142,247,0.05)', border:'1px solid rgba(79,142,247,0.15)',
          borderRadius:9, padding:'10px 12px', fontSize:11, color:'#93c5fd',
          lineHeight:1.8, marginBottom:10
        }}>
          <strong style={{ color:'#bfdbfe' }}>📊 Official (Jan + Feb only):</strong><br />
          Total: <strong style={{ color:'#bfdbfe' }}>148</strong> | Attended: <strong style={{ color:'#bfdbfe' }}>120</strong><br />
          Official %: <strong style={{ color:'#fde68a' }}>120 ÷ 148 = 81.1%</strong> — relatively safe if March excluded.<br /><br />
          <strong style={{ color:'#bfdbfe' }}>⚠ Including March (partial):</strong><br />
          Total: 206 | Attended: 156<br />
          With March: <strong style={{ color:'#f87171' }}>156 ÷ 206 = 75.7%</strong> — only 0.7% above minimum!
        </div>

        {/* Trend velocity insight */}
        <div style={{
          background:'rgba(79,142,247,0.05)', border:'1px solid rgba(79,142,247,0.15)',
          borderRadius:9, padding:'10px 12px', fontSize:11, color:'#93c5fd', lineHeight:1.8
        }}>
          <strong style={{ color:'#bfdbfe' }}>📉 Trend Velocity:</strong><br />
          Jan → Feb: <span style={{ color:'#f87171' }}>−18 percentage points</span> (biggest drop)<br />
          Feb → Mar: <span style={{ color:'#f87171' }}>−10 percentage points</span> (still declining)<br /><br />
          <strong style={{ color:'#bfdbfe' }}>Pattern:</strong> Absences concentrated mid-to-late month.
          January start was excellent but consistency dropped. The semester trajectory
          is downward — this needs to reverse in April.
        </div>
      </div>

      {/* Recovery Plan Card */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
        <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:12 }}>
          🎯 Recovery Plan
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
          <Row
            bg="rgba(34,197,94,0.05)" border="rgba(34,197,94,0.15)"
            left={<span style={{ color:'#86efac' }}>✅ Target 80%</span>}
            right={<span style={{ color:'var(--green)', fontFamily:'var(--mono)', fontSize:11 }}>Attend 12 consecutive days</span>}
          />
          <Row
            bg="rgba(245,158,11,0.05)" border="rgba(245,158,11,0.15)"
            left={<span style={{ color:'#fde68a' }}>🛡 Stay above 75%</span>}
            right={<span style={{ color:'var(--yellow)', fontFamily:'var(--mono)', fontSize:11 }}>Miss max 3 more this month</span>}
          />
          <Row
            bg="rgba(239,68,68,0.05)" border="rgba(239,68,68,0.15)"
            left={<span style={{ color:'#fca5a5' }}>🚨 Danger zone</span>}
            right={<span style={{ color:'var(--red)', fontFamily:'var(--mono)', fontSize:11 }}>Miss 4+ more → below 75%</span>}
          />
        </div>
      </div>

      {/* Monthly stats grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
        {[
          { label:'January',  val:'90%', color:'var(--green)' },
          { label:'February', val:'72%', color:'var(--yellow)' },
          { label:'March*',   val:'62%', color:'var(--red)' },
        ].map(s => (
          <div key={s.label} style={{
            background:'var(--surface2)', border:'1px solid var(--border)',
            borderRadius:9, padding:10, textAlign:'center'
          }}>
            <div style={{ fontSize:9, color:'var(--muted)', marginBottom:3 }}>{s.label}</div>
            <div style={{ fontSize:17, fontWeight:600, fontFamily:'var(--mono)', color:s.color }}>{s.val}</div>
          </div>
        ))}
      </div>

      {/* Advice box */}
      <div style={{
        background:'rgba(124,58,237,0.05)', border:'1px solid rgba(124,58,237,0.2)',
        borderRadius:10, padding:'12px 14px', fontSize:11, color:'#c4b5fd', lineHeight:1.7
      }}>
        <strong style={{ color:'#ddd6fe' }}>💡 Proctor AI Advice:</strong> Your strongest month was January —
        replicate that consistency. Set a daily alarm, sit with a consistent friend group,
        and treat the first lecture of every day as non-negotiable.
        <strong style={{ color:'#ddd6fe' }}> April needs to be your 90% month.</strong>
      </div>
    </>
  )
}

function Row({ bg, border, left, right }) {
  return (
    <div style={{
      display:'flex', justifyContent:'space-between', alignItems:'center',
      padding:'8px 10px', borderRadius:7,
      background: bg, border:`1px solid ${border}`
    }}>
      <span style={{ fontSize:11 }}>{left}</span>
      <span>{right}</span>
    </div>
  )
}