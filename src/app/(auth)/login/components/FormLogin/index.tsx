"use client";

import { cn } from "@/utils";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { usePasswordValidation } from "@/hooks/usePasswordValidation";
import Link from "next/link";
import { useSignInForm } from "../../hook";
import { InputPassword } from "@/components/commons/form/input/InputPassword";

export const FormLogin = () => {
  const {
    email,
    password,
    handleChangeEmail,
    handleChangePassword,
    handleSignIn,
    signInLoading,
    isEmailValid,
    errorEmailMessage,
  } = useSignInForm();

  const { isPasswordValid } = usePasswordValidation(password);

  const isDisabled = !email || !isEmailValid || !password || !isPasswordValid;

  return (
    <section>
      <p className="mb-4 text-lg font-medium">
        Gia nhập ngay bằng tài khoản xã hội – chớ lỡ thời cơ xưng bá
      </p>

      <div className="mb-10 flex w-full flex-col gap-4">
        <div>
          <Input
            name="email"
            value={email}
            onChange={handleChangeEmail}
            placeholder="Nhập email"
            className="border-none bg-neutral-100 py-8"
          />
          {errorEmailMessage && (
            <p className="text-red-700">{errorEmailMessage}</p>
          )}
        </div>

        <div>
          <InputPassword
            name="password"
            value={password}
            onChange={handleChangePassword}
            placeholder="Nhập mật khẩu"
            className="border-none bg-neutral-100 py-8"
          />

          {!isPasswordValid && password && (
            <p className="text-red-700">Wrong password</p>
          )}
        </div>

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-neutral-500 underline"
          >
            Quên mật khẩu
          </Link>
        </div>
      </div>

      <div className="mt-40 flex flex-col gap-10 lg:mt-0">
        <Button
          className={cn(
            "h-full rounded-lg px-6 py-4 text-base font-semibold",
            isDisabled
              ? "cursor-not-allowed bg-neutral-200 text-neutral-400"
              : "bg-red-700 text-neutral-100 hover:bg-red-800",
          )}
          onClick={handleSignIn}
          loading={signInLoading}
          disabled={isDisabled}
        >
          Đăng nhập
        </Button>

        <p className="text-sm text-neutral-700">
          Nhanh tay , chiêu mộ sắp đủ{" "}
          <Link href="/register" className="text-red-700">
            Tạo tài khoản ngay
          </Link>
        </p>
      </div>
    </section>
  );
};
