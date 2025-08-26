import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Microscope, Menu, X, User, LogOut, ChevronDown } from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './ui/Button'
import AuthModal from './AuthModal'

const Header = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  const handleSignOut = async () => {
    try {
      await signOut()
      navigate('/')
      setIsUserMenuOpen(false)
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const NavLink = ({ to, children, className, ...props }) => {
    const isActive = location.pathname === to
    
    return (
      <Link
        to={to}
        className={cn(
          "text-sm font-medium transition-colors hover:text-primary",
          isActive ? "text-primary" : "text-text",
          className
        )}
        {...props}
      >
        {children}
      </Link>
    )
  }

  return (
    <header 
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-shadow duration-200",
        isScrolled ? "bg-surface/95 backdrop-blur-sm shadow-sm" : "bg-surface",
        "border-border"
      )}
    >
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" aria-label="SciReplicate Home">
            <Microscope className="w-8 h-8 text-primary" aria-hidden="true" />
            <span className="text-xl font-bold text-text">SciReplicate</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            <NavLink to="/">Home</NavLink>
            {user && <NavLink to="/dashboard">Dashboard</NavLink>}
            <NavLink to="/pricing">Pricing</NavLink>
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 px-3 py-2 bg-muted rounded-md hover:bg-muted/80 transition-colors"
                  aria-expanded={isUserMenuOpen}
                  aria-haspopup="true"
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                  <span className="text-sm max-w-[150px] truncate">{user.email}</span>
                  <ChevronDown className={cn(
                    "w-4 h-4 transition-transform",
                    isUserMenuOpen && "rotate-180"
                  )} />
                </button>
                
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-lg border border-border overflow-hidden animate-fade-in">
                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        className="block px-4 py-2 text-sm text-text hover:bg-muted transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={handleSignOut}
                        className="block w-full text-left px-4 py-2 text-sm text-text hover:bg-muted transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Button 
                onClick={() => setIsAuthModalOpen(true)}
                size="md"
              >
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-text" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6 text-text" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div 
            id="mobile-menu"
            className="md:hidden py-4 border-t border-border animate-slide-in-down"
          >
            <nav className="space-y-1" aria-label="Mobile Navigation">
              <Link
                to="/"
                className={cn(
                  "block px-4 py-2 rounded-md text-base font-medium transition-colors",
                  location.pathname === "/" ? "bg-primary/10 text-primary" : "text-text hover:bg-muted"
                )}
              >
                Home
              </Link>
              {user && (
                <Link
                  to="/dashboard"
                  className={cn(
                    "block px-4 py-2 rounded-md text-base font-medium transition-colors",
                    location.pathname === "/dashboard" ? "bg-primary/10 text-primary" : "text-text hover:bg-muted"
                  )}
                >
                  Dashboard
                </Link>
              )}
              <Link
                to="/pricing"
                className={cn(
                  "block px-4 py-2 rounded-md text-base font-medium transition-colors",
                  location.pathname === "/pricing" ? "bg-primary/10 text-primary" : "text-text hover:bg-muted"
                )}
              >
                Pricing
              </Link>
              
              <div className="pt-4 mt-4 border-t border-border">
                {user ? (
                  <div className="space-y-1">
                    <div className="px-4 py-2 text-sm text-text/70">
                      Signed in as <span className="font-medium text-text">{user.email}</span>
                    </div>
                    <button
                      onClick={handleSignOut}
                      className="flex w-full items-center px-4 py-2 rounded-md text-base font-medium text-text hover:bg-muted transition-colors"
                    >
                      <LogOut className="w-5 h-5 mr-3 text-text/70" aria-hidden="true" />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="px-4">
                    <Button
                      onClick={() => {
                        setIsAuthModalOpen(true)
                        setIsMenuOpen(false)
                      }}
                      className="w-full justify-center"
                      size="lg"
                    >
                      Sign In
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </header>
  )
}

export default Header
