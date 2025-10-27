"use client";

import { cn } from "@/utils";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { useSignUpForm } from "../../hook";
import { usePasswordValidation } from "@/hooks/usePasswordValidation";
import { InputPassword } from "@/components/commons/form/input/InputPassword";
import { PasswordValidation } from "@/app/(auth)/components/PasswordValidation";
import { FormMessage } from "./FormMessage";

export const FormRegister = () => {
  const {
    email,
    password,
    confirmPassword,
    isSubmitted,
    handleChangeEmail,
    handleChangePassword,
    handleSignUp,
    signUpLoading,
    isEmailValid,
    errorEmailMessage,
  } = useSignUpForm();

  const { isPasswordValid, passwordValidation } =
    usePasswordValidation(password);

  const isDisabled =
    !email ||
    !isEmailValid ||
    !password ||
    !confirmPassword ||
    !isPasswordValid ||
    password !== confirmPassword;

  if (isSubmitted) {
    return <FormMessage email={email} />;
  }

  return (
    <section>
      <p className="mb-4 text-lg font-medium">
        Đăng ký lập danh — thời cơ dựng nghiệp bá vương
      </p>

      <div className="mb-10 flex w-full flex-col gap-4">
        <div>
          <Input
            name="email"
            value={email}
            onChange={handleChangeEmail}
            placeholder="Nhập email của bạn"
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
        </div>

        <InputPassword
          name="confirmPassword"
          value={confirmPassword}
          onChange={handleChangePassword}
          placeholder="Nhập lại mật khẩu"
          className="border-none bg-neutral-100 py-8"
        />

        {confirmPassword && confirmPassword !== password && (
          <p className="text-red-700">
            Mật khẩu không khớp. Vui lòng kiểm tra lại!
          </p>
        )}

        <PasswordValidation rules={passwordValidation} />

        {/* <Input
          name="refferalCode"
          placeholder="Nhập mã giới thiệu"
          className="border-none bg-neutral-100 py-8"
        />

        <div className="flex items-center gap-2">
          <Checkbox id="readMe" />
          <Label htmlFor="readMe">
            Tôi đã đọc và chấp nhận các điều khoản và chính sách bảo mật
          </Label>
        </div> */}
      </div>
      <div className="mt-40 flex flex-col gap-10 lg:mt-0">
        <Button
          className={cn(
            "h-full rounded-lg px-6 py-4 text-base font-semibold",
            isDisabled
              ? "cursor-not-allowed bg-neutral-200 text-neutral-400"
              : "bg-red-700 text-neutral-100 hover:bg-red-800",
          )}
          onClick={handleSignUp}
          loading={signUpLoading}
          disabled={isDisabled}
        >
          Đăng kí
        </Button>

        <p className="text-sm text-neutral-700">
          Đã có tài khoản?{" "}
          <Link href="/login" className="text-red-700">
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </section>
  );
};
