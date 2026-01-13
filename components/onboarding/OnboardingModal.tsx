"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuthStore } from "@/store/auth.store";
import PhoneVerification from "./PhoneVerification";
import PersonalInfoForm from "./PersonalInfoForm";
import KYCUpgradeStep from "./KYCUpgradeStep";
import Enable2FAStep from "./Enable2FAStep";
import FirstTransactionStep from "./FirstTransactionStep";
import SuccessScreen from "@/components/shared/SuccessScreen";
import { CloseIcon, RightArrowIcon } from "@/components/ui/icons";
import CircularProgress from "@/components/ui/circular-progress";
import {
  VerifyMailIcon,
  VerifyPhoneIcon,
  PersonalInfoIcon,
  UpgradeIcon,
  AuthIcon,
  PaperPlaneIcon,
  StepperCheckIcon,
} from "@/components/ui/icons2";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

const getSteps = (userOnboardingStep: number) => [
  {
    id: 1,
    title: "Verify your email",
    subtitle: "Takes about 2 minutes",
    icon: VerifyMailIcon,
    completed: true,
  },
  {
    id: 2,
    title: "Verify phone number",
    subtitle: "Takes about 2 minutes",
    icon: VerifyPhoneIcon,
    completed: userOnboardingStep >= 2,
  },
  {
    id: 3,
    title: "Update personal information",
    subtitle: "Takes about 2 minutes",
    icon: PersonalInfoIcon,
    completed: userOnboardingStep >= 3,
  },
  {
    id: 4,
    title: "Upgrade KYC",
    subtitle: "Takes about 2 minutes",
    icon: UpgradeIcon,
    completed: userOnboardingStep >= 4,
  },
  {
    id: 5,
    title: "Enable 2FA",
    subtitle: "Takes about 2 minutes",
    icon: AuthIcon,
    completed: userOnboardingStep >= 5,
  },
  {
    id: 6,
    title: "Make your first transaction",
    subtitle: "Takes about 2 minutes",
    icon: PaperPlaneIcon,
    completed: userOnboardingStep >= 6,
  },
];

export default function OnboardingModal({
  isOpen,
  onClose,
}: OnboardingModalProps) {
  const { user, completeOnboardingStep, markOnboardingComplete } =
    useAuthStore();

  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successConfig, setSuccessConfig] = useState({
    title: "",
    description: "",
  });

  const STEPS = getSteps(user?.onboardingStep || 0);

  const completedSteps = STEPS.filter((step) => step.completed).length;
  const totalSteps = STEPS.length;

  useEffect(() => {
    if (isOpen) {
      setActiveStep(null);
      setShowSuccess(false);
    }
  }, [isOpen]);

  const handleStepClick = (stepId: number) => {
    if (stepId > 1) {
      setActiveStep(stepId);
    }
  };

  const handleCompleteStep = (stepId: number) => {
    completeOnboardingStep(stepId);

    const step = STEPS.find((s) => s.id === stepId);
    if (step) {
      setSuccessConfig({
        title: `${step.title} Completed!`,
        description: `Your ${step.title.toLowerCase()} has been completed successfully.`,
      });
      setShowSuccess(true);
    }
  };

  const handleSuccessComplete = () => {
    setShowSuccess(false);

    const allCompleted = STEPS.every((step) => step.completed || step.id === 1);
    if (allCompleted) {
      markOnboardingComplete();
      onClose();
    } else {
      setActiveStep(null);
    }
  };

  const renderStepContent = () => {
    if (showSuccess) {
      return (
        <SuccessScreen
          title={successConfig.title}
          description={successConfig.description}
          onComplete={handleSuccessComplete}
        />
      );
    }

    if (activeStep !== null) {
      switch (activeStep) {
        case 2:
          return (
            <PhoneVerification
              onComplete={() => handleCompleteStep(2)}
              onBack={() => setActiveStep(null)}
            />
          );
        case 3:
          return <PersonalInfoForm onComplete={() => handleCompleteStep(3)} />;
        case 4:
          return <KYCUpgradeStep onComplete={() => handleCompleteStep(4)} />;
        case 5:
          return <Enable2FAStep onComplete={() => handleCompleteStep(5)} />;
        case 6:
          return (
            <FirstTransactionStep onComplete={() => handleCompleteStep(6)} />
          );
        default:
          return renderStepperOverview();
      }
    }

    return renderStepperOverview();
  };

  const renderStepperOverview = () => {
    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-semibold mb-2">Welcome to Zabira 👋</h2>
            <p className="text-neutral-300 text-sm">
              Complete your account setup in a few easy steps
            </p>
          </div>
          <CircularProgress
            value={completedSteps}
            max={totalSteps}
            size={64}
            strokeWidth={6}
            showValue={true}
            progressColor="#299BFF"
          />
        </div>

        <div className="space-y-3 flex-1 overflow-y-auto pr-2">
          {STEPS.map((step) => (
            <button
              key={step.id}
              onClick={() => handleStepClick(step.id)}
              className={`w-full flex items-center p-4 rounded-xl transition-all gap-3
                ${
                  step.completed
                    ? "bg-accent2/5 border border-accent2/20"
                    : step.id === 1
                    ? "bg-neutral-50 border border-[#E1E1E2] cursor-default"
                    : "border border-[#E1E1E2] hover:bg-neutral-50"
                }`}
              disabled={step.id === 1}
            >
              <step.icon
                className={`w-6 h-6 ${
                  step.completed ? "text-accent2" : "text-neutral-300"
                }`}
              />

              <div className="flex-1 text-left">
                <h3 className="font-semibold text-sm">{step.title}</h3>
                <p className="text-xs text-neutral-300">{step.subtitle}</p>
              </div>

              {step.completed ? (
                <StepperCheckIcon className="w-5 h-5 text-accent2" />
              ) : (
                step.id > 1 && (
                  <RightArrowIcon className="w-5 h-5 text-neutral-300" />
                )
              )}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogOverlay className="bg-black/50 backdrop-blur-sm" />
      <DialogContent className="w-[95vw] max-w-[440px] p-4 md:p-8 rounded-xl border border-[#E1E1E2] shadow-lg">
        <DialogTitle className="sr-only">Complete Your Onboarding</DialogTitle>

        <button
          onClick={onClose}
          className="absolute -right-2 -top-12 md:-right-3 md:-top-14 p-2 bg-white rounded-full shadow-lg hover:bg-neutral-50 z-50"
        >
          <CloseIcon />
        </button>

        <div className="h-[70vh] md:h-[500px] max-h-[600px]">
          {renderStepContent()}
        </div>
      </DialogContent>
    </Dialog>
  );
}
