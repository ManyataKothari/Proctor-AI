import { useState } from 'react'
import Header from './components/layout/Header'
import NavTabs from './components/layout/NavTabs'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './components/dashboard/MonthlyBreakdown'
import AIAnalysis from './components/analysis/AIAnalysis'
import Simulator from './components/simulator/Simulator'
import ExemptionForm from './components/exemption/ExemptionForm'
import ChatPage from './components/chat/ChatPage'
import WarningModal from './components/ui/WarningModal'

const TABS = ['Dashboard', 'AI Analysis', 'Simulator', 'Exemptions', 'Ask Proctor AI']

export default function App() {
  const [activeTab, setActiveTab]     = useState('Dashboard')
  const [showWarning, setShowWarning] = useState(false)

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh', overflow:'hidden' }}>
      <Header />
      <NavTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />
      <div style={{ display:'flex', flex:1, overflow:'hidden' }}>
        <Sidebar />
        <main style={{ flex:1, overflowY:'auto', padding:16, display:'flex', flexDirection:'column', gap:14 }}>
          {activeTab === 'Dashboard'      && <Dashboard />}
          {activeTab === 'AI Analysis'    && <AIAnalysis />}
          {activeTab === 'Simulator'      && <Simulator onWarn={() => setShowWarning(true)} />}
          {activeTab === 'Exemptions'     && <ExemptionForm />}
          {activeTab === 'Ask Proctor AI' && <ChatPage />}
        </main>
      </div>
      <WarningModal show={showWarning} onClose={() => setShowWarning(false)} />
    </div>
  )
}