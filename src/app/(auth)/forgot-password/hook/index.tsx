"use client";

import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useEmailValidation } from "@/hooks/useEmailValidation";

export const useForgotPasswordForm = () => {
  const {
    isValid: isEmailValid,
    error: errorEmailMessage,
    validate,
  } = useEmailValidation();

  const { setForgotPasswordFields } = useBoundActions();

  const forgotPasswordLoading = useAppSelector(
    (state) => state.authentication.forgotPasswordFields.loading,
  );
  const email = useAppSelector(
    (state) => state.authentication.forgotPasswordFields.email,
  );

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value.trim();
    setForgotPasswordFields({ email });
    validate(email);
  };

  const handleForgotPassword = async () => {
    setForgotPasswordFields({
      loading: true,
    });

    console.log(email);

    setForgotPasswordFields({
      loading: false,
    });
  };

  return {
    email,
    handleChangeEmail,
    handleForgotPassword,
    isEmailValid,
    errorEmailMessage,
    forgotPasswordLoading,
  };
};
