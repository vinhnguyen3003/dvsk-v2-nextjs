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
        message: "8–16 kí tự",
      },
      {
        regex: passwordUppercaseRegex,
        valid: password ? passwordUppercaseRegex.test(password) : false,
        message: "Ít nhất 1 chữ cái viết hoa (A–Z)",
      },
      {
        regex: passwordLowercaseRegex,
        valid: password ? passwordLowercaseRegex.test(password) : false,
        message: "Ít nhất 1 chữ cái viết thường (a–z)",
      },
      {
        regex: passwordNumberRegex,
        valid: password ? passwordNumberRegex.test(password) : false,
        message: "Ít nhất 1 chữ số (0–9)",
      },
      {
        regex: passwordSpecialCharRegex,
        valid: password ? passwordSpecialCharRegex.test(password) : false,
        message: "Ít nhất 1 ký tự đặc biệt (!@#$%^&*+)",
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
