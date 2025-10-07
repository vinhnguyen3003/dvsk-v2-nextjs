"use client";

import { signUpWithWallet } from "@/apis/authentication.api";
import { USER_WALLET_KEY } from "@/constants/auth";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useEmailValidation } from "@/hooks/useEmailValidation";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import Cookie from "js-cookie";
import { useRouter } from "next/navigation";

export const useUpdateAccountForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const router = useRouter();

  const {
    isValid: isEmailValid,
    error: errorEmailMessage,
    validate,
  } = useEmailValidation();

  const { setSignUpFields } = useBoundActions();

  const walletAddress = Cookie.get(USER_WALLET_KEY);

  const signUpLoading = useAppSelector(
    (state) => state.authentication.signUpFields.loading,
  );
  const { email, password, confirmPassword } = useAppSelector(
    (state) => state.authentication.signUpFields,
  );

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
        description: "Password not match",
      });
      setSignUpFields({
        loading: false,
      });
      return;
    }

    if (!walletAddress) {
      showErrorMessage({ description: "Wallet address is required" });
      setSignUpFields({ loading: false });
      return;
    }

    const res = await signUpWithWallet(
      {
        email,
        password,
      },
      walletAddress,
    );
    if (res.success) {
      showSuccessMessage({
        description: "Update account success",
      });

      router.push("/home");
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
  };
};
