import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  icon?: React.ReactNode;
  showBorderContainer?: boolean;
  iconClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      error,
      icon,
      iconClassName,
      showBorderContainer = false,
      ...props
    },
    ref
  ) => {
    if (showBorderContainer) {
      return (
        <div
          className={cn("border border-neutral-200 rounded-md p-4", className)}
        >
          {props.children}
        </div>
      );
    }

    return (
      <div className="relative">
        {icon && (
          <div
            className={cn(
              "absolute left-3 top-1/2 transform -translate-y-1/2",
              iconClassName
            )}
          >
            {icon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            "flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50",
            icon && "pl-10",
            error && "border-error focus-visible:ring-error/20",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="text-sm text-error mt-1">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
