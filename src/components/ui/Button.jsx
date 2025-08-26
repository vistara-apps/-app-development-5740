import React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none relative overflow-hidden",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-sm",
        secondary: "bg-muted text-text hover:bg-muted/80 shadow-sm",
        accent: "bg-accent text-white hover:bg-accent/90 shadow-sm",
        outline: "border border-border bg-surface hover:bg-muted",
        ghost: "hover:bg-muted hover:text-text",
        link: "text-primary underline-offset-4 hover:underline p-0 h-auto",
        destructive: "bg-red-500 text-white hover:bg-red-600 shadow-sm",
      },
      size: {
        xs: "h-8 px-2.5 text-xs",
        sm: "h-9 px-3 py-1.5",
        md: "h-10 px-4 py-2",
        lg: "h-11 px-6 py-2.5",
        xl: "h-12 px-8 py-3 text-base",
        icon: "h-10 w-10 p-2",
        "icon-sm": "h-8 w-8 p-1.5",
      },
      width: {
        auto: "",
        full: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      width: "auto",
    },
  }
)

const Button = React.forwardRef(({ 
  className, 
  variant, 
  size, 
  width,
  asChild = false, 
  isLoading = false,
  loadingText = "Loading...",
  leftIcon = null,
  rightIcon = null,
  ...props 
}, ref) => {
  const Comp = asChild ? Slot : "button"
  
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, width, className }))}
      ref={ref}
      disabled={props.disabled || isLoading}
      aria-disabled={props.disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center bg-inherit">
          <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="ml-2 sr-only">{loadingText}</span>
        </span>
      )}
      <span className={cn("flex items-center justify-center gap-2", isLoading && "invisible")}>
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        {props.children}
        {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
      </span>
    </Comp>
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }
