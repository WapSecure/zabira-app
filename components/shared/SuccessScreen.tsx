import { Button } from "@/components/ui/button";
import { SuccessIcon } from "../ui/icons";

interface SuccessScreenProps {
  title: string;
  description: string;
  buttonText?: string;
  onComplete: () => void;
}

export default function SuccessScreen({
  title,
  description,
  buttonText = "Done",
  onComplete,
}: SuccessScreenProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center">
      <div className="mb-6">
        <SuccessIcon />
      </div>

      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-neutral-300 mb-6">{description}</p>

      <div className="w-full">
        <Button
          onClick={onComplete}
          className="w-full flex items-center justify-center gap-2"
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
}
