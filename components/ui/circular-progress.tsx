interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
  progressColor?: string;
}

export default function CircularProgress({
  value,
  max = 100,
  size = 40,
  strokeWidth = 4,
  showValue = true,
  progressColor = "#299BFF",
}: CircularProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          className="fill-none stroke-neutral-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="fill-none transition-all duration-300"
          style={{ stroke: progressColor }}
          strokeLinecap="round"
        />
      </svg>
      {showValue && (
        <div className="absolute text-sm font-medium">
          {value}/{max}
        </div>
      )}
    </div>
  );
}
