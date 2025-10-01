import { signUp, signUpWithWallet } from "@/apis/authentication.api";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { setSignUpFields } from "@/reduxs/AuthenticationSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/store";

export const useSignUpForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();
  const dispatch = useAppDispatch();

  const signUpLoading = useAppSelector(
    (state) => state.authentication.signUpFields.loading,
  );
  const { email, password, comfirmPassword } = useAppSelector(
    (state) => state.authentication.signUpFields,
  );

  const { userWallet } = useAppSelector((state) => state.walletConnect);

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value.trim();
    dispatch(setSignUpFields({ email }));
  };

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    dispatch(setSignUpFields({ [name]: value }));
  };

  const handleSignUp = async () => {
    dispatch(
      setSignUpFields({
        loading: true,
      }),
    );
    if (password !== comfirmPassword) {
      showErrorMessage({
        description: "Password not match",
      });
      dispatch(
        setSignUpFields({
          loading: false,
        }),
      );
      return;
    }

    const res = await signUp({
      email,
      password,
    });
    if (res.success) {
      showSuccessMessage({
        description: "Register success",
      });
    } else {
      showErrorMessage({
        errorCode: res.code,
      });
    }
    dispatch(
      setSignUpFields({
        loading: false,
      }),
    );
  };

  const handleSignUpWithWallet = async () => {
    dispatch(
      setSignUpFields({
        loading: true,
      }),
    );
    if (password !== comfirmPassword) {
      showErrorMessage({
        description: "Password not match",
      });
      dispatch(
        setSignUpFields({
          loading: false,
        }),
      );
      return;
    }

    const res = await signUpWithWallet(
      {
        email,
        password,
      },
      userWallet,
    );
    if (res.success) {
      showSuccessMessage({
        description: "Update account success",
      });
    } else {
      showErrorMessage({
        errorCode: res.code,
      });
    }
    dispatch(
      setSignUpFields({
        loading: false,
      }),
    );
  };

  return {
    email,
    password,
    comfirmPassword,
    signUpLoading,
    handleChangeEmail,
    handleChangePassword,
    handleSignUp,
    handleSignUpWithWallet,
  };
};
