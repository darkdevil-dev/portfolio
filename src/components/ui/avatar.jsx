import React from 'react'
import * as AvatarPrimitive from '@radix-ui/react-avatar'

export function Avatar({ className, ...props }) {
  return <AvatarPrimitive.Root data-slot="avatar" className={className} {...props} />
}

export function AvatarImage(props) {
  return <AvatarPrimitive.Image data-slot="avatar-image" {...props} />
}

export function AvatarFallback(props) {
  return <AvatarPrimitive.Fallback data-slot="avatar-fallback" {...props} />
}
