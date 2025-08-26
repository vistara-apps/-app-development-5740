import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { AppProvider } from './contexts/AppContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import PaperAnalysisPage from './pages/PaperAnalysisPage'
import PricingPage from './pages/PricingPage'
import { Toaster } from 'sonner'

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/paper/:paperId" element={<PaperAnalysisPage />} />
              <Route path="/pricing" element={<PricingPage />} />
            </Routes>
          </Layout>
          <Toaster position="top-right" />
        </AppProvider>
      </AuthProvider>
    </Router>
  )
}

export default App