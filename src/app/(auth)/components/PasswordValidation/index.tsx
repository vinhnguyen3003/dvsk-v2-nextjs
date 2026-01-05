"use client";

import { cn } from "@/utils";
import { Dot } from "lucide-react";

interface PasswordRule {
  regex: RegExp;
  valid: boolean;
  message: string;
}

interface PasswordRulesProps {
  rules: PasswordRule[];
}

export const PasswordValidation = (props: PasswordRulesProps) => {
  const { rules } = props;
  const allValid = rules.every((rule) => rule.valid);

  return (
    <div
      className={cn(
        "mt-3 rounded-md border border-solid px-3 py-2",
        allValid ? "border-green-500" : "border-red-500",
      )}
    >
      <p className="mb-2 text-xs font-medium">Yêu cầu mật khẩu</p>

      <ul className="grid grid-cols-1 gap-x-1 gap-y-2 text-sm font-semibold lg:grid-cols-2">
        {rules.map((rule, idx) => (
          <li
            key={idx}
            className={`flex ${rule.valid ? "text-green-600" : "text-red-600"}`}
          >
            <Dot size={14} />
            <p className="flex-1 text-xs">{rule.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
