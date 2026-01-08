"use client";

import { cn } from "@/utils";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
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

  const isDisabled =
    !email || !isEmailValid || password?.length < 8 || signInLoading;

  return (
    <section className="flex h-full flex-col justify-between">
      <div className="flex flex-col gap-4">
        <p className="text-lg font-medium">
          Gia nhập ngay bằng tài khoản xã hội – chớ lỡ thời cơ xưng bá
        </p>

        <div className="mb-10 flex w-full flex-col gap-4">
          <div>
            <Input
              name="email"
              value={email}
              onChange={handleChangeEmail}
              placeholder="Nhập email"
              className="h-[46px] border-none bg-[#E7EBEB]"
            />
            {errorEmailMessage && (
              <p className="text-xs text-red-700">{errorEmailMessage}</p>
            )}
          </div>

          <div>
            <InputPassword
              name="password"
              value={password}
              onChange={handleChangePassword}
              placeholder="Nhập mật khẩu"
              className="h-[46px] border-none bg-[#E7EBEB]"
            />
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
      </div>

      <div className="flex flex-col gap-10 lg:mt-0">
        <Button
          className={cn(
            "h-full rounded-lg px-6 py-4 text-base font-semibold",
            isDisabled
              ? "cursor-not-allowed bg-[#E0E3E8] text-[#6B7F82] !opacity-100"
              : "bg-[#BF0D0D] text-neutral-100 hover:bg-red-800",
          )}
          onClick={handleSignIn}
          loading={signInLoading}
          disabled={isDisabled}
        >
          Đăng nhập
        </Button>

        <p className="text-sm text-neutral-700">
          Nhanh tay , chiêu mộ sắp đủ
          <Link href="/register" className="ml-1 font-semibold text-[#6B0E01]">
            Tạo tài khoản ngay
          </Link>
        </p>
      </div>
    </section>
  );
};
