"use client";

import TotalBalanceCard from "@/components/dashboard/TotalBalanceCard";
import TopTradedCard from "@/components/dashboard/TopTradedCard";
import CompleteOnboardingCard from "@/components/dashboard/CompleteOnboardingCard";
import PaymentsSection from "@/components/dashboard/PaymentsSection";
import SliderBanner from "@/components/dashboard/SliderBanner";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import MerchantCard from "@/components/dashboard/MerchantCard";
import ReferEarnCard from "@/components/dashboard/ReferEarnCard";
import { useAuthStore } from "@/store/auth.store";
import { LightingIcon } from "@/components/ui/icons2";

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="bg-white grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 rounded-lg md:rounded-xl p-4 md:p-6">
        <TotalBalanceCard />
        <TopTradedCard />
      </div>

      {user && !user.onboardingCompleted && <CompleteOnboardingCard />}

      <PaymentsSection />
      <SliderBanner />
      <RecentTransactions />

      <div className="bg-white rounded-lg md:rounded-xl border border-neutral-200 shadow-sm p-4 md:p-6">
        <div className="flex items-center gap-2 mb-4 md:mb-6">
          <LightingIcon className="w-5 h-5 text-[#1A1A1A5C]" />
          <h3 className="text-base md:text-lg font-semibold text-[#1A1A1A]">
            Do more on Zabira!
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <MerchantCard />
          <ReferEarnCard />
        </div>
      </div>
    </div>
  );
}
