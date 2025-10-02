import { emailRegex } from "@/utils/regex";
import { useCallback, useState } from "react";

interface EmailValidationResult {
  isValid: boolean;
  error: string | null;
  validate: (email: string) => boolean;
}

export const useEmailValidation = (): EmailValidationResult => {
  const [isValid, setIsValid] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const validate = useCallback((email: string): boolean => {
    if (!email) {
      setIsValid(false);
      setError("Email is required");
      return false;
    }
    if (!emailRegex.test(email)) {
      setIsValid(false);
      setError("Email is not valid");
      return false;
    }
    setIsValid(true);
    setError(null);
    return true;
  }, []);

  return { isValid, error, validate };
};
