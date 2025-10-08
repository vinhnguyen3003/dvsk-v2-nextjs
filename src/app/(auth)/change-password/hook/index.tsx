"use client";

import { changePassword } from "@/apis/authentication.api";
import { responseAuthError } from "@/constants/auth";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { useRouter } from "next/navigation";

export const useChangePasswordForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const router = useRouter();
  const { setChangePasswordFields, resetChangePasswordFields } =
    useBoundActions();

  const loading = useAppSelector(
    (state) => state.authentication.changePasswordFields.loading,
  );
  const { oldPassword, newPassword, confirmPassword } = useAppSelector(
    (state) => state.authentication.changePasswordFields,
  );

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setChangePasswordFields({ [name]: value });
  };

  const handleShowMessage = (errorCode: string) => {
    const findErrorCode = responseAuthError.find(
      (item) => item.errorCode === errorCode,
    );

    if (!findErrorCode)
      return "Đã xảy ra lỗi, xin vui lòng kiểm tra các điều kiện mật khẩu!";

    return findErrorCode.message;
  };

  const handleSubmit = async () => {
    setChangePasswordFields({
      loading: true,
    });

    if (newPassword !== confirmPassword) {
      showErrorMessage({
        description: "Mật khẩu không khớp. Vui lòng kiểm tra lại!",
      });
      setChangePasswordFields({
        loading: false,
      });
      return;
    }

    const res = await changePassword({
      oldPassword,
      newPassword,
    });
    if (res.success) {
      showSuccessMessage({
        description: "Đổi mật khẩu thành công!",
      });

      resetChangePasswordFields();
      router.push("/home");
    } else {
      showErrorMessage({
        errorCode: handleShowMessage(res.data),
      });
    }

    setChangePasswordFields({
      loading: false,
    });
  };

  return {
    oldPassword,
    newPassword,
    confirmPassword,
    loading,
    handleChangePassword,
    handleSubmit,
  };
};
