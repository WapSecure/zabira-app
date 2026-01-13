'use client'

import { Toaster as SonnerToaster } from 'sonner'

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      toastOptions={{
        classNames: {
          toast: 'group toast group-[.toaster]:bg-white group-[.toaster]:text-primary group-[.toaster]:border-neutral-200',
          description: 'group-[.toast]:text-neutral-300',
          actionButton: 'group-[.toast]:bg-primary group-[.toast]:text-white',
          cancelButton: 'group-[.toast]:bg-neutral-100 group-[.toast]:text-primary',
        },
      }}
    />
  )
}
