import { StarIcon } from "@/components/ui/icons2";

interface NDPRBadgeProps {
  className?: string;
}

export default function NDPRBadge({ className = "" }: NDPRBadgeProps) {
  return (
    <div
      className={`bg-white rounded-md p-3 flex items-center justify-center gap-2 max-w-[170px] max-h-[28px] mx-auto ${className}`}
    >
      <StarIcon className="w-4 h-4 text-neutral-300" />
      <p className="text-sm text-neutral-300">NDPR Compliant</p>
    </div>
  );
}
