"use client";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useSignUpForm } from "../../hook";

export default function RegisterWithWalletForm() {
  const {
    email,
    password,
    comfirmPassword,
    signUpLoading,
    handleChangeEmail,
    handleChangePassword,
    handleSignUpWithWallet,
  } = useSignUpForm();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex w-full max-w-sm flex-col gap-5 rounded-2xl bg-white p-6 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold">
          Register With Wallet
        </h2>

        <Input
          name="email"
          value={email}
          placeholder="Type email"
          className="border-none bg-neutral-50 py-8"
          onChange={handleChangeEmail}
        />

        <Input
          name="password"
          value={password}
          type="password"
          placeholder="Type password"
          className="border-none bg-neutral-50 py-8"
          onChange={handleChangePassword}
        />

        <Input
          name="comfirmPassword"
          value={comfirmPassword}
          type="password"
          placeholder="Type confirm password"
          className="border-none bg-neutral-50 py-8"
          onChange={handleChangePassword}
        />

        <Button
          className="text-primary-black rounded-full bg-blue-500 py-8 text-base shadow-none hover:bg-blue-300"
          onClick={handleSignUpWithWallet}
          loading={signUpLoading}
        >
          Sign Up
        </Button>
      </div>
    </div>
  );
}
