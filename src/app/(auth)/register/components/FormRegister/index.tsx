"use client";

import { cn } from "@/utils";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { useSignUpForm } from "../../hook";
import { usePasswordValidation } from "@/hooks/usePasswordValidation";
import { InputPassword } from "@/components/commons/form/input/InputPassword";
import { Dot } from "lucide-react";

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

  const { isPasswordValid, passwordValidation } =
    usePasswordValidation(password);

  const isDisabled =
    !email ||
    !isEmailValid ||
    !password ||
    !confirmPassword ||
    !isPasswordValid ||
    password !== confirmPassword;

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

          {password && (
            <div
              className={`mt-3 rounded-md border border-solid bg-neutral-100 px-4 py-2 ${
                passwordValidation.every((rule) => rule.valid)
                  ? "border-green-500"
                  : "border-red-500"
              }`}
            >
              <p className="mb-2">Yêu cầu mật khẩu</p>
              <ul className="grid grid-cols-1 gap-x-1 gap-y-1 text-sm font-semibold lg:grid-cols-2">
                {passwordValidation.map((rule, idx) => {
                  return (
                    <li
                      key={idx}
                      className={`flex items-center ${
                        rule.valid ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      <Dot size={20} />
                      <p className="flex-1 text-sm">{rule.message}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <InputPassword
          name="confirmPassword"
          value={confirmPassword}
          onChange={handleChangePassword}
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
