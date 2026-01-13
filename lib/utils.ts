import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

export function maskEmail(email: string): string {
  const [localPart, domain] = email.split('@')
  if (localPart.length <= 3) return email
  
  const maskedLocal = localPart.slice(0, 3) + '*'.repeat(localPart.length - 3)
  return `${maskedLocal}@${domain}`
}

export function maskPhoneNumber(phone: string): string {
  return phone.replace(/(\d{3})\d+(\d{3})/, '$1****$2')
}