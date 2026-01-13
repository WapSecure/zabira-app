"use client";

import { CalculatorIcon, EarpieceIcon } from "@/components/ui/icons";

interface ActionButtonProps {
  onCheckRates?: () => void;
  onGetHelp?: () => void;
  className?: string;
}

export default function ActionButtonGroup({
  onCheckRates,
  onGetHelp,
  className = "",
}: ActionButtonProps) {
  return (
    <div
      className={`flex rounded-full overflow-hidden border border-[#E1E1E2] ${className}`}
    >
      <button
        onClick={onCheckRates}
        className="flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 bg-white hover:bg-neutral-50 transition-colors border-r border-[#E1E1E2]"
      >
        <CalculatorIcon className="w-4 h-4 md:w-5 md:h-5" />
        <span className="font-medium text-sm md:text-base">Check Rates</span>
      </button>
      <button
        onClick={onGetHelp}
        className="flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 bg-white hover:bg-neutral-50 transition-colors"
      >
        <EarpieceIcon className="w-4 h-4 md:w-5 md:h-5" />
        <span className="font-medium text-sm md:text-base">Get Help</span>
      </button>
    </div>
  );
}
