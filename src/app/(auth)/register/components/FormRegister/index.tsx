"use client";

import { cn } from "@/utils";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { useSignUpForm } from "../../hook";
import { useEmailValidation } from "@/hooks/useEmailValidation";
import { usePasswordValidation } from "@/hooks/usePasswordValidation";

export const FormRegister = () => {
  const {
    email,
    password,
    confirmPassword,
    handleChangeEmail,
    handleChangePassword,
    handleSignUp,
    signUpLoading,
  } = useSignUpForm();

  const { isValid: isEmailValid, error: errorEmailMessage } =
    useEmailValidation();

  const { passwordValidation, isPasswordValid } =
    usePasswordValidation(password);

  const isDisabled =
    !email || !isEmailValid || !passwordValidation || isPasswordValid;

  return (
    <section>
      <p className={cn("mb-4 text-lg font-medium")}>
        Đăng ký lập danh — thời cơ dựng nghiệp bá vương
      </p>

      <div className={cn("mb-10 flex w-full flex-col gap-4")}>
        <div>
          <Input
            name="email"
            value={email}
            onChange={handleChangeEmail}
            placeholder="Nhập email của bạn"
            className="border-none bg-neutral-100 py-8"
          />
          {errorEmailMessage && (
            <p className="text-primary-red">{errorEmailMessage}</p>
          )}
        </div>

        <div>
          <Input
            name="password"
            value={password}
            onChange={handleChangePassword}
            type="password"
            placeholder="Nhập mật khẩu"
            className="border-none bg-neutral-100 py-8"
          />
        </div>

        <Input
          name="confirmPassword"
          value={confirmPassword}
          onChange={handleChangePassword}
          type="password"
          placeholder="Nhập lại mật khẩu"
          className="border-none bg-neutral-100 py-8"
        />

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
      <div className="flex flex-col gap-10">
        <Button
          className="w-full bg-neutral-100 py-8 text-base text-neutral-500 shadow-none hover:bg-neutral-200"
          onClick={handleSignUp}
          loading={signUpLoading}
          disabled={isDisabled}
        >
          Đăng kí
        </Button>

        <p className="text-sm text-neutral-700">
          Đã có tài khoản?{" "}
          <Link href="/login" className="text-red-500">
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </section>
  );
};
