"use client";

import { signIn } from "@/apis/authentication.api";
import { ACCESS_TOKEN } from "@/constants/auth";
import { handleShowMessage } from "@/helpers/error-code";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useEmailValidation } from "@/hooks/useEmailValidation";
import { useFetchProfile } from "@/hooks/useFetchProfile";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import Cookie from "js-cookie";
import { useReCaptcha } from "next-recaptcha-v3";
// import { useRouter } from "next/navigation";
import { useEffect } from "react";

export const useSignInForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const { handleFetchProfile } = useFetchProfile();

  const { executeRecaptcha } = useReCaptcha();

  // const router = useRouter();

  const {
    isValid: isEmailValid,
    error: errorEmailMessage,
    validate,
  } = useEmailValidation();

  const { setSignInFields, setAuthenticationProps, resetSignInForm } =
    useBoundActions();

  const signInLoading = useAppSelector(
    (state) => state.authentication.signInFields.loading,
  );
  const { email, password } = useAppSelector(
    (state) => state.authentication.signInFields,
  );

  useEffect(() => {
    resetSignInForm();
  }, []);

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value.trim();
    setSignInFields({ email });
    validate(email);
  };

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSignInFields({ [name]: value });
  };

  const handleSignIn = async () => {
    setSignInFields({
      loading: true,
    });

    const token = await executeRecaptcha("login");

    const res = await signIn(
      {
        email,
        password,
      },
      token,
    );

    if (res.success) {
      const accessToken = res.data?.access_token;
      showSuccessMessage({
        description: "Đăng nhập thành công!",
      });
      setAuthenticationProps({
        isLoggedIn: true,
      });

      Cookie.set(ACCESS_TOKEN, accessToken);

      // router.push("/home");
      window.location.href = "/home";
      handleFetchProfile();
    } else {
      showErrorMessage({
        errorCode: handleShowMessage(res.code),
      });
    }

    setSignInFields({
      loading: false,
    });
  };

  return {
    email,
    password,
    handleChangeEmail,
    handleChangePassword,
    handleSignIn,
    isEmailValid,
    errorEmailMessage,
    signInLoading,
  };
};
