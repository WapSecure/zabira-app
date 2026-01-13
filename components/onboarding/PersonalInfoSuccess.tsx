import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PersonalInfoSuccessProps {
  onComplete: () => void
}

export default function PersonalInfoSuccess({ onComplete }: PersonalInfoSuccessProps) {
  return (
    <div className="text-center p-6">
      <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
      <h3 className="text-xl font-semibold mb-2">Personal Information Added!</h3>
      <p className="text-neutral-300 mb-6">
        Your personal information has been added successfully.
      </p>
      <Button onClick={onComplete} className="w-full">
        Done
      </Button>
    </div>
  )
}