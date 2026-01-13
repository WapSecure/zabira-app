import * as React from 'react'
import { cn } from '@/lib/utils'

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  showValue?: boolean
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, max = 100, showValue = false, ...props }, ref) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100))

    return (
      <div className="space-y-2">
        {showValue && (
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{value}/{max}</span>
          </div>
        )}
        <div
          ref={ref}
          className={cn(
            'h-2 w-full overflow-hidden rounded-full bg-neutral-200',
            className
          )}
          {...props}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    )
  }
)
Progress.displayName = 'Progress'

export { Progress }