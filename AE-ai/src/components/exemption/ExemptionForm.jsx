import { useState } from 'react'
import emailjs from '@emailjs/browser'
import ExemptionList from './ExemptionList'

// 🔑 YOUR EMAILJS KEYS
const EMAILJS_SERVICE_ID  = 'service_tvzxtl4'   // paste your Service ID here
const EMAILJS_TEMPLATE_ID = 'template_1cerwud'  // paste your Template ID here
const EMAILJS_PUBLIC_KEY  = 'h1y1ZMJ82bkJniJsW'    // paste your Public Key here

const TYPES = [
  { key:'Medical',   icon:'🏥' },
  { key:'Event',     icon:'🏆' },
  { key:'Emergency', icon:'🚨' },
  { key:'Academic',  icon:'📚' },
  { key:'Family',    icon:'👨‍👩‍👧' },
  { key:'Other',     icon:'📝' },
]

const initialExemptions = [
  { id:1, type:'Medical', reason:'Fever & rest',               dates:'Feb 12–14', faculty:'Prof. Ramesh Iyer',   lectures:3, status:'approved' },
  { id:2, type:'Event',   reason:'College Fest Participation', dates:'Mar 5–6',   faculty:'Prof. Sunita Menon', lectures:4, status:'pending'  },
]

