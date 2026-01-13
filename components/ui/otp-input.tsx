'use client'

import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface OTPInputProps {
  length?: number
  onChange?: (otp: string) => void
  className?: string
}

export default function OTPInput({
  length = 6,
  onChange,
  className,
}: OTPInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''))
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)

    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus()
    }

    if (onChange) {
      onChange(newOtp.join(''))
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, length)
    if (!/^\d+$/.test(pastedData)) return
    
    const newOtp = [...otp]
    pastedData.split('').forEach((char, index) => {
      if (index < length) newOtp[index] = char
    })
    setOtp(newOtp)
    
    const lastIndex = Math.min(pastedData.length - 1, length - 1)
    inputsRef.current[lastIndex]?.focus()

    if (onChange) {
      onChange(newOtp.join(''))
    }
  }

  useEffect(() => {
    inputsRef.current = inputsRef.current.slice(0, length)
  }, [length])

  return (
    <div className={cn('flex gap-2 justify-center', className)}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={el => { inputsRef.current[index] = el }}
          type="text"
          inputMode="numeric"
          pattern="\d*"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={index === 0 ? handlePaste : undefined}
          className="w-12 h-12 text-center text-xl font-semibold rounded-md border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
        />
      ))}
    </div>
  )
}