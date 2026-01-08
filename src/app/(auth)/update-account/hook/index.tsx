"use client";

import { signUpWithWallet } from "@/apis/authentication.api";
import { USER_WALLET_KEY } from "@/constants/auth";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useEmailValidation } from "@/hooks/useEmailValidation";
import { useFetchProfile } from "@/hooks/useFetchProfile";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import Cookie from "js-cookie";
import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect } from "react";

export const useUpdateAccountForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const { executeRecaptcha } = useReCaptcha();

  const {
    isValid: isEmailValid,
    error: errorEmailMessage,
    validate,
  } = useEmailValidation();

  const { setSignUpFields, resetSignUpForm } = useBoundActions();
  const { handleFetchProfile } = useFetchProfile();

  const walletAddress = Cookie.get(USER_WALLET_KEY);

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
        description: "Mật khẩu không khớp. Vui lòng kiểm tra lại",
      });
      setSignUpFields({
        loading: false,
      });
      return;
    }

    if (!walletAddress) {
      showErrorMessage({ description: "Vui lòng liên kết ví!" });
      setSignUpFields({ loading: false });
      return;
    }

    const token = await executeRecaptcha("sign_up_with_wallet");

    const res = await signUpWithWallet(
      {
        email,
        password,
        referrerCode: "",
        username: "",
        fullName: "",
      },
      walletAddress,
      token,
    );

    if (res.success) {
      showSuccessMessage({
        description: "Cập nhật tài khoản thành công!",
      });

      setSignUpFields({
        isSubmitted: true,
      });

      handleFetchProfile();
    } else {
      showErrorMessage({
        errorCode: res.message,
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
    handleChangeEmail,
    handleChangePassword,
    handleSignUp,
    isEmailValid,
    errorEmailMessage,
    isSubmitted,
  };
};
