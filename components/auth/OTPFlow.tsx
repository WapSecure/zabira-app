"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ButtonCheckIcon, ChangeIcon } from "@/components/ui/icons";
import ChangeEmailFlow from "./ChangeEmailFlow";
import OTPSuccess from "./OTPSuccess";
import NDPRBadge from "@/components/shared/NDPRBadge";

interface OTPFlowProps {
  email: string;
  onBack: () => void;
}

type OTPStep = "enter-code" | "change-email" | "success";

export default function OTPFlow({ email, onBack }: OTPFlowProps) {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [timeLeft, setTimeLeft] = useState(299);
  const [isResendEnabled, setIsResendEnabled] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [currentStep, setCurrentStep] = useState<OTPStep>("enter-code");
  const [userEmail, setUserEmail] = useState(email);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const { toast } = useToast();
  const router = useRouter();
  const { login } = useAuthStore();

  const maskedEmail = userEmail.replace(
    /(.{1,3})(.*)(@.*)/,
    (match, start, middle, end) => `${start}${"*".repeat(middle.length)}${end}`
  );

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsResendEnabled(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    setOtp(newOtp);

    const lastIndex = Math.min(pastedData.length - 1, 5);
    inputsRef.current[lastIndex]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setTimeLeft(299);
    setIsResendEnabled(false);
    setOtp(Array(6).fill(""));
    inputsRef.current[0]?.focus();

    toast({
      title: "Code resent",
      description: "New verification code sent to your email",
    });
  };

  const handleVerify = async () => {
    setIsVerifying(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      await login(userEmail, "password");

      setCurrentStep("success");

      toast({
        title: "Email verified!",
        description: "Your account has been successfully verified",
      });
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

  const handleEmailChange = (newEmail: string) => {
    setUserEmail(newEmail);
    setCurrentStep("enter-code");
    setOtp(Array(6).fill(""));
    setTimeLeft(299);
    setIsResendEnabled(false);

    toast({
      title: "Email updated",
      description: `Verification code sent to ${newEmail}`,
    });
  };

  const handleComplete = () => {
    router.push("/dashboard");
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  const renderStep = () => {
    switch (currentStep) {
      case "change-email":
        return (
          <ChangeEmailFlow
            currentEmail={userEmail}
            onEmailChanged={handleEmailChange}
            onCancel={() => setCurrentStep("enter-code")}
          />
        );

      case "success":
        return <OTPSuccess email={userEmail} onComplete={handleComplete} />;

      case "enter-code":
      default:
        return (
          <>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-neutral-300 hover:text-primary mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            <Card>
              <CardHeader className="text-left">
                <CardTitle>Check your email</CardTitle>
                <CardDescription className="text-[#1A1A1AB2] text-base">
                  Hello Boss, please enter the 6 digit code that was sent to{" "}
                  <span className="text-accent2">{maskedEmail}</span>
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <label className="font-semibold text[#1A1A1A]">
                      Enter Code
                    </label>
                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(otp.join(""))
                      }
                      className="text-sm font-medium hover:underline flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#F4F4F5]"
                    >
                      <Copy className="w-4 h-4" />
                      Paste Code
                    </button>
                  </div>

                  <div className="flex justify-between gap-2 mb-2">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => {
                          inputsRef.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        pattern="\d*"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={index === 0 ? handlePaste : undefined}
                        className="w-14 h-14 text-center text-2xl font-semibold rounded-md 
                                 border border-neutral-200 focus:border-accent2 
                                 focus:ring-2 focus:ring-accent2/20 outline-none"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-start mb-8">
                  <button
                    onClick={() => setCurrentStep("change-email")}
                    className="text-sm font-medium flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#FCFCFC] border border-[#E1E1E2] hover:bg-neutral-50"
                  >
                    <ChangeIcon className="w-4 h-4" />
                    Change Email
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

                <Button
                  onClick={handleVerify}
                  disabled={!isOtpComplete || isVerifying}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <ButtonCheckIcon className="w-5 h-5" />
                  {isVerifying ? "Verifying..." : "Verify"}
                </Button>
              </CardContent>
            </Card>

            <NDPRBadge className="mt-8" />
          </>
        );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md">{renderStep()}</div>
    </div>
  );
}
