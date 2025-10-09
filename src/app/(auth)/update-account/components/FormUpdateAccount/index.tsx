"use client";

import { cn } from "@/utils";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { usePasswordValidation } from "@/hooks/usePasswordValidation";
import { InputPassword } from "@/components/commons/form/input/InputPassword";
import { PasswordValidation } from "@/app/(auth)/components/PasswordValidation";
import { useUpdateAccountForm } from "../../hook";
import { FormMessage } from "@/app/(auth)/register/components/FormRegister/FormMessage";

export const FormUpdateAccount = () => {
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
    isSubmitted,
  } = useUpdateAccountForm();

  const router = useRouter();

  const { isPasswordValid, passwordValidation } =
    usePasswordValidation(confirmPassword);

  const isDisabled =
    !email ||
    !isEmailValid ||
    !password ||
    !confirmPassword ||
    !isPasswordValid;

  if (isSubmitted) {
    return (
      <FormMessage
        email={email}
        renderButton={
          <>
            <Button
              onClick={() => router.push("/login")}
              className={cn(
                "h-full rounded-lg px-6 py-4 text-base font-semibold",
                "bg-red-700 text-neutral-100 hover:bg-red-800",
              )}
            >
              Trở lại trang chủ
            </Button>
          </>
        }
      />
    );
  }

  return (
    <section>
      <p className="mb-4 text-lg font-medium">
        Cập nhật thông tin — đón vận hội bá vương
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

        <PasswordValidation rules={passwordValidation} />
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
          Cập nhật thông tin
        </Button>
      </div>
    </section>
  );
};
