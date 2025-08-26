import React, { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  closeOnOverlayClick = true,
  showCloseButton = true,
  className,
  ...props
}) => {
  const modalRef = useRef(null)
  
  // Handle ESC key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'auto'
    }
  }, [isOpen, onClose])
  
  // Handle focus trap
  useEffect(() => {
    if (!isOpen) return
    
    const modalElement = modalRef.current
    const focusableElements = modalElement.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    
    if (focusableElements.length === 0) return
    
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]
    
    const handleTabKey = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault()
          lastElement.focus()
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault()
          firstElement.focus()
        }
      }
    }
    
    firstElement.focus()
    modalElement.addEventListener('keydown', handleTabKey)
    
    return () => {
      modalElement.removeEventListener('keydown', handleTabKey)
    }
  }, [isOpen])
  
  if (!isOpen) return null
  
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
    "4xl": "max-w-4xl",
    "5xl": "max-w-5xl",
    full: "max-w-full mx-4"
  }
  
  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose()
    }
  }
  
  return createPortal(
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleOverlayClick}
      aria-modal="true"
      role="dialog"
      aria-labelledby={title ? "modal-title" : undefined}
    >
      <div 
        ref={modalRef}
        className={cn(
          "bg-surface rounded-lg shadow-lg w-full overflow-hidden",
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {title && (
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 id="modal-title" className="text-lg font-semibold text-text">{title}</h2>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="p-1 rounded-md text-text/50 hover:text-text hover:bg-muted transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}
        
        <div className={cn(!title && showCloseButton && "pt-8")}>
          {!title && showCloseButton && (
            <button
              onClick={onClose}
              className="absolute top-2 right-2 p-1 rounded-md text-text/50 hover:text-text hover:bg-muted transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          
          {children}
        </div>
      </div>
    </div>,
    document.body
  )
}

const ModalHeader = ({ className, ...props }) => (
  <div className={cn("px-6 pt-6", className)} {...props} />
)

const ModalBody = ({ className, ...props }) => (
  <div className={cn("px-6 py-4", className)} {...props} />
)

const ModalFooter = ({ className, ...props }) => (
  <div className={cn("px-6 py-4 bg-muted/30 flex justify-end space-x-2", className)} {...props} />
)

export { Modal, ModalHeader, ModalBody, ModalFooter }

