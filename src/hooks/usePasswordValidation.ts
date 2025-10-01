"use client";

import { useMemo } from "react";

import {
  passwordLengthRegex,
  passwordLowercaseRegex,
  passwordNumberRegex,
  passwordSpecialCharRegex,
  passwordUppercaseRegex,
} from "@/utils/regex";

export const usePasswordValidation = (password: string) => {
  const passwordValidation = useMemo(
    () => [
      {
        regex: passwordLengthRegex,
        valid: password ? passwordLengthRegex.test(password) : false,
        message: "Password must be 8-16 characters",
      },
      {
        regex: passwordUppercaseRegex,
        valid: password ? passwordUppercaseRegex.test(password) : false,
        message: "Password must have at least one uppercase",
      },
      {
        regex: passwordLowercaseRegex,
        valid: password ? passwordLowercaseRegex.test(password) : false,
        message: "Password must have at least one lowercase",
      },
      {
        regex: passwordNumberRegex,
        valid: password ? passwordNumberRegex.test(password) : false,
        message: "Password must have at least one number",
      },
      {
        regex: passwordSpecialCharRegex,
        valid: password ? passwordSpecialCharRegex.test(password) : false,
        message: "Password must have at least one special character",
      },
    ],
    [password],
  );

  const isPasswordValid = useMemo(() => {
    return passwordValidation.every((v) => v.valid);
  }, [passwordValidation]);

  const getInvalidRules = () => {
    return passwordValidation.filter((v) => !v.valid).map((v) => v.message);
  };

  return {
    passwordValidation,
    isPasswordValid,
    getInvalidRules,
  };
};
