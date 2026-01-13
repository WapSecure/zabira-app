"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icons";
import { ArrowUpRight, ArrowDownRight, ArrowRightLeft } from "lucide-react";
import CurrencySelector from "@/components/ui/CurrencySelector";

const EXCHANGE_RATES = {
  "USD-NGN": 1500,
  "USD-GHC": 12.5,
  "USD-KES": 160,
  "NGN-USD": 0.00067,
  "GHC-USD": 0.08,
  "KES-USD": 0.00625,
};

export default function TotalBalanceCard() {
  const [showBalance, setShowBalance] = useState(true);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [baseAmount] = useState(10254.02);

  const convertAmount = (amount: number, from: string, to: string) => {
    if (from === to) return amount;
    const rateKey = `${from}-${to}` as keyof typeof EXCHANGE_RATES;
    return EXCHANGE_RATES[rateKey] ? amount * EXCHANGE_RATES[rateKey] : amount;
  };

  const currentAmount = showBalance
    ? convertAmount(baseAmount, "USD", selectedCurrency).toFixed(2)
    : "•••••••";

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-[#EBF0FF] rounded-lg border border-neutral-200 p-6 shadow-sm">
        <div className="flex-1">
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-[#1A1A1AB2]">
                  Total Balance
                </h3>
                <button onClick={() => setShowBalance(!showBalance)}>
                  {showBalance ? (
                    <EyeIcon className="w-5 h-5 text-[#1A1A1A5C]" />
                  ) : (
                    <EyeOffIcon className="w-5 h-5 text-[#1A1A1A5C]" />
                  )}
                </button>
              </div>
              {showBalance ? (
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-[#1A1A1A]">
                    {currentAmount}
                  </span>
                  <span className="bg-[#D6E2FF] p-1 border border-[#ADC5FF] rounded-lg text-sm font-medium h-fit text-[#0044EE]">
                    {selectedCurrency}
                  </span>
                </div>
              ) : (
                <div className="text-3xl font-bold">•••••••</div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-[#D6E2FF] rounded-lg p-2">
          <CurrencySelector
            selectedCurrency={selectedCurrency}
            onCurrencyChange={setSelectedCurrency}
          />
        </div>
      </div>
      <div className="flex gap-3 text-[#1A1A1A]">
        <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#FCFCFC] border border-[#E1E1E2] rounded-lg hover:bg-neutral-50 transition-colors">
          <ArrowUpRight className="w-5 h-5" />
          <span className="font-medium">Withdraw</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#FCFCFC] border border-[#E1E1E2] rounded-lg hover:bg-neutral-50 transition-colors">
          <ArrowDownRight className="w-5 h-5" />
          <span className="font-medium">Deposit</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#FCFCFC] border border-[#E1E1E2] rounded-lg hover:bg-neutral-50 transition-colors">
          <ArrowRightLeft className="w-5 h-5" />
          <span className="font-medium">Swap</span>
        </button>
      </div>
    </div>
  );
}
