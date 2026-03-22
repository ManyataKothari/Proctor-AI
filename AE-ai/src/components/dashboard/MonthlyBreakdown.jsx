import SafetyBuffer from './SafetyBuffer'
import TrendChart from './TrendChart'
import Predictions from './Predictions'

const monthlyData = [
  { month:'January',  attended:65, total:72, ongoing:false },
  { month:'February', attended:55, total:76, ongoing:false },
  { month:'March',    attended:36, total:58, ongoing:true  },
]

export default function Dashboard() {
  return (
    <>
      {/* Alert banner */}
      <div style={{
        background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.25)',
        borderRadius:9, padding:'8px 12px', fontSize:10, color:'#fca5a5',
        display:'flex', alignItems:'center', gap:7
      }}>
        ⚠ Including March: 75.7% — only 0.7% above the 75% minimum. Danger zone!
      </div>

      {/* Monthly cards */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
        <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:12 }}>
          📅 Monthly Breakdown
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:10 }}>
          {monthlyData.map(m => <MonthCard key={m.month} data={m} />)}
        </div>

        {/* AI insight */}
        <div style={{
          background:'rgba(79,142,247,0.05)', border:'1px solid rgba(79,142,247,0.15)',
          borderRadius:9, padding:'10px 12px', fontSize:11, color:'#93c5fd', lineHeight:1.7
        }}>
          <strong style={{ color:'#bfdbfe' }}>📊 AI Observation:</strong> January was strong at 90%, but an 18-point drop in February signals a concerning trend. March (ongoing) at 62% is your lowest — if this continues, your overall will fall below 75%.{' '}
          <strong style={{ color:'#bfdbfe' }}>Immediate recovery needed.</strong>
        </div>
      </div>

      {/* Bottom grid */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
        <SafetyBuffer />
        <TrendChart />
      </div>

      <Predictions />
    </>
  )
}

function MonthCard({ data }) {
  const pct = Math.round((data.attended / data.total) * 100)
  const color    = pct >= 80 ? 'var(--green)' : pct >= 75 ? 'var(--yellow)' : 'var(--red)'
  const barColor = pct >= 80 ? '#22c55e'      : pct >= 75 ? '#f59e0b'       : '#ef4444'

  return (
    <div style={{
      background:'var(--surface2)',
      border:`1px solid ${data.ongoing ? 'rgba(79,142,247,0.3)' : 'var(--border)'}`,
      borderRadius:9, padding:10, position:'relative', overflow:'hidden'
    }}>
      {data.ongoing && (
        <span style={{
          position:'absolute', top:5, right:5,
          fontSize:7, fontWeight:700, color:'var(--accent)',
          background:'rgba(79,142,247,0.15)', borderRadius:3, padding:'2px 4px'
        }}>LIVE</span>
      )}
      <div style={{ fontSize:10, color:'var(--muted)', marginBottom:3 }}>{data.month}</div>
      <div style={{ fontSize:20, fontWeight:600, fontFamily:'var(--mono)', color }}>{pct}%</div>
      <div style={{ background:'var(--surface)', borderRadius:4, height:4, overflow:'hidden', margin:'4px 0' }}>
        <div style={{ height:'100%', width:`${pct}%`, background:barColor, borderRadius:4 }} />
      </div>
      <div style={{ fontSize:9, color:'var(--muted)' }}>{data.attended} / {data.total} lectures</div>
    </div>
  )
}