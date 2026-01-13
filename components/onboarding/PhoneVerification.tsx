"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { phoneSchema, type PhoneFormData } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RedInfoIcon } from "@/components/ui/icons2";
import {
  WhatsappIcon,
  TextMessageIcon,
  ButtonCheckIcon,
} from "@/components/ui/icons";
import OTPVerification from "./OTPVerification";

export default function PhoneVerification({
  onComplete,
  onBack,
}: {
  onComplete: () => void;
  onBack: () => void;
}) {
  const [verificationMethod, setVerificationMethod] = useState<
    "whatsapp" | "sms"
  >("sms");
  const [showOTP, setShowOTP] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    mode: "onChange",
    defaultValues: {
      phoneNumber: "",
      countryCode: "+234",
    },
  });

  const onSubmit = (data: PhoneFormData) => {
    const fullPhoneNumber = `${data.countryCode}${data.phoneNumber}`;
    setPhoneNumber(fullPhoneNumber);
    setShowOTP(true);
  };

  if (showOTP) {
    return (
      <OTPVerification
        phoneNumber={phoneNumber}
        method={verificationMethod}
        onComplete={onComplete}
        onBack={() => setShowOTP(false)}
      />
    );
  }

  return (
    <div className="h-full flex flex-col">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-neutral-300 hover:text-primary mb-6"
      >
        ← Back
      </button>

      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-2">Verify phone number</h3>
        <p className="text-neutral-300 mb-6">
          Please enter a phone number where you would like to receive the
          verification code
        </p>

        {/* Verification Method */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setVerificationMethod("whatsapp")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full border transition-colors
              ${
                verificationMethod === "whatsapp"
                  ? "bg-[#0044EE] border-[#0044EE] text-white"
                  : "bg-[#FCFCFC] border-[#E1E1E2] text-[#1A1A1A]"
              }`}
          >
            <WhatsappIcon
              className="w-5 h-5"
              fill={verificationMethod === "whatsapp" ? "white" : "#1A1A1A"}
            />
            WhatsApp
          </button>
          <button
            onClick={() => setVerificationMethod("sms")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full border transition-colors
              ${
                verificationMethod === "sms"
                  ? "bg-[#0044EE] border-[#0044EE] text-white"
                  : "bg-[#FCFCFC] border-[#E1E1E2] text-[#1A1A1A]"
              }`}
          >
            <TextMessageIcon
              className="w-5 h-5"
              fill={verificationMethod === "sms" ? "white" : "#52525B"}
            />
            Text Message
          </button>
        </div>

        {/* Phone Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Label htmlFor="phone" className="text-sm font-medium mb-2 block">
            Phone Number
          </Label>
          <div className="flex gap-2 mb-4">
            <div className="flex items-center gap-2 px-3 bg-neutral-100 rounded-md">
              <span className="text-lg">🇳🇬</span>
              <select
                className="bg-transparent outline-none"
                {...register("countryCode")}
                defaultValue="+234"
              >
                <option value="+234">+234</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+33">+33</option>
              </select>
            </div>
            <Input
              id="phone"
              type="tel"
              placeholder="Enter phone number"
              className="flex-1"
              {...register("phoneNumber")}
            />
          </div>

          {errors.phoneNumber && (
            <div className="flex items-start gap-2 mb-4">
              <RedInfoIcon className="w-4 h-4 text-error mt-0.5" />
              <p className="text-error text-sm">{errors.phoneNumber.message}</p>
            </div>
          )}
          {errors.countryCode && (
            <div className="flex items-start gap-2 mb-4">
              <RedInfoIcon className="w-4 h-4 text-error mt-0.5" />
              <p className="text-error text-sm">{errors.countryCode.message}</p>
            </div>
          )}

          <div className="mt-auto pt-6">
            <Button
              type="submit"
              disabled={!isValid}
              className="w-full flex items-center justify-center gap-2 bg-[#0044EE] hover:bg-[#0044EE]/90"
            >
              <ButtonCheckIcon className="w-5 h-5" />
              Verify
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
