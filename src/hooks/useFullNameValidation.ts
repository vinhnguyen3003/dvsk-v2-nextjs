import { useCallback, useState } from "react";

interface FullNameValidationResult {
  isValid: boolean;
  error: string | null;
  validate: (fullName: string) => boolean;
}

export const useFullNameValidation = (): FullNameValidationResult => {
  const [isValid, setIsValid] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const validate = useCallback((fullName: string): boolean => {
    if (!fullName) {
      setIsValid(false);
      setError("Họ và tên là bắt buộc");
      return false;
    }

    if (fullName.length < 3) {
      setIsValid(false);
      setError("Họ và tên phải có ít nhất 3 ký tự");
      return false;
    }

    if (fullName.length > 50) {
      setIsValid(false);
      setError("Họ và tên không được vượt quá 50 ký tự");
      return false;
    }

    setIsValid(true);
    setError(null);
    return true;
  }, []);

  return { isValid, error, validate };
};
