import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import NDPRBadge from "@/components/shared/NDPRBadge";
import { SuccessIcon } from "../ui/icons";

interface OTPSuccessProps {
  email: string;
  onComplete: () => void;
}

export default function OTPSuccess({ email, onComplete }: OTPSuccessProps) {
  const maskedEmail = email.replace(
    /(.{1,3})(.*)(@.*)/,
    (match, start, middle, end) => `${start}${"*".repeat(middle.length)}${end}`
  );

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardContent className="p-8 text-center flex flex-col items-center">
          <SuccessIcon className="w-16 h-16 text-accent mb-4" />
          <h2 className="text-2xl font-bold mb-2">Email Verified!</h2>
          <p className="text-neutral-300 mb-6">
            Your email has been verified successfully.
          </p>
          <Button
            onClick={onComplete}
            className="w-full flex items-center justify-center gap-2"
          >
            Done
          </Button>
        </CardContent>
      </Card>

      <NDPRBadge className="mt-8" />
    </div>
  );
}
