"use client";

import { cn } from "@/utils";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useChangePasswordForm } from "../../hook";
import { usePasswordValidation } from "@/hooks/usePasswordValidation";
import { InputPassword } from "@/components/commons/form/input/InputPassword";
import { PasswordValidation } from "@/app/(auth)/components/PasswordValidation";

export const FormChangePassword = () => {
  const {
    currentPassword,
    newPassword,
    confirmPassword,
    loading,
    handleChangePassword,
    handleSubmit,
  } = useChangePasswordForm();

  const { isPasswordValid, passwordValidation } =
    usePasswordValidation(confirmPassword);

  const isDisabled =
    !currentPassword || !newPassword || !confirmPassword || !isPasswordValid;

  return (
    <section>
      <p className="mb-4 text-lg font-medium">
        Chủ động đổi mật khẩu — bảo toàn cơ nghiệp
      </p>

      <div className="mb-10 flex w-full flex-col gap-4">
        <div>
          <Input
            name="currentPassword"
            value={currentPassword}
            onChange={handleChangePassword}
            placeholder="Nhập mật khẩu hiện tại"
            className="border-none bg-neutral-100 py-8"
          />
        </div>

        <div>
          <InputPassword
            name="newPassword"
            value={newPassword}
            onChange={handleChangePassword}
            placeholder="Nhập mật khẩu mới"
            className="border-none bg-neutral-100 py-8"
          />
        </div>

        <InputPassword
          name="confirmPassword"
          value={confirmPassword}
          onChange={handleChangePassword}
          placeholder="Nhập lại mật khẩu mới"
          className="border-none bg-neutral-100 py-8"
        />

        {confirmPassword && <PasswordValidation rules={passwordValidation} />}
      </div>

      <div className="mt-10 flex flex-row gap-2">
        <Button
          className={cn(
            "h-full w-full rounded-lg px-6 py-4 text-base font-semibold",
            "border border-red-700",
          )}
        >
          Chỉnh sửa
        </Button>

        <Button
          className={cn(
            "h-full w-full rounded-lg px-6 py-4 text-base font-semibold",
            isDisabled
              ? "cursor-not-allowed bg-neutral-200 text-neutral-400"
              : "bg-red-700 text-neutral-100 hover:bg-red-800",
          )}
          onClick={handleSubmit}
          loading={loading}
          disabled={isDisabled}
        >
          Lưu thay đổi
        </Button>
      </div>
    </section>
  );
};
