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

  const isSubmitted = useAppSelector(
    (state) => state.authentication.forgotPasswordFields.isSubmitted,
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
      isSubmitted: true,
    });
  };

  return {
    email,
    handleChangeEmail,
    handleForgotPassword,
    isEmailValid,
    isSubmitted,
    errorEmailMessage,
    forgotPasswordLoading,
  };
};
