import { PaperPlaneIcon } from "@/components/ui/icons2";
import { Button } from "@/components/ui/button";

interface FirstTransactionStepProps {
  onComplete: () => void;
}

export default function FirstTransactionStep({
  onComplete,
}: FirstTransactionStepProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
          <PaperPlaneIcon className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Make your first transaction</h3>
          <p className="text-neutral-300">Takes about 2 minutes</p>
        </div>
      </div>

      <div className="space-y-6 mb-6">
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg p-6 text-white">
          <h4 className="text-lg font-semibold mb-2">
            Get started with ₦500 bonus!
          </h4>
          <p className="opacity-90">
            Make your first transaction and get ₦500 credited to your account
            instantly.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#FCFCFC] border border-[#E1E1E2] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">💰</div>
            <h5 className="font-medium mb-1">Deposit Funds</h5>
            <p className="text-xs text-neutral-300">Add money to your wallet</p>
          </div>

          <div className="bg-[#FCFCFC] border border-[#E1E1E2] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">🔄</div>
            <h5 className="font-medium mb-1">Trade Assets</h5>
            <p className="text-xs text-neutral-300">
              Buy/sell crypto or giftcards
            </p>
          </div>

          <div className="bg-[#FCFCFC] border border-[#E1E1E2] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">📱</div>
            <h5 className="font-medium mb-1">Pay Bills</h5>
            <p className="text-xs text-neutral-300">
              Airtime, data, electricity
            </p>
          </div>

          <div className="bg-[#FCFCFC] border border-[#E1E1E2] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">🎁</div>
            <h5 className="font-medium mb-1">Giftcards</h5>
            <p className="text-xs text-neutral-300">
              Trade giftcards instantly
            </p>
          </div>
        </div>
      </div>

      <Button onClick={onComplete} className="w-full">
        Start Trading
      </Button>
    </div>
  );
}
