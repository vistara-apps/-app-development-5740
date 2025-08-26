import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate auth check for demo
    const mockUser = localStorage.getItem('demo-user')
    if (mockUser) {
      setUser(JSON.parse(mockUser))
    }
    setLoading(false)
  }, [])

  const signUp = async (email, password) => {
    try {
      const userData = {
        id: Date.now().toString(),
        email,
        subscriptionTier: 'free',
        createdAt: new Date().toISOString()
      }
      localStorage.setItem('demo-user', JSON.stringify(userData))
      setUser(userData)
      return { data: { user: userData }, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const signIn = async (email, password) => {
    try {
      const userData = {
        id: Date.now().toString(),
        email,
        subscriptionTier: 'free',
        createdAt: new Date().toISOString()
      }
      localStorage.setItem('demo-user', JSON.stringify(userData))
      setUser(userData)
      return { data: { user: userData }, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const signOut = async () => {
    try {
      localStorage.removeItem('demo-user')
      setUser(null)
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}