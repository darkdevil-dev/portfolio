import React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../utils'

const badgeVariants = cva('ui-badge', {
  variants: { variant: { default: 'ui-badge-default', secondary: 'ui-badge-secondary' } },
  defaultVariants: { variant: 'default' },
})

export function Badge({ className, variant, ...props }) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}
