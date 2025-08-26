import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const Layout = ({ children }) => {
  const location = useLocation()
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])
  
  // Handle skip to content functionality
  const handleSkipToContent = () => {
    const mainContent = document.getElementById('main-content')
    if (mainContent) {
      mainContent.focus()
      mainContent.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {/* Skip to content link - hidden visually but accessible to screen readers */}
      <a 
        href="#main-content" 
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-md"
      >
        Skip to content
      </a>
      
      <Header />
      
      <main 
        id="main-content" 
        className="flex-1 outline-none" 
        tabIndex="-1"
        aria-label="Main content"
      >
        {children}
      </main>
      
      <Footer />
    </div>
  )
}

export default Layout
