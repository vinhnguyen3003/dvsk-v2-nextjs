"use client";

import { cn } from "@/utils";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useForgotPasswordForm } from "../../hook";
import { FormMessage } from "./FormMessage";

export const FormForgotPassword = () => {
  const {
    email,
    handleChangeEmail,
    handleForgotPassword,
    forgotPasswordLoading,
    isSubmitted,
    isEmailValid,
    errorEmailMessage,
  } = useForgotPasswordForm();

  const isDisabled = !email || !isEmailValid;

  if (isSubmitted) {
    return <FormMessage />;
  }

  return (
    <section>
      <p className="mb-4 text-xl font-medium">
        Để khôi phục mật khẩu — nhập email của bạn bên dưới
      </p>

      <div className="flex w-full flex-col gap-80 lg:gap-40">
        <div>
          <Input
            name="email"
            value={email}
            onChange={handleChangeEmail}
            placeholder="Nhập email của bạn"
            className="h-[46px] border-none bg-[#E7EBEB]"
          />
          {errorEmailMessage && (
            <p className="text-xs text-red-700">{errorEmailMessage}</p>
          )}
        </div>

        <Button
          className={cn(
            "h-full rounded-lg px-6 py-4 text-base font-semibold",
            isDisabled
              ? "cursor-not-allowed bg-neutral-200 text-neutral-400"
              : "bg-red-700 text-neutral-100 hover:bg-red-800",
          )}
          onClick={handleForgotPassword}
          loading={forgotPasswordLoading}
          disabled={isDisabled}
        >
          Cài lại mật khẩu
        </Button>
      </div>
    </section>
  );
};
