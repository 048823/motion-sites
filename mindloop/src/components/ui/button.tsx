import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'default' | 'glass'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

const variantClasses: Record<ButtonVariant, string> = {
  default:
    'bg-foreground text-background hover:opacity-90',
  glass: 'liquid-glass text-foreground hover:opacity-90',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium text-sm transition-opacity disabled:pointer-events-none disabled:opacity-50',
          variantClasses[variant],
          className,
        )}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export const MotionButton = motion.create(Button)
