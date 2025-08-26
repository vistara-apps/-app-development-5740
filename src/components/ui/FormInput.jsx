import React, { forwardRef } from 'react'
import { cn } from '../../lib/utils'

const FormInput = forwardRef(({
  className,
  type = "text",
  label,
  error,
  helperText,
  icon,
  required = false,
  disabled = false,
  fullWidth = false,
  ...props
}, ref) => {
  const id = props.id || `input-${Math.random().toString(36).substring(2, 9)}`
  
  return (
    <div className={cn("flex flex-col space-y-2", fullWidth && "w-full", className)}>
      {label && (
        <label 
          htmlFor={id} 
          className={cn(
            "block text-sm font-medium text-text",
            disabled && "opacity-50"
          )}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className={cn("relative", fullWidth && "w-full")}>
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text/50">
            {icon}
          </div>
        )}
        
        <input
          ref={ref}
          id={id}
          type={type}
          className={cn(
            "w-full px-3 py-2 border border-border rounded-md transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary",
            "disabled:opacity-50 disabled:bg-muted/50 disabled:cursor-not-allowed",
            error && "border-red-500 focus:ring-red-500/20 focus:border-red-500",
            icon && "pl-10",
            fullWidth && "w-full"
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          disabled={disabled}
          required={required}
          {...props}
        />
      </div>
      
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-500">
          {error}
        </p>
      )}
      
      {helperText && !error && (
        <p id={`${id}-helper`} className="text-xs text-text/60">
          {helperText}
        </p>
      )}
    </div>
  )
})

FormInput.displayName = "FormInput"

export { FormInput }

