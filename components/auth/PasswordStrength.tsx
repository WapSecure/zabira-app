import { GreenCheckIcon, RedCheckIcon } from "@/components/ui/icons";

interface PasswordStrengthProps {
  password: string;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const getStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[!@#$%^&*()_+{}]/.test(pass)) score++;
    return score;
  };

  const strength = getStrength(password);
  const strengthLabels = ["Weak", "Average", "Good", "Strong"];

  const criteria = [
    { label: "Must be at least 8 characters", met: password.length >= 8 },
    {
      label: "Capital letters and lower case, e.g. A and a",
      met: /[A-Z]/.test(password) && /[a-z]/.test(password),
    },
    { label: "Numbers, e.g. 1234567890", met: /[0-9]/.test(password) },
  ];

  return (
    <div className="space-y-3 mt-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          Strength: {strengthLabels[strength - 1] || "None"}
        </span>
        <div className="flex space-x-1">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-8 rounded-full ${
                i < strength
                  ? i === 0
                    ? "bg-error"
                    : i === 1
                    ? "bg-warning"
                    : i === 2
                    ? "bg-accent"
                    : "bg-accent"
                  : "bg-neutral-200"
              }`}
            />
          ))}
        </div>
      </div>
      <ul className="space-y-2">
        {criteria.map((criterion, index) => (
          <li key={index} className="flex items-center gap-3 text-sm">
            {criterion.met ? (
              <GreenCheckIcon className="h-4 w-4 shrink-0" />
            ) : (
              <RedCheckIcon className="h-4 w-4 shrink-0" />
            )}

            <span className={criterion.met ? "text-neutral-300" : "text-error"}>
              {criterion.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
