"use client";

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
      className={`mt-3 rounded-md border border-solid bg-neutral-100 px-4 py-2 ${
        allValid ? "border-green-500" : "border-red-500"
      }`}
    >
      <p className="mb-2 font-semibold">Yêu cầu mật khẩu</p>
      <ul className="grid grid-cols-1 gap-x-1 gap-y-1 text-sm font-semibold lg:grid-cols-2">
        {rules.map((rule, idx) => (
          <li
            key={idx}
            className={`flex items-center ${
              rule.valid ? "text-green-600" : "text-red-600"
            }`}
          >
            <Dot size={20} />
            <p className="flex-1 text-sm">{rule.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
