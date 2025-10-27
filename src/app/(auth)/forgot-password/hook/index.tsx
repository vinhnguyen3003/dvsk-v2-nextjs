"use client";

import { forgotPassword } from "@/apis/authentication.api";
import { handleShowMessage } from "@/helpers/error-code";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useEmailValidation } from "@/hooks/useEmailValidation";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { useReCaptcha } from "next-recaptcha-v3";

export const useForgotPasswordForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const { executeRecaptcha } = useReCaptcha();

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

    const token = await executeRecaptcha("forgot_password");

    const res = await forgotPassword(email, token);
    if (res.success) {
      showSuccessMessage({
        description: "Đã gửi mail xác minh. Vui lòng kiểm tra email của bạn!",
      });
      setForgotPasswordFields({
        isSubmitted: true,
      });
    } else {
      showErrorMessage({
        errorCode: handleShowMessage(res.code),
      });
    }

    setForgotPasswordFields({
      loading: false,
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
