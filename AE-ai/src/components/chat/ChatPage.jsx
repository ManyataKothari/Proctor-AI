import { useState, useRef, useEffect } from 'react'

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'ai',
    text: 'Hello Freya! I am your Proctor AI assistant at Atlas Skilltech University 👋\n\nI can see your current attendance:\n• January: 90% (65/72) ✅\n• February: 72% (55/76) ⚠\n• March: 62% (36/58) ongoing 🔴\n• Overall: 75.7%\n\nYou are very close to the 75% minimum threshold. Ask me anything about your attendance or exemptions!',
    time: 'Just now'
  }
]

const QUICK_CHIPS = [
  'How many lectures can I still miss?',
  'What if I attend all remaining March lectures?',
  'Give me a recovery plan to reach 80%',
  'How do I apply for a medical exemption?',
  'Will I be debarred from exams?',
  'What is the exemption policy?',
]

function getResponse(msg) {
  const l = msg.toLowerCase()
  if (l.includes('miss') || l.includes('skip') || l.includes('safe'))
    return 'Based on Jan-Feb official data (81.1%), you could miss around 8 more. But including March at 75.7%, you can only safely miss about 3 more lectures before dropping below 75%.\n\nTreat every remaining lecture as mandatory this month, Freya! 📚'
  if (l.includes('march') || l.includes('remaining') || l.includes('attend all'))
    return 'If you attend all remaining March lectures (around 10 estimated), your overall attendance would rise to approximately 77.2% — a comfortable buffer above 75%.\n\nPlease make March count, Freya! 💪'
  if (l.includes('recover') || l.includes('80') || l.includes('plan') || l.includes('improve'))
    return 'Recovery plan to reach 80%, Freya:\n\n1. Attend the next 12 consecutive lectures\n2. Miss max 1 lecture per week\n3. File exemption within 24hrs if unavoidable\n4. Target 85%+ in April for safety\n\nYou started strong in January — you can get back there! 🎯'
  if (l.includes('exempt') || l.includes('apply') || l.includes('medical') || l.includes('file'))
    return 'To apply for exemption, Freya:\n\n1. Go to the Exemptions tab\n2. Select type — Medical, Event, Emergency, Academic or Family\n3. Enter faculty email\n4. Write a specific genuine reason\n5. Attach supporting documents\n\nYou have 2 exemptions remaining this semester. Use them wisely! 📋'
  if (l.includes('debar') || l.includes('fail') || l.includes('exam') || l.includes('kicked'))
    return 'Currently your overall attendance is 75.7% — just 0.7% above the minimum. You are NOT debarred yet but very close.\n\nIf you miss 4 more lectures without exemption, you could drop below 75% and risk being debarred. Please act now, Freya! 🚨'
  if (l.includes('policy') || l.includes('rule') || l.includes('minimum'))
    return 'Atlas Skilltech University attendance policy:\n\n• Minimum 75% required to sit for exams\n• Below 75% means possible debarment\n• Max 3 exemptions per semester\n• Valid reasons: Medical, Events, Emergency, Academic, Family\n\nYou have 1 exemption used and 2 remaining. 📜'
  if (l.includes('hello') || l.includes('hi') || l.includes('hey'))
    return 'Hello Freya! 😊 Great to see you. Your attendance needs some attention right now — overall at 75.7% including March. How can I help you today?'
  if (l.includes('thank'))
    return 'You are welcome, Freya! 😊 Remember — consistency is key. Keep attending and you will be just fine. All the best! 🎓'
  if (l.includes('january') || l.includes('jan'))
    return 'January was your best month, Freya! You scored 90% (65 out of 72 lectures). That is the standard you need to get back to. What happened in February and March? Let us work on fixing that! 💪'
  if (l.includes('february') || l.includes('feb'))
    return 'February was a concerning month — you dropped to 72% (55 out of 76 lectures). That is an 18 point drop from January. This downward trend continued into March. Time to reverse it, Freya! 📉'
  return 'Based on your current data, Freya:\n\n• Official Jan-Feb: 81.1% ✅\n• With March: 75.7% ⚠\n• Safe misses left: ~3\n• Trend: Declining\n\nUse the Simulator tab for calculations or ask me anything specific about your attendance! 😊'
}

function getTime() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}

export default function ChatPage() {
  const [messages, setMessages]  = useState(INITIAL_MESSAGES)
  const [input, setInput]        = useState('')
  const [typing, setTyping]      = useState(false)
  const [chipsVisible, setChips] = useState(true)
  const bottomRef                = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  function sendMessage(text) {
    const msg = text || input.trim()
    if (!msg || typing) return

    setInput('')
    setChips(false)

    setMessages(prev => [...prev, {
      id: Date.now(),
      role: 'user',
      text: msg,
      time: getTime()
    }])

    setTyping(true)

    setTimeout(function() {
      setTyping(false)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'ai',
        text: getResponse(msg),
        time: getTime()
      }])
    }, 1200)
  }

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 13,
      padding: '14px 16px',
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 140px)'
    }}>

      {/* Header */}
      <div style={{
        fontSize: 11,
        fontWeight: 600,
        color: 'var(--muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }}>
        💬 Ask Proctor AI
        <span style={{
          fontSize: 9,
          fontWeight: 500,
          color: 'var(--green)',
          background: 'rgba(34,197,94,0.1)',
          border: '1px solid rgba(34,197,94,0.2)',
          borderRadius: 10,
          padding: '2px 8px',
          textTransform: 'none'
        }}>
          ● Online
        </span>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        paddingBottom: 8
      }}>
        {messages.map(function(msg) {
          return <Message key={msg.id} msg={msg} />
        })}

        {/* Typing indicator */}
        {typing && (
          <div style={{ display: 'flex', gap: 7, alignItems: 'flex-start' }}>
            <Avatar role="ai" />
            <div style={{
              background: 'var(--surface2)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              padding: '10px 14px'
            }}>
              <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--muted)', animation: 'bounce 1.2s infinite 0s' }} />
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--muted)', animation: 'bounce 1.2s infinite 0.2s' }} />
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--muted)', animation: 'bounce 1.2s infinite 0.4s' }} />
              </div>
            </div>
          </div>
        )}

        {/* Quick chips */}
        {chipsVisible && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
            {QUICK_CHIPS.map(function(chip) {
              return (
                <div
                  key={chip}
                  onClick={function() { sendMessage(chip) }}
                  style={{
                    background: 'var(--surface2)',
                    border: '1px solid var(--border)',
                    borderRadius: 16,
                    padding: '5px 12px',
                    fontSize: 11,
                    color: 'var(--muted)',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                  onMouseEnter={function(e) {
                    e.currentTarget.style.borderColor = 'var(--accent)'
                    e.currentTarget.style.color = 'var(--accent)'
                  }}
                  onMouseLeave={function(e) {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--muted)'
                  }}
                >
                  {chip}
                </div>
              )
            })}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div style={{
        display: 'flex',
        gap: 8,
        background: 'var(--surface2)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        padding: '8px 12px',
        alignItems: 'center',
        marginTop: 12,
        flexShrink: 0
      }}>
        <input
          value={input}
          onChange={function(e) { setInput(e.target.value) }}
          onKeyDown={function(e) { if (e.key === 'Enter') { sendMessage() } }}
          placeholder="Ask about your attendance, exemptions, predictions..."
          style={{
            flex: 1,
            background: 'none',
            border: 'none',
            outline: 'none',
            color: 'var(--text)',
            fontFamily: 'var(--font)',
            fontSize: 12
          }}
        />
        <button
          onClick={function() { sendMessage() }}
          disabled={typing}
          style={{
            background: typing
              ? 'var(--surface)'
              : 'linear-gradient(135deg, var(--accent), var(--accent2))',
            border: 'none',
            borderRadius: 8,
            width: 30,
            height: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: typing ? 'not-allowed' : 'pointer',
            flexShrink: 0,
            transition: 'all 0.2s'
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  )
}

function Message(props) {
  const msg = props.msg
  const isUser = msg.role === 'user'
  return (
    <div style={{
      display: 'flex',
      gap: 7,
      alignItems: 'flex-start',
      flexDirection: isUser ? 'row-reverse' : 'row'
    }}>
      <Avatar role={msg.role} />
      <div style={{ maxWidth: '80%' }}>
        <div style={{
          background: isUser ? 'rgba(79,142,247,0.1)' : 'var(--surface2)',
          border: '1px solid ' + (isUser ? 'rgba(79,142,247,0.2)' : 'var(--border)'),
          borderRadius: 10,
          padding: '9px 12px',
          fontSize: 12,
          lineHeight: 1.7,
          whiteSpace: 'pre-line'
        }}>
          {msg.text}
        </div>
        <div style={{
          fontSize: 9,
          color: 'var(--muted)',
          marginTop: 2,
          textAlign: isUser ? 'right' : 'left'
        }}>
          {msg.time}
        </div>
      </div>
    </div>
  )
}

function Avatar(props) {
  const isAI = props.role === 'ai'
  return (
    <div style={{
      width: 26,
      height: 26,
      borderRadius: '50%',
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 10,
      fontWeight: 600,
      background: isAI
        ? 'linear-gradient(135deg, var(--accent), var(--accent2))'
        : 'var(--surface2)',
      color: isAI ? '#fff' : 'var(--text)',
      border: isAI ? 'none' : '1px solid var(--border)'
    }}>
      {isAI ? 'PA' : 'FS'}
    </div>
  )
}