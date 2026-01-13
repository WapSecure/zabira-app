"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserIcon, GreyCheckIcon, RedInfoIcon } from "@/components/ui/icons2";
import {
  CalenderIcon,
  GreenCheckIcon,
  DownArrowIcon,
} from "@/components/ui/icons";
import { ButtonCheckIcon } from "@/components/ui/icons";

interface PersonalInfoFormData {
  username: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
}

export default function PersonalInfoForm({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [dateValue, setDateValue] = useState("");
  const dateInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    watch,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm<PersonalInfoFormData>({
    mode: "onChange",
  });

  const username = watch("username", "");
  const firstName = watch("firstName", "");
  const lastName = watch("lastName", "");

  const isUsernameValid =
    username.length >= 3 && /^[a-zA-Z0-9]+$/.test(username);
  const isFirstNameValid = firstName.length >= 2;
  const isLastNameValid = lastName.length >= 2;

  const onSubmit = (data: PersonalInfoFormData) => {
    onComplete();
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDateValue(value);
    setValue("dateOfBirth", value, { shouldValidate: true });
  };

  const formatDateForDisplay = (value: string) => {
    if (!value) return "";
    const [year, month, day] = value.split("-");
    return `${day}/${month}/${year}`;
  };

  const displayDate = formatDateForDisplay(dateValue);

  const openDatePicker = () => {
    if (dateInputRef.current) {
      dateInputRef.current.showPicker();
    }
  };

  return (
    <div className="h-full flex flex-col">
      <h3 className="text-xl font-semibold mb-2">
        Update personal information
      </h3>
      <p className="text-neutral-300 mb-6">
        Add your personal information to begin transacting.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
        <div className="space-y-4 flex-1 overflow-y-auto pr-1">
          {/* Username */}
          <div>
            <Label
              htmlFor="username"
              className="text-sm font-medium mb-2 block"
            >
              Username
            </Label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <UserIcon
                  className={`w-5 h-5 ${
                    username && !errors.username
                      ? "text-[#0044EE]"
                      : "text-[#819099]"
                  }`}
                />
              </div>
              <Input
                id="username"
                placeholder="Choose a username"
                className="pl-10"
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 3,
                    message: "Username must be at least 3 characters",
                  },
                  pattern: {
                    value: /^[a-zA-Z0-9]+$/,
                    message: "Username must contain only letters and numbers",
                  },
                })}
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              {isUsernameValid ? (
                <GreenCheckIcon className="w-4 h-4 text-accent" />
              ) : (
                <GreyCheckIcon className="w-4 h-4 text-neutral-300" />
              )}
              <span className="text-xs text-neutral-300">
                Username must contain letter and number
              </span>
            </div>
            {errors.username && (
              <div className="flex items-start gap-2 mt-1">
                <RedInfoIcon className="w-4 h-4 text-error mt-0.5" />
                <p className="text-error text-sm">{errors.username.message}</p>
              </div>
            )}
          </div>

          {/* First Name */}
          <div>
            <Label
              htmlFor="firstName"
              className="text-sm font-medium mb-2 block"
            >
              Firstname
            </Label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <UserIcon
                  className={`w-5 h-5 ${
                    firstName && !errors.firstName
                      ? "text-[#0044EE]"
                      : "text-[#819099]"
                  }`}
                />
              </div>
              <Input
                id="firstName"
                placeholder="Enter firstname"
                className="pl-10"
                {...register("firstName", {
                  required: "First name is required",
                  minLength: {
                    value: 2,
                    message: "First name must be at least 2 characters",
                  },
                })}
              />
            </div>
            {errors.firstName && (
              <div className="flex items-start gap-2 mt-1">
                <RedInfoIcon className="w-4 h-4 text-error mt-0.5" />
                <p className="text-error text-sm">{errors.firstName.message}</p>
              </div>
            )}
          </div>

          {/* Last Name */}
          <div>
            <Label
              htmlFor="lastName"
              className="text-sm font-medium mb-2 block"
            >
              Lastname
            </Label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <UserIcon
                  className={`w-5 h-5 ${
                    lastName && !errors.lastName
                      ? "text-[#0044EE]"
                      : "text-[#819099]"
                  }`}
                />
              </div>
              <Input
                id="lastName"
                placeholder="Enter lastname"
                className="pl-10"
                {...register("lastName", {
                  required: "Last name is required",
                  minLength: {
                    value: 2,
                    message: "Last name must be at least 2 characters",
                  },
                })}
              />
            </div>
            {errors.lastName && (
              <div className="flex items-start gap-2 mt-1">
                <RedInfoIcon className="w-4 h-4 text-error mt-0.5" />
                <p className="text-error text-sm">{errors.lastName.message}</p>
              </div>
            )}
          </div>

          {/* Date of Birth */}
          <div>
            <Label
              htmlFor="dateOfBirth"
              className="text-sm font-medium mb-2 block"
            >
              Date of Birth (Optional)
            </Label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                <CalenderIcon
                  className={`w-5 h-5 ${
                    displayDate ? "text-[#0044EE]" : "text-[#819099]"
                  }`}
                />
                <span
                  className={`text-sm ${
                    displayDate ? "text-[#0044EE]" : "text-neutral-500"
                  }`}
                >
                  {displayDate || "Choose date of birth"}
                </span>
              </div>

              <input
                ref={dateInputRef}
                type="date"
                id="dateOfBirth"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={handleDateChange}
                value={dateValue}
              />

              <div
                className="w-full h-10 rounded-md border border-neutral-200 bg-white"
                onClick={openDatePicker}
              />

              {displayDate && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <DownArrowIcon className="w-4 h-4 text-neutral-300" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E1E1E2]">
          <Button
            type="submit"
            disabled={!isValid}
            className="w-full flex items-center justify-center gap-2 bg-[#0044EE] hover:bg-[#0044EE]/90"
          >
            <ButtonCheckIcon className="w-5 h-5" />
            Save
          </Button>
        </div>
      </form>
    </div>
  );
}
