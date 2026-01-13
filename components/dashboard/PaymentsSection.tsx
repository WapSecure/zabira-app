"use client";

import {
  GiftcardIcon,
  CryptoIcon,
  PayBillsIcon,
  PayLinkIcon,
  RatesIcon,
  BettingIcon,
} from "@/components/ui/icons";
import { LightingIcon } from "@/components/ui/icons2";

const PAYMENTS = [
  {
    icon: GiftcardIcon,
    title: "Giftcard",
    subtitle: "Trade giftcards easily and fast.",
  },
  {
    icon: CryptoIcon,
    title: "Crypto",
    subtitle: "Quickly trade cryptocurrencies",
  },
  {
    icon: PayBillsIcon,
    title: "Pay Bills",
    subtitle: "Airtime, data, cable, betting, electricity.",
  },
  {
    icon: PayLinkIcon,
    title: "Pay Link",
    subtitle: "Get paid in seconds with payment links.",
  },
  {
    icon: RatesIcon,
    title: "Rates",
    subtitle: "Check current rates in realtime.",
  },
  {
    icon: BettingIcon,
    title: "Betting",
    subtitle: "Fund betting accounts fast.",
  },
];

export default function PaymentsSection() {
  return (
    <div className="mt-6 md:mt-8 bg-white rounded-lg md:rounded-xl p-4 md:p-6">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <LightingIcon className="w-5 h-5 text-[#1A1A1A5C]" />
        <h3 className="text-lg md:text-xl font-semibold text-[#1A1A1A]">
          Start Making Payments
        </h3>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
        {PAYMENTS.map((payment) => {
          const Icon = payment.icon;
          return (
            <button
              key={payment.title}
              className="bg-[#FCFCFC] rounded-lg border border-[#E1E1E2] p-3 md:p-4 text-center hover:bg-white transition-colors"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 mx-auto mb-2 md:mb-3 flex items-center justify-center">
                <Icon className="w-6 h-6 md:w-8 md:h-8 text-neutral-300" />
              </div>
              <h4 className="font-medium text-xs md:text-sm mb-1">
                {payment.title}
              </h4>
              <p className="text-xs text-neutral-300 hidden md:block">
                {payment.subtitle}
              </p>
              <p className="text-xs text-neutral-300 md:hidden">
                {payment.subtitle.split(" ").slice(0, 3).join(" ")}...
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
