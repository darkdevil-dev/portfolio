import React from 'react'
import { cn } from '../../utils'

export function Card({ className, ...props }) {
  return <div data-slot="card" className={cn('ui-card', className)} {...props} />
}
