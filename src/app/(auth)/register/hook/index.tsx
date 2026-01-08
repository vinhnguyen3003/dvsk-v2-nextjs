"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect, useState } from "react";
import { signUp } from "@/apis/authentication.api";
import { handleShowMessage } from "@/helpers/error-code";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useEmailValidation } from "@/hooks/useEmailValidation";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { useUsernameValidation } from "@/hooks/useUsernameValidation";
import { useFullNameValidation } from "@/hooks/useFullNameValidation";

export const useSignUpForm = () => {
  const [readMe, setReadMe] = useState(false);
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const { executeRecaptcha } = useReCaptcha();

  const {
    isValid: isEmailValid,
    error: errorEmailMessage,
    validate,
  } = useEmailValidation();

  const {
    isValid: isUsernameValid,
    error: errorUsernameMessage,
    validate: validateUsername,
  } = useUsernameValidation();

  const {
    isValid: isFullNameValid,
    error: errorFullNameMessage,
    validate: validateFullName,
  } = useFullNameValidation();

  const { setSignUpFields, resetSignUpForm } = useBoundActions();

  const signUpLoading = useAppSelector(
    (state) => state.authentication.signUpFields.loading,
  );
  const {
    email,
    password,
    confirmPassword,
    isSubmitted,
    username,
    fullName,
    referrerCode,
  } = useAppSelector((state) => state.authentication.signUpFields);

  useEffect(() => {
    resetSignUpForm();
  }, []);

  const handleChangeReadMe = (checked: boolean) => {
    setReadMe(checked);
  };

  const handleChangeUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
    const username = e.target.value.trim();
    setSignUpFields({ username });
    validateUsername(username);
  };

  const handleChangeFullName = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fullName = e.target.value;
    setSignUpFields({ fullName });
    validateFullName(fullName);
  };

  const handleChangeReferrerCode = (e: React.ChangeEvent<HTMLInputElement>) => {
    const referrerCode = e.target.value.trim();
    setSignUpFields({ referrerCode });
  };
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
        username,
        fullName: fullName || undefined,
        referrerCode,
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
    readMe,
    username,
    fullName,
    referrerCode,
    handleChangeUsername,
    handleChangeFullName,
    handleChangeReferrerCode,
    handleChangeReadMe,
    handleChangeEmail,
    handleChangePassword,
    handleSignUp,
    isEmailValid,
    errorEmailMessage,
    isUsernameValid,
    errorUsernameMessage,
    isFullNameValid,
    errorFullNameMessage,
  };
};
