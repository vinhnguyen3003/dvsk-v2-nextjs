"use client";

import { signUp } from "@/apis/authentication.api";
import { handleShowMessage } from "@/helpers/error-code";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useEmailValidation } from "@/hooks/useEmailValidation";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect } from "react";

export const useSignUpForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const { executeRecaptcha } = useReCaptcha();

  const {
    isValid: isEmailValid,
    error: errorEmailMessage,
    validate,
  } = useEmailValidation();

  const { setSignUpFields, resetSignUpForm } = useBoundActions();

  const signUpLoading = useAppSelector(
    (state) => state.authentication.signUpFields.loading,
  );
  const { email, password, confirmPassword, isSubmitted } = useAppSelector(
    (state) => state.authentication.signUpFields,
  );

  useEffect(() => {
    resetSignUpForm();
  }, []);

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value.trim();
    setSignUpFields({ email });
    validate(email);
  };

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSignUpFields({ [name]: value });
  };

  const handleSignUp = async () => {
    setSignUpFields({
      loading: true,
    });

    if (password !== confirmPassword) {
      showErrorMessage({
        description: "Mật khẩu không khớp. Vui lòng kiểm tra lại!",
      });
      setSignUpFields({
        loading: false,
      });
      return;
    }

    const token = await executeRecaptcha("register");

    const res = await signUp(
      {
        email,
        password,
      },
      token,
    );

    if (res.success) {
      showSuccessMessage({
        description: "Đăng kí thành công!",
      });
      setSignUpFields({
        isSubmitted: true,
      });
    } else {
      showErrorMessage({
        errorCode: handleShowMessage(res.code),
      });
    }

    setSignUpFields({
      loading: false,
    });
  };

  return {
    email,
    password,
    confirmPassword,
    signUpLoading,
    isSubmitted,
    handleChangeEmail,
    handleChangePassword,
    handleSignUp,
    isEmailValid,
    errorEmailMessage,
  };
};
