export default function WarningModal({ show, onClose }) {
  if (!show) return null
  return (
    <div style={{
      position:'fixed', inset:0,
      background:'rgba(0,0,0,0.75)',
      display:'flex', alignItems:'center', justifyContent:'center',
      zIndex:999, backdropFilter:'blur(4px)'
    }}>
      <div style={{
        background:'var(--surface)',
        border:'1px solid rgba(239,68,68,0.4)',
        borderRadius:14, padding:24,
        maxWidth:340, width:'90%', textAlign:'center'
      }}>
        <div style={{ fontSize:32, marginBottom:10 }}>🚨</div>
        <div style={{ fontSize:15, fontWeight:600, color:'var(--red)', marginBottom:6 }}>
          Attendance Below 75%!
        </div>
        <p style={{ fontSize:11, color:'var(--muted)', lineHeight:1.6 }}>
          Your simulated attendance dropped below the <strong>75% minimum</strong>.
          You may be debarred from exams or need special permission from the Dean.
          Consider filing an exemption or attending all remaining lectures immediately.
        </p>
        <button
          onClick={onClose}
          style={{
            marginTop:14,
            background:'rgba(239,68,68,0.15)',
            border:'1px solid rgba(239,68,68,0.3)',
            color:'var(--red)', borderRadius:7,
            padding:'7px 18px', fontSize:11, fontWeight:500,
            cursor:'pointer', fontFamily:'var(--font)'
          }}
        >
          Got it — I'll take action
        </button>
      </div>
    </div>
  )
}