import { ChangeEvent, useState } from "react";

import { signIn } from "@/apis/authentication.api";
import { useBoundActions } from "@/hooks/useBoundActions";
import useShowToastMessage from "@/hooks/useShowToastMessage";

export const useSignInForm = () => {
  const { setAuthenticationProps } = useBoundActions();
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleChangeEmail = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
  };

  const handleChangePassword = (e: ChangeEvent<HTMLInputElement>) => {
    const password = e.target.value.trim();
    setPassword(password);
  };

  const handleSignIn = async () => {
    setLoading(true);
    const res = await signIn({
      email,
      password,
    });
    if (res.success) {
      showSuccessMessage({
        description: "Login success",
      });
      setAuthenticationProps({
        isLoggedIn: true,
      });
    } else {
      showErrorMessage({
        errorCode: res.code,
      });
    }
    setLoading(false);
  };

  return {
    email,
    password,
    loading,
    handleChangeEmail,
    handleChangePassword,
    handleSignIn,
  };
};
