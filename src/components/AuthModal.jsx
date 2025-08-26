import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { X, Mail, Lock, AlertCircle, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { cn, isValidEmail } from '../lib/utils'
import { Button } from './ui/Button'
import { FormInput } from './ui/FormInput'
import { Modal, ModalHeader, ModalBody, ModalFooter } from './ui/Modal'

const AuthModal = ({ isOpen, onClose }) => {
  const { signIn, signUp } = useAuth()
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const initialFocusRef = useRef(null)

  // Reset form when opening/closing or switching modes
  useEffect(() => {
    if (isOpen) {
      setErrors({})
    } else {
      // Reset form when closed
      setEmail('')
      setPassword('')
      setErrors({})
    }
  }, [isOpen, isSignUp])

  // Focus first input when modal opens
  useEffect(() => {
    if (isOpen && initialFocusRef.current) {
      setTimeout(() => {
        initialFocusRef.current.focus()
      }, 100)
    }
  }, [isOpen])

  const validateForm = () => {
    const newErrors = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (isSignUp && password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)

    try {
      if (isSignUp) {
        await signUp(email, password)
        toast.success('Account created successfully!')
      } else {
        await signIn(email, password)
        toast.success('Signed in successfully!')
      }
      onClose()
    } catch (error) {
      const errorMessage = error.message || 'An error occurred'
      toast.error(errorMessage)
      
      // Set field-specific errors if we can identify them
      if (errorMessage.toLowerCase().includes('email')) {
        setErrors(prev => ({ ...prev, email: errorMessage }))
      } else if (errorMessage.toLowerCase().includes('password')) {
        setErrors(prev => ({ ...prev, password: errorMessage }))
      }
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = () => {
    setIsSignUp(!isSignUp)
    setErrors({})
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      title={isSignUp ? 'Create Account' : 'Sign In'}
      size="md"
    >
      <ModalBody>
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormInput
            ref={initialFocusRef}
            type="email"
            label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail className="w-4 h-4" />}
            error={errors.email}
            required
            fullWidth
            disabled={loading}
            placeholder="you@example.com"
            aria-invalid={errors.email ? "true" : "false"}
          />

          <FormInput
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock className="w-4 h-4" />}
            error={errors.password}
            required
            fullWidth
            disabled={loading}
            placeholder={isSignUp ? "Create a secure password" : "Enter your password"}
            helperText={isSignUp ? "Must be at least 8 characters" : null}
            aria-invalid={errors.password ? "true" : "false"}
          />

          {Object.keys(errors).length > 0 && (
            <div className="rounded-md bg-red-50 p-3 animate-fade-in">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    Please fix the following errors:
                  </h3>
                  <div className="mt-2 text-sm text-red-700">
                    <ul className="list-disc space-y-1 pl-5">
                      {Object.values(errors).map((error, index) => (
                        <li key={index}>{error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            isLoading={loading}
            loadingText={isSignUp ? "Creating account..." : "Signing in..."}
            width="full"
            size="lg"
            className="mt-6"
          >
            {isSignUp ? 'Create Account' : 'Sign In'}
          </Button>
        </form>
      </ModalBody>
      
      <ModalFooter className="flex justify-center bg-transparent border-t border-border">
        <button
          onClick={toggleMode}
          className="text-primary hover:text-primary/80 hover:underline text-sm font-medium py-2 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
          type="button"
          disabled={loading}
        >
          {isSignUp 
            ? 'Already have an account? Sign in' 
            : "Don't have an account? Sign up"
          }
        </button>
      </ModalFooter>
    </Modal>
  )
}

export default AuthModal
