import { usernameRegex } from "@/utils/regex";
import { useCallback, useState } from "react";

interface UsernameValidationResult {
  isValid: boolean;
  error: string | null;
  validate: (username: string) => boolean;
}

export const useUsernameValidation = (): UsernameValidationResult => {
  const [isValid, setIsValid] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const validate = useCallback((username: string): boolean => {
    if (!username) {
      setIsValid(false);
      setError("Tên đăng nhập là bắt buộc");
      return false;
    }

    if (username.length < 3) {
      setIsValid(false);
      setError("Tên đăng nhập phải có ít nhất 3 ký tự");
      return false;
    }

    if (username.length > 20) {
      setIsValid(false);
      setError("Tên đăng nhập không được vượt quá 20 ký tự");
      return false;
    }

    if (!usernameRegex.test(username)) {
      setIsValid(false);
      setError(
        "Tên đăng nhập chỉ được chứa chữ cái và số, không chứa ký tự đặc biệt",
      );
      return false;
    }

    setIsValid(true);
    setError(null);
    return true;
  }, []);

  return { isValid, error, validate };
};
