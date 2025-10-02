"use client";

import { cn } from "@/utils";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { useSignUpForm } from "../../hook";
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
    isEmailValid,
    errorEmailMessage,
  } = useSignUpForm();

  const { isPasswordValid, getInvalidRules } = usePasswordValidation(password);

  const isDisabled =
    !email ||
    !isEmailValid ||
    !password ||
    !confirmPassword ||
    !isPasswordValid ||
    password !== confirmPassword;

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
            <p className="text-red-700">{errorEmailMessage}</p>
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
          {!isPasswordValid && password && (
            <ul className="mt-2 text-sm text-red-700">
              {getInvalidRules().map((msg, idx) => (
                <li key={idx}>• {msg}</li>
              ))}
            </ul>
          )}
        </div>

        <Input
          name="confirmPassword"
          value={confirmPassword}
          onChange={handleChangePassword}
          type="password"
          placeholder="Nhập lại mật khẩu"
          className="border-none bg-neutral-100 py-8"
        />
        {confirmPassword && confirmPassword !== password && (
          <p className="text-red-700">Passwords do not match</p>
        )}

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
              ? "cursor-not-allowed bg-neutral-100 text-neutral-300"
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
