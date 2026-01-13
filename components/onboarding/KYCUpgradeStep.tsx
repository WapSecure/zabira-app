import { UpgradeIcon } from "@/components/ui/icons2";
import { Button } from "@/components/ui/button";

interface KYCUpgradeStepProps {
  onComplete: () => void;
}

export default function KYCUpgradeStep({ onComplete }: KYCUpgradeStepProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
          <UpgradeIcon className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Upgrade KYC</h3>
          <p className="text-neutral-300">Takes about 2 minutes</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="p-4 bg-[#FCFCFC] border border-[#E1E1E2] rounded-lg">
          <h4 className="font-medium mb-2">Why upgrade KYC?</h4>
          <ul className="text-sm text-neutral-300 space-y-1">
            <li>• Higher transaction limits</li>
            <li>• Access to exclusive features</li>
            <li>• Enhanced security</li>
            <li>• Faster withdrawals</li>
          </ul>
        </div>

        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
          <h4 className="font-medium mb-2">Required Documents</h4>
          <ul className="text-sm text-neutral-300 space-y-1">
            <li>• Government-issued ID</li>
            <li>• Proof of address</li>
            <li>• Selfie with ID</li>
          </ul>
        </div>
      </div>

      <Button onClick={onComplete} className="w-full">
        Start KYC Verification
      </Button>
    </div>
  );
}
