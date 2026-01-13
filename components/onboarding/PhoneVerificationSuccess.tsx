import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PhoneVerificationSuccessProps {
  onComplete: () => void
}

export default function PhoneVerificationSuccess({ onComplete }: PhoneVerificationSuccessProps) {
  return (
    <div className="text-center p-6">
      <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
      <h3 className="text-xl font-semibold mb-2">Phone Number Added!</h3>
      <p className="text-neutral-300 mb-6">
        Your phone number has been added successfully.
      </p>
      <Button onClick={onComplete} className="w-full">
        Done
      </Button>
    </div>
  )
}