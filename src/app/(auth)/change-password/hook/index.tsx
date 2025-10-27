"use client";

import { changePassword } from "@/apis/authentication.api";
import { handleShowMessage } from "@/helpers/error-code";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { useReCaptcha } from "next-recaptcha-v3";
import { useRouter } from "next/navigation";

export const useChangePasswordForm = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const { executeRecaptcha } = useReCaptcha();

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

    const token = await executeRecaptcha("change_password");

    const res = await changePassword(
      {
        oldPassword,
        newPassword,
      },
      token,
    );
    if (res.success) {
      showSuccessMessage({
        description: "Đổi mật khẩu thành công!",
      });

      resetChangePasswordFields();
      router.push("/home");
    } else {
      showErrorMessage({
        errorCode: handleShowMessage(res.code),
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