export default function ExemptionForm() {
  const [selectedType, setSelectedType] = useState('Medical')
  const [dateFrom, setDateFrom]         = useState('')
  const [dateTo, setDateTo]             = useState('')
  const [faculty, setFaculty]           = useState('')
  const [subject, setSubject]           = useState('')
  const [reason, setReason]             = useState('')
  const [review, setReview]             = useState(null)
  const [sending, setSending]           = useState(false)
  const [exemptions, setExemptions]     = useState(initialExemptions)

  async function handleSubmit() {
    console.log('✅ Submit clicked!', { faculty, reason, dateFrom, selectedType })

    // Validation
    if (!faculty || !reason || !dateFrom) {
      console.log('❌ Validation failed', { faculty, reason, dateFrom })
      setReview({ type:'error', text:'Please fill in all required fields: faculty email, date, and reason.' })
      return
    }

    console.log('✅ Validation passed, sending email...')

    const genuineWords = ['doctor','hospital','certificate','medical','participated','competition','official','document','fever','emergency','surgery','accident']
    const isVague   = reason.trim().length < 20
    const isGenuine = genuineWords.some(w => reason.toLowerCase().includes(w))

    if (isVague) {
      console.log('❌ Reason too vague')
      setReview({ type:'error', text:'⚠ Too vague! Add specific details — faculty may reject this. Include certificate numbers, event names, or official documentation.' })
      return
    }

    setSending(true)
    try {
      console.log('📨 Calling EmailJS with:', {
        service: EMAILJS_SERVICE_ID,
        template: EMAILJS_TEMPLATE_ID,
        key: EMAILJS_PUBLIC_KEY
      })

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          student_name:  'Freya Shah',
          faculty_name:  faculty.split('@')[0],
          faculty_email: faculty,
          ex_type:       selectedType,
          date_from:     dateFrom,
          date_to:       dateTo || 'Same day',
          subject:       subject || 'All Subjects',
          reason:        reason,
        },
        EMAILJS_PUBLIC_KEY
      )

      console.log('✅ EmailJS success:', result)

      if (isGenuine) {
        setReview({ type:'success', text:`✅ Email sent to ${faculty}! Your request looks genuine and has been submitted for approval.` })
      } else {
        setReview({ type:'info', text:`📨 Email sent to ${faculty}! Attach supporting documents to strengthen your case.` })
      }

      setExemptions(prev => [{
        id:       Date.now(),
        type:     selectedType,
        reason:   reason.slice(0, 40),
        dates:    dateTo ? `${dateFrom} → ${dateTo}` : dateFrom,
        faculty,
        lectures: 0,
        status:   'pending'
      }, ...prev])

      setDateFrom('')
      setDateTo('')
      setFaculty('')
      setSubject('')
      setReason('')

    } catch (error) {
      console.log('❌ EmailJS error full:', error)
      console.log('❌ Status:', error.status)
      console.log('❌ Text:', error.text)
      setReview({ type:'error', text:`❌ Failed: ${error.text || error.message || 'Unknown error — check console'}` })
    } finally {
      setSending(false)
    }
  }

  const reviewColors = {
    error:   { bg:'rgba(239,68,68,0.05)',  border:'rgba(239,68,68,0.3)',  color:'#fca5a5' },
    success: { bg:'rgba(34,197,94,0.05)',  border:'rgba(34,197,94,0.3)',  color:'#86efac' },
    info:    { bg:'rgba(79,142,247,0.05)', border:'rgba(79,142,247,0.3)', color:'#93c5fd' },
  }

  return (
    <>
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:'14px 16px' }}>
        <div style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:12 }}>
          📋 Apply for Exemption
        </div>

        {/* Type selector */}
        <label style={{ fontSize:10, color:'var(--muted)', display:'block', marginBottom:6 }}>Exemption Type</label>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:6, marginBottom:14 }}>
          {TYPES.map(t => (
            <div
              key={t.key}
              onClick={() => setSelectedType(t.key)}
              style={{
                background: selectedType === t.key ? 'rgba(79,142,247,0.08)' : 'var(--surface2)',
                border: `1px solid ${selectedType === t.key ? 'var(--accent)' : 'var(--border)'}`,
                color: selectedType === t.key ? 'var(--accent)' : 'var(--muted)',
                borderRadius:9, padding:'9px 6px',
                textAlign:'center', cursor:'pointer',
                transition:'all 0.15s', fontSize:10
              }}
            >
              <span style={{ fontSize:16, display:'block', marginBottom:3 }}>{t.icon}</span>
              {t.key}
            </div>
          ))}
        </div>

        {/* Dates */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:12 }}>
          <div>
            <label style={{ fontSize:10, color:'var(--muted)', display:'block', marginBottom:5 }}>Date From *</label>
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize:10, color:'var(--muted)', display:'block', marginBottom:5 }}>Date To</label>
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={inputStyle} />
          </div>
        </div>

        {/* Faculty email */}
        <div style={{ marginBottom:12 }}>
          <label style={{ fontSize:10, color:'var(--muted)', display:'block', marginBottom:5 }}>Faculty In-Charge Email *</label>
          <input
            type="email"
            placeholder="prof.name@atlas.edu.in"
            value={faculty}
            onChange={e => setFaculty(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Subject */}
        <div style={{ marginBottom:12 }}>
          <label style={{ fontSize:10, color:'var(--muted)', display:'block', marginBottom:5 }}>Subject (optional)</label>
          <input
            type="text"
            placeholder="e.g. Data Structures, All Subjects"
            value={subject}
            onChange={e => setSubject(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Reason */}
        <div style={{ marginBottom:12 }}>
          <label style={{ fontSize:10, color:'var(--muted)', display:'block', marginBottom:5 }}>Reason * (be specific and honest)</label>
          <textarea
            placeholder="Provide a genuine specific reason. Vague requests will be flagged by Proctor AI..."
            value={reason}
            onChange={e => setReason(e.target.value)}
            style={{ ...inputStyle, resize:'vertical', minHeight:80 }}
          />
        </div>

        {/* AI Review result */}
        {review && (
          <div style={{
            background: reviewColors[review.type].bg,
            border: `1px solid ${reviewColors[review.type].border}`,
            color: reviewColors[review.type].color,
            borderRadius:9, padding:'10px 12px',
            fontSize:11, lineHeight:1.6, marginBottom:12
          }}>
            <strong>🤖 Proctor AI Review:</strong> {review.text}
          </div>
        )}

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          disabled={sending}
          style={{
            width:'100%',
            background: sending ? 'var(--surface2)' : 'linear-gradient(135deg, var(--accent), var(--accent2))',
            border:'none', borderRadius:9,
            color: sending ? 'var(--muted)' : '#fff',
            fontFamily:'var(--font)',
            fontSize:12, fontWeight:500, padding:10,
            cursor: sending ? 'not-allowed' : 'pointer',
            transition:'all 0.2s'
          }}
        >
          {sending ? '📨 Sending...' : 'Send Exemption Request to Faculty →'}
        </button>
      </div>

      <ExemptionList exemptions={exemptions} />
    </>
  )
}

const inputStyle = {
  width: '100%',
  background: 'var(--surface2)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  color: 'var(--text)',
  fontFamily: 'var(--font)',
  fontSize: 11,
  padding: '8px 10px',
  outline: 'none',
}