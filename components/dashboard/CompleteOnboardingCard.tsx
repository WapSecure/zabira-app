"use client";

import { useAuthStore } from "@/store/auth.store";
import { LightingIcon } from "@/components/ui/icons2";
import { useOnboardingModal } from "@/app/dashboard/layout";
import CircularProgress from "@/components/ui/circular-progress";
import { Button } from "../ui/button";

export default function CompleteOnboardingCard() {
  const { user } = useAuthStore();
  const { openOnboardingModal } = useOnboardingModal();

  if (user?.onboardingCompleted) return null;

  const progress = user?.onboardingStep || 1;
  const totalSteps = 6;

  return (
    <div className="bg-[#D6ECFF] rounded-lg border border-[#A3D4FF] p-6 mb-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-start gap-4">
          <CircularProgress
            value={progress}
            max={totalSteps}
            size={64}
            strokeWidth={6}
            showValue={true}
          />

          <div>
            <div className="flex items-center gap-2 mb-1">
              <LightingIcon className="w-5 h-5 text-[#00298F]" />
              <h3 className="text-xl font-bold text-[#00298F]">
                You're almost done!
              </h3>
            </div>
            <p className="text-neutral-300 text-sm">
              Finish setting up your account to enjoy benefits
            </p>
          </div>
        </div>

        <Button
          onClick={openOnboardingModal}
          className="flex items-center gap-2 px-4 text-white rounded-md font-medium"
        >
          Complete Profile Setup →
        </Button>
      </div>
    </div>
  );
}
