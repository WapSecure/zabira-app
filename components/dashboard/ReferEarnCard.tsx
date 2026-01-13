"use client";

import { ArrowRight, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { FiatIcon } from "@/components/ui/icons";

export default function ReferEarnCard() {
  const { toast } = useToast();
  const referralCode = "ZABIRA2027";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    toast({
      title: "Copied!",
      description: "Referral code copied to clipboard",
    });
  };

  return (
    <div className="bg-[#EBF0FF] rounded-xl shadow-sm">
      <div className="flex justify-between items-center bg-[#7099FF] rounded-t-xl p-2">
        <div className="flex items-center gap-2 p-2">
          <FiatIcon />
          <div className="flex-1">
            <h4 className="font-bold text-white text-xl">Refer and Earn</h4>
          </div>
        </div>

        <div className="bg-[#1A1A1A1F] p-2 rounded-full">
          <div className="flex justify-between items-center gap-1">
            <code className="text-sm font-semibold text-white">
              Referral Code
            </code>
            <button onClick={handleCopy} className="flex items-center">
              <Copy className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      <p className="text-lg text-[#1A1A1AB2] mb-6 flex-1 px-4 pt-4">
        Invite 10 people and get 100 points to use in amazing rewards! T&C
        Apply.
      </p>

      <div className="px-4">
        <Button className="w-full">
          Invite your friends <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
