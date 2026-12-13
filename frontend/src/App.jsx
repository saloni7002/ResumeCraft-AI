import { useState } from 'react'
import MainLayout from './layouts/MainLayout'
import LandingPage from './pages/LandingPage'
import AiEnhancerPage from './pages/AiEnhancerPage'

/**
 * Root App component.
 * Manages which sidebar section is active and renders the corresponding page.
 */
function App() {
  const [activeNav, setActiveNav] = useState('overview')

  return (
    <MainLayout activeNav={activeNav} onSelectNav={setActiveNav}>
      {activeNav === 'enhancer' ? (
        <AiEnhancerPage onBackToOverview={() => setActiveNav('overview')} />
      ) : (
        <LandingPage activeNav={activeNav} onSelectNav={setActiveNav} />
      )}
    </MainLayout>
  )
}

export default App
