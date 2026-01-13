interface PasswordStrengthBarProps {
    password: string
  }
  
  export default function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
    const getStrength = (pass: string) => {
      let score = 0
      if (pass.length >= 8) score++
      if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score++
      if (/[0-9]/.test(pass)) score++
      if (/[!@#$%^&*()_+{}]/.test(pass)) score++
      return score
    }
  
    const strength = getStrength(password)
    const strengthLabels = ['Weak', 'Average', 'Good', 'Strong']
    const strengthColors = [
      'bg-error',
      'bg-warning',
      'bg-accent',
      'bg-accent'
    ]
  
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Strength</span>
          <span className="text-sm font-medium">
            {strengthLabels[strength - 1] || 'None'}
          </span>
        </div>
        <div className="flex gap-1">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className={`h-2 flex-1 rounded-full transition-all ${
                index < strength
                  ? strengthColors[index]
                  : 'bg-neutral-200'
              }`}
            />
          ))}
        </div>
      </div>
    )
  }