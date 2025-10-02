import { signIn } from "@/apis/authentication.api";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useEmailValidation } from "@/hooks/useEmailValidation";
import useShowToastMessage from "@/hooks/useShowToastMessage";

export const useSignInForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const {
    isValid: isEmailValid,
    error: errorEmailMessage,
    validate,
  } = useEmailValidation();

  const { setSignInFields, setAuthenticationProps } = useBoundActions();

  const signInLoading = useAppSelector(
    (state) => state.authentication.signInFields.loading,
  );
  const { email, password } = useAppSelector(
    (state) => state.authentication.signInFields,
  );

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
        errorCode: res.message,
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
