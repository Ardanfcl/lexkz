import { useState } from 'react'
import { Sidebar } from './components/Sidebar/Sidebar'
import { ChatScreen } from './components/Chat/ChatScreen'
import { ComplianceScreen } from './components/Compliance/ComplianceScreen'
import { GraphScreen } from './components/Graph/GraphScreen'
import type { Screen } from './types'

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('chat')

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeScreen={activeScreen} onScreenChange={setActiveScreen} />
      <main className="flex-1 flex flex-col overflow-hidden">
        {activeScreen === 'chat' && <ChatScreen />}
        {activeScreen === 'compliance' && <ComplianceScreen />}
        {activeScreen === 'graph' && <GraphScreen />}
      </main>
    </div>
  )
}
