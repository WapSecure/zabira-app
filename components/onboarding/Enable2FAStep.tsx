import { AuthIcon } from "@/components/ui/icons2";
import { ButtonCheckIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Enable2FAStepProps {
  onComplete: () => void;
}

export default function Enable2FAStep({ onComplete }: Enable2FAStepProps) {
  const [method, setMethod] = useState<"app" | "sms" | "email">("app");

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
          <AuthIcon className="w-5 h-5 text-red-600" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Enable 2FA</h3>
          <p className="text-neutral-300">Takes about 2 minutes</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <p className="text-neutral-300">
          Add an extra layer of security to your account. Choose your preferred
          2FA method:
        </p>

        <div className="space-y-3">
          <button
            onClick={() => setMethod("app")}
            className={`w-full p-4 rounded-lg border transition-colors ${
              method === "app"
                ? "border-accent2 bg-accent2/5"
                : "border-neutral-200 hover:bg-neutral-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg ${
                  method === "app"
                    ? "bg-accent2 text-white"
                    : "bg-neutral-100 text-neutral-300"
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="text-left">
                <h4 className="font-medium">Authentication App</h4>
                <p className="text-sm text-neutral-300">
                  Use Google Authenticator or similar
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setMethod("sms")}
            className={`w-full p-4 rounded-lg border transition-colors ${
              method === "sms"
                ? "border-accent2 bg-accent2/5"
                : "border-neutral-200 hover:bg-neutral-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg ${
                  method === "sms"
                    ? "bg-accent2 text-white"
                    : "bg-neutral-100 text-neutral-300"
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </div>
              <div className="text-left">
                <h4 className="font-medium">SMS Verification</h4>
                <p className="text-sm text-neutral-300">
                  Receive codes via text message
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setMethod("email")}
            className={`w-full p-4 rounded-lg border transition-colors ${
              method === "email"
                ? "border-accent2 bg-accent2/5"
                : "border-neutral-200 hover:bg-neutral-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg ${
                  method === "email"
                    ? "bg-accent2 text-white"
                    : "bg-neutral-100 text-neutral-300"
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="text-left">
                <h4 className="font-medium">Email Verification</h4>
                <p className="text-sm text-neutral-300">
                  Receive codes via email
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      <Button
        onClick={onComplete}
        className="w-full flex items-center justify-center gap-2"
      >
        <ButtonCheckIcon className="w-5 h-5" />
        Enable 2FA
      </Button>
    </div>
  );
}
