"use client";

import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import useShowToastMessage from "@/hooks/useShowToastMessage";

export const useChangePasswordForm = () => {
  const { showErrorMessage } = useShowToastMessage();

  const { setChangePasswordFields } = useBoundActions();

  const loading = useAppSelector(
    (state) => state.authentication.changePasswordFields.loading,
  );
  const { currentPassword, newPassword, confirmPassword } = useAppSelector(
    (state) => state.authentication.changePasswordFields,
  );

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setChangePasswordFields({ [name]: value });
  };

  const handleSubmit = async () => {
    setChangePasswordFields({
      loading: true,
    });

    if (newPassword !== confirmPassword) {
      showErrorMessage({
        description: "Password not match",
      });
      setChangePasswordFields({
        loading: false,
      });
      return;
    }

    console.log(currentPassword);

    setChangePasswordFields({
      loading: false,
    });
  };

  return {
    currentPassword,
    newPassword,
    confirmPassword,
    loading,
    handleChangePassword,
    handleSubmit,
  };
};
