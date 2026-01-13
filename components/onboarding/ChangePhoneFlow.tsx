"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ButtonCheckIcon } from "@/components/ui/icons";
import { RedInfoIcon } from "@/components/ui/icons2";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { phoneSchema, type PhoneFormData } from "@/lib/validation";

interface ChangePhoneFlowProps {
  currentPhone: string;
  onPhoneChanged: (phone: string) => void;
  onCancel: () => void;
}

export default function ChangePhoneFlow({
  currentPhone,
  onPhoneChanged,
  onCancel,
}: ChangePhoneFlowProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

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

  const onSubmit = async (data: PhoneFormData) => {
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const fullPhone = `${data.countryCode}${data.phoneNumber}`;
      onPhoneChanged(fullPhone);

      toast({
        title: "Phone number changed successfully!",
        description: "Verification code has been resent to your new number",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to change phone number. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <button
        onClick={onCancel}
        className="flex items-center gap-2 text-neutral-300 hover:text-primary mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <h3 className="text-xl font-semibold mb-2">Change phone number</h3>
      <p className="text-neutral-300 mb-6">
        Please enter a phone number where you would like to receive the
        verification code
      </p>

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

        <Button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="w-full flex items-center justify-center gap-2"
        >
          <ButtonCheckIcon className="w-5 h-5" />
          {isSubmitting ? "Changing..." : "Change Phone Number"}
        </Button>
      </form>
    </div>
  );
}
