"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MailIcon, ButtonCheckIcon } from "@/components/ui/icons";

import { ArrowLeft } from "lucide-react";
import NDPRBadge from "../shared/NDPRBadge";

interface ChangeEmailFlowProps {
  currentEmail: string;
  onEmailChanged: (email: string) => void;
  onCancel: () => void;
}

export default function ChangeEmailFlow({
  currentEmail,
  onEmailChanged,
  onCancel,
}: ChangeEmailFlowProps) {
  const [email, setEmail] = useState(currentEmail);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onEmailChanged(email);

      toast({
        title: "Email changed successfully!",
        description: "Verification code has been resent to your new email",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to change email. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <button
        onClick={onCancel}
        className="flex items-center gap-2 text-neutral-300 hover:text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <Card>
        <CardHeader className="text-left">
          <CardTitle className="font-bold text-[#1A1A1A] text-2xl">
            Change email
          </CardTitle>
          <CardDescription className="text-[#1A1A1AB2]">
            Enter the email address where you would like to receive the
            verification code
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <Label
                htmlFor="change-email"
                className="text-sm font-medium mb-2 block"
              >
                Email
              </Label>
              <div className="relative">
                <MailIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 stroke-neutral-300" />
                <Input
                  id="change-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Type your email"
                  className="w-full pl-10 pr-3 py-2.5 bg-transparent placeholder:text-neutral-300"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || !email}
              className="w-full flex items-center justify-center gap-2"
            >
              <ButtonCheckIcon className="w-5 h-5" />
              {isSubmitting ? "Changing..." : "Change Email"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <NDPRBadge className="mt-4" />
    </div>
  );
}
