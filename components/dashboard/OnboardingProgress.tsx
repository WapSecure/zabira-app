'use client'

import { useAuthStore } from '@/store/auth.store'
import { ArrowRight } from 'lucide-react'

export default function OnboardingProgress() {
  const { user } = useAuthStore()
  
  if (user?.onboardingCompleted) return null

  return (
    <div className="bg-blue-50 rounded-lg border border-blue-100 p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          {/* Circular Progress */}
          <div className="relative w-16 h-16">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="white"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#299BFF"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="283"
                strokeDashoffset={283 - (283 * 4) / 5}
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-semibold text-primary">4/5</span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-1">You're almost done!</h3>
            <p className="text-neutral-300">
              Finish setting up your account to enjoy benefits
            </p>
          </div>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md font-medium hover:bg-primary/90">
          Complete Profile Setup
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}