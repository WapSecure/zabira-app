"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpFormData } from "@/lib/validation";
import AuthLayout from "@/components/auth/AuthLayout";
import PasswordStrength from "@/components/auth/PasswordStrength";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MailIcon,
  LockIcon,
  CommunityIcon,
  BlueCheckIcon,
  EmptyCheckIcon,
  GoogleIcon,
  AppleLogoIcon,
  ButtonCheckIcon,
  EyeIcon,
} from "@/components/ui/icons";
import { EyeDisabledIcon } from "@/components/ui/icons2";
import { useToast } from "@/hooks/use-toast";
import OTPFlow from "@/components/auth/OTPFlow";
import NDPRBadge from "@/components/shared/NDPRBadge";

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState<"signup" | "otp" | "success">(
    "signup"
  );
  const [userEmail, setUserEmail] = useState("");
  const [emailValid, setEmailValid] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);
  const [referralCodeValid, setReferralCodeValid] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    setValue,
    formState: { errors, isValid, isSubmitting, touchedFields },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
    defaultValues: {
      acceptTerms: false,
    },
  });

  const password = watch("password", "");
  const email = watch("email", "");
  const referralCode = watch("referralCode", "");
  const acceptTerms = watch("acceptTerms", false);

  useEffect(() => {
    const checkEmail = async () => {
      if (email) {
        const result = await trigger("email");
        setEmailValid(result);
      } else {
        setEmailValid(false);
      }
    };
    checkEmail();
  }, [email, trigger]);

  useEffect(() => {
    const checkPassword = async () => {
      if (password) {
        const result = await trigger("password");
        setPasswordValid(result);
      } else {
        setPasswordValid(false);
      }
    };
    checkPassword();
  }, [password, trigger]);

  useEffect(() => {
    const checkReferralCode = async () => {
      if (referralCode) {
        const result = await trigger("referralCode");
        setReferralCodeValid(result);
      } else {
        setReferralCodeValid(true);
      }
    };
    checkReferralCode();
  }, [referralCode, trigger]);

  useEffect(() => {
    if (touchedFields.acceptTerms) {
      trigger("acceptTerms");
    }
  }, [acceptTerms, trigger, touchedFields.acceptTerms]);

  const handleTermsClick = () => {
    const newValue = !acceptTerms;
    setValue("acceptTerms", newValue, {
      shouldValidate: true,
      shouldTouch: true,
    });
  };

  const isFormValid = () => {
    return emailValid && passwordValid && referralCodeValid && acceptTerms;
  };

  const onSubmit = async (data: SignUpFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setUserEmail(data.email);
      setCurrentStep("otp");

      toast({
        title: "Account created successfully!",
        description: "Verification code sent to your email",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create account. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (currentStep === "otp") {
    return (
      <AuthLayout>
        <OTPFlow email={userEmail} onBack={() => setCurrentStep("signup")} />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="max-w-md mx-auto mt-4 px-2 sm:px-4">
        <Card>
          <CardHeader className="text-left px-4 sm:px-6">
            <CardTitle className="text-lg sm:text-xl md:text-2xl font-bold">
              Create an account in 2 minutes!
            </CardTitle>

            <div className="mt-4 mb-4 sm:mb-6">
              <div
                className="relative h-16 sm:h-20 w-full rounded-xl overflow-hidden flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #5B129F 0%, #9234EA 50%, #521D84 100%)",
                }}
              >
                <p className="text-white text-sm sm:text-lg font-semibold px-4 text-center sm:text-left">
                  Speed UP Your Crypto, Gift Card & Bill Payments
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-4 sm:px-6">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 sm:space-y-6"
            >
              <div>
                <Label
                  htmlFor="email"
                  className="text-sm font-medium mb-2 block"
                >
                  Email
                </Label>
                <div className="relative">
                  <MailIcon
                    stroke={emailValid ? "#0044EE" : "#819099"}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                  />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Type your email"
                    className="w-full pl-10 pr-3 py-2.5 bg-transparent placeholder:text-neutral-300"
                    error={errors.email?.message}
                    {...register("email", {
                      onChange: () => {
                        trigger("email");
                      },
                    })}
                  />
                </div>
              </div>

              <div>
                <Label
                  htmlFor="password"
                  className="text-sm font-medium mb-2 block"
                >
                  Password
                </Label>
                <div className="relative">
                  <LockIcon
                    stroke={passwordValid ? "#0044EE" : "#819099"}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                  />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 bg-transparent placeholder:text-neutral-300"
                    error={errors.password?.message}
                    {...register("password", {
                      onChange: () => {
                        trigger("password");
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeDisabledIcon className="w-5 h-5 text-neutral-300" />
                    ) : (
                      <EyeIcon className="w-5 h-5 text-neutral-300" />
                    )}
                  </button>
                </div>
                {password && <PasswordStrength password={password} />}
              </div>

              <div>
                <Label
                  htmlFor="referralCode"
                  className="text-sm font-medium mb-2 block"
                >
                  Referral Code (Optional)
                </Label>
                <div className="relative">
                  <CommunityIcon
                    stroke={referralCodeValid ? "#0044EE" : "#819099"}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                  />
                  <Input
                    id="referralCode"
                    placeholder="Enter referral code"
                    className="w-full pl-10 pr-3 py-2.5 bg-transparent placeholder:text-neutral-300"
                    {...register("referralCode", {
                      onChange: () => trigger("referralCode"),
                    })}
                  />
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <button
                  type="button"
                  onClick={handleTermsClick}
                  className="flex items-center h-5 mt-0.5 focus:outline-none"
                >
                  {acceptTerms ? (
                    <BlueCheckIcon className="w-5 h-5" />
                  ) : (
                    <EmptyCheckIcon className="w-5 h-5" />
                  )}
                </button>
                <input
                  type="checkbox"
                  id="terms"
                  className="sr-only"
                  checked={acceptTerms}
                  {...register("acceptTerms", {
                    onChange: () => trigger("acceptTerms"),
                  })}
                />
                <Label
                  htmlFor="terms"
                  className="font-normal text-neutral-300 cursor-pointer leading-relaxed text-sm sm:text-base"
                  onClick={handleTermsClick}
                >
                  By clicking 'Sign Up', I agree to Zabira's{" "}
                  <a href="#" className="text-accent2 hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-accent2 hover:underline">
                    Privacy Policy
                  </a>
                  .
                </Label>
              </div>
              {errors.acceptTerms && (
                <p className="text-error text-sm">
                  {errors.acceptTerms.message}
                </p>
              )}

              <Button
                type="submit"
                disabled={!isFormValid() || isSubmitting}
                className="w-full flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <ButtonCheckIcon className="w-5 h-5" />
                {isSubmitting ? "Creating Account..." : "Sign Up"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-neutral-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-neutral-300">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="bg-[#FCFCFC] border-[#E1E1E2] hover:bg-neutral-50 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <GoogleIcon className="w-5 h-5" />
                  Google
                </Button>
                <Button
                  type="button"
                  variant="default"
                  className="bg-black text-white hover:bg-black/90 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <AppleLogoIcon className="w-5 h-5" />
                  Apple
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <p className="text-center mt-4 sm:mt-6 text-neutral-300 text-sm sm:text-base">
          Already have an account?{" "}
          <Button
            variant="link"
            className="p-0 h-auto font-medium text-accent2"
          >
            Login
          </Button>
        </p>

        <NDPRBadge className="mt-4" />
      </div>
    </AuthLayout>
  );
}
