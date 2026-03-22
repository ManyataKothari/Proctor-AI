import { useState } from 'react'

function calcPct(attended, total) {
  if (total === 0) return 0
  return Math.round((attended / total) * 1000) / 10
}

const BASE_ATTENDED = 156
const BASE_TOTAL    = 206

export default function Simulator({ onWarn }) {
  const [attended, setAttended]   = useState(BASE_ATTENDED)
  const [total, setTotal]         = useState(BASE_TOTAL)
  const [extraAttend, setExtra]   = useState(0)
  const [extraMiss, setMiss]      = useState(0)

  const currentPct = calcPct(attended, total)
  const hasChange  = extraAttend > 0 || extraMiss > 0
  const newAttended = attended + extraAttend
  const newTotal    = total + extraAttend + extraMiss
  const newPct      = calcPct(newAttended, newTotal)
  const diff        = Math.round((newPct - currentPct) * 10) / 10

  const pctColor = (p) => p >= 80 ? 'var(--green)' : p >= 75 ? 'var(--yellow)' : 'var(--red)'

  const handleMissChange = (val) => {
    setMiss(val)
    const np = calcPct(attended + extraAttend, total + extraAttend + val)
    if (np < 75) onWarn()
  }

  const quickScenarios = [
    { label:'Attend 2 more',            extra:2,  miss:0  },
    { label:'Attend 5 more',            extra:5,  miss:0  },
    { label:'Attend all remaining ~10', extra:10, miss:0  },
    { label:'Miss 2 more',              extra:0,  miss:2  },
    { label:'Miss 4 more',              extra:0,  miss:4  },
  ]

  return (
    <>
      {/* Main simulator card */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
        <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:6 }}>
          🔢 Attendance Simulator
        </div>
        <div style={{ fontSize:10, color:'var(--muted)', marginBottom:14 }}>
          Simulate how attending or missing lectures changes your overall %
        </div>

        {/* Inputs */}
        <div style={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:10, padding:12 }}>
          <SimRow label="Attended so far" color="var(--muted)" unit="lectures">
            <input
              type="number"
              value={attended}
              onChange={e => setAttended(Number(e.target.value))}
              style={inputStyle}
            />
          </SimRow>
          <SimRow label="Total so far" color="var(--muted)" unit="lectures">
            <input
              type="number"
              value={total}
              onChange={e => setTotal(Number(e.target.value))}
              style={inputStyle}
            />
          </SimRow>

          <div style={{ borderTop:'1px solid var(--border)', margin:'10px 0' }} />

          <SimRow label="+ Attend extra" color="var(--green)" unit="lectures">
            <input
              type="number" min="0"
              value={extraAttend}
              onChange={e => setExtra(Number(e.target.value))}
              style={inputStyle}
            />
          </SimRow>
          <SimRow label="− Miss lectures" color="var(--red)" unit="lectures">
            <input
              type="number" min="0"
              value={extraMiss}
              onChange={e => handleMissChange(Number(e.target.value))}
              style={inputStyle}
            />
          </SimRow>
        </div>

        {/* Result */}
        <div style={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:9, padding:'10px 12px', marginTop:10, fontSize:11 }}>
          <div style={{ fontSize:10, color:'var(--muted)' }}>Current %:</div>
          <div style={{ fontSize:22, fontWeight:600, fontFamily:'var(--mono)', color:pctColor(currentPct), margin:'4px 0' }}>
            {currentPct}%
          </div>

          {hasChange && (
            <>
              <div style={{ borderTop:'1px solid var(--border)', margin:'8px 0' }} />
              <div style={{ fontSize:10, color:'var(--muted)' }}>After simulation:</div>
              <div style={{ fontSize:22, fontWeight:600, fontFamily:'var(--mono)', color:pctColor(newPct), margin:'4px 0' }}>
                {newPct}%
              </div>
              <div style={{ fontSize:10, marginTop:3 }}>
                {newPct < 75
                  ? <span style={{ color:'var(--red)' }}>⚠ BELOW 75%! Risk of exam debarment.</span>
                  : newPct < 78
                  ? <span style={{ color:'var(--yellow)' }}>⚠ Danger zone — very little buffer.</span>
                  : <span style={{ color:'var(--green)' }}>✅ Safe zone. Keep this up!</span>
                }
                {' '}
                <span style={{ fontFamily:'var(--mono)', color: diff >= 0 ? 'var(--green)' : 'var(--red)' }}>
                  ({diff >= 0 ? '+' : ''}{diff}%)
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Quick scenarios */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
        <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:4 }}>
          ⚡ Quick Scenarios
          <span style={{ fontSize:9, color:'var(--muted)', textTransform:'none', fontWeight:400, marginLeft:6 }}>(click to load)</span>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:6, marginTop:10 }}>
          {quickScenarios.map(s => {
            const sp = calcPct(BASE_ATTENDED + s.extra, BASE_TOTAL + s.extra + s.miss)
            return (
              <div
                key={s.label}
                onClick={() => { setExtra(s.extra); setMiss(s.miss); if(sp < 75) onWarn() }}
                style={{
                  display:'flex', justifyContent:'space-between', alignItems:'center',
                  fontSize:11, padding:'6px 10px',
                  background:'var(--surface2)', borderRadius:7,
                  cursor:'pointer',
                  border:'1px solid var(--border)'
                }}
              >
                <span>{s.label}</span>
                <span style={{ fontFamily:'var(--mono)', color: sp >= 75 ? 'var(--green)' : 'var(--red)' }}>
                  {sp}% {s.miss > 0 ? '⬇' : '⬆'}
                </span>
              </div>
            )
          })}
        </div>
        <div style={{ fontSize:9, color:'var(--muted)', marginTop:8 }}>
          Click any row to load into simulator above
        </div>
      </div>
    </>
  )
}

function SimRow({ label, color, unit, children }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
      <div style={{ fontSize:10, color:'var(--muted)', width:110, flexShrink:0 }}>{label}</div>
      {children}
      <span style={{ fontSize:10, color }}>{unit}</span>
    </div>
  )
}

const inputStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 6,
  color: 'var(--text)',
  fontFamily: 'var(--mono)',
  fontSize: 12,
  padding: '5px 8px',
  width: 64,
  outline: 'none',
}