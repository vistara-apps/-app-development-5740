import React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const cardVariants = cva(
  "bg-surface rounded-lg overflow-hidden",
  {
    variants: {
      variant: {
        default: "shadow-card",
        bordered: "border border-border",
        flat: "",
        elevated: "shadow-lg",
      },
      padding: {
        none: "",
        sm: "p-3",
        md: "p-4",
        lg: "p-6",
        xl: "p-8",
      },
      radius: {
        default: "rounded-lg",
        sm: "rounded-md",
        lg: "rounded-xl",
        full: "rounded-3xl",
      },
      hover: {
        none: "",
        shadow: "transition-shadow hover:shadow-lg",
        scale: "transition-transform hover:scale-[1.02]",
        border: "transition-colors hover:border-primary/50",
      }
    },
    defaultVariants: {
      variant: "default",
      padding: "lg",
      radius: "default",
      hover: "none",
    },
  }
)

const Card = React.forwardRef(({ 
  className, 
  variant, 
  padding, 
  radius,
  hover,
  children,
  ...props 
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding, radius, hover, className }))}
      {...props}
    >
      {children}
    </div>
  )
})
Card.displayName = "Card"

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-text/60", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, cardVariants }

