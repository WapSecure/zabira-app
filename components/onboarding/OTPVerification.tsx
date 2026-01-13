"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { ButtonCheckIcon } from "@/components/ui/icons";
import OTPInput from "@/components/ui/otp-input";
import ChangePhoneFlow from "./ChangePhoneFlow";
import SuccessScreen from "@/components/shared/SuccessScreen";

interface OTPVerificationProps {
  phoneNumber: string;
  method: "whatsapp" | "sms";
  onComplete: () => void;
  onBack: () => void;
}

export default function OTPVerification({
  phoneNumber,
  method,
  onComplete,
  onBack,
}: OTPVerificationProps) {
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(299);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showChangePhone, setShowChangePhone] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { toast } = useToast();

  const maskedPhone = phoneNumber.replace(/(\d{3})\d+(\d{3})/, "$1****$2");

  const handleVerify = async () => {
    if (otp.length !== 6) {
      toast({
        title: "Invalid code",
        description: "Please enter a 6-digit code",
        variant: "destructive",
      });
      return;
    }

    setIsVerifying(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setShowSuccess(true);
    } catch (error) {
      toast({
        title: "Verification failed",
        description: "Invalid code. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = () => {
    setTimeLeft(299);
    setOtp("");

    toast({
      title: "Code resent",
      description: "New verification code sent to your phone",
    });
  };

  const isOtpComplete = otp.length === 6;

  if (showChangePhone) {
    return (
      <ChangePhoneFlow
        currentPhone={phoneNumber}
        onPhoneChanged={() => {}}
        onCancel={() => setShowChangePhone(false)}
      />
    );
  }

  if (showSuccess) {
    return (
      <SuccessScreen
        title="Phone Number Added!"
        description="Your phone number has been added successfully."
        onComplete={onComplete}
      />
    );
  }

  const isResendEnabled = timeLeft <= 0;

  return (
    <div className="h-full flex flex-col">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-neutral-300 hover:text-primary mb-6"
      >
        ← Back
      </button>

      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-2">Enter verification code</h3>
        <p className="text-neutral-300 mb-6">
          Hello Boss, please enter the 6 digit code that was sent to{" "}
          <span className="text-accent2">{maskedPhone}</span>
        </p>

        <div className="flex justify-between items-center mb-4">
          <label className="text-sm font-medium text-neutral-300">
            Enter Code
          </label>
          <button
            onClick={() => navigator.clipboard.writeText(otp)}
            className="text-sm font-medium hover:underline flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#F4F4F5]"
          >
            <Copy className="w-4 h-4" />
            Paste Code
          </button>
        </div>

        <OTPInput length={6} onChange={setOtp} className="mb-6" />

        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setShowChangePhone(true)}
            className="text-sm font-medium flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#FCFCFC] border border-[#E1E1E2] hover:bg-neutral-50"
          >
            Change Phone Number
          </button>

          {isResendEnabled ? (
            <button
              onClick={handleResend}
              className="text-sm text-accent2 font-medium hover:underline"
            >
              Resend Code
            </button>
          ) : (
            <span className="text-neutral-300 text-sm">
              Resend Code in{" "}
              <span className="text-accent2">
                {Math.floor(timeLeft / 60)}:
                {(timeLeft % 60).toString().padStart(2, "0")}
              </span>
            </span>
          )}
        </div>

        <div className="mt-auto">
          <Button
            onClick={handleVerify}
            disabled={!isOtpComplete || isVerifying}
            className="w-full flex items-center justify-center gap-2"
          >
            <ButtonCheckIcon className="w-5 h-5" />
            {isVerifying ? "Verifying..." : "Verify"}
          </Button>
        </div>
      </div>
    </div>
  );
}
