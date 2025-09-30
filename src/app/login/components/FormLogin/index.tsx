"use client";

import { Input } from "@/components/ui/Input";
import { useSignInForm } from "../../hook";
import { Button } from "@/components/ui/Button";

export default function LoginForm() {
  const {
    email,
    password,
    loading,
    handleChangeEmail,
    handleChangePassword,
    handleSignIn,
  } = useSignInForm();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex w-full max-w-sm flex-col gap-5 rounded-2xl bg-white p-6 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold">Login</h2>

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

        <Button
          className="text-primary-black rounded-full bg-blue-500 py-8 text-base shadow-none hover:bg-blue-300"
          onClick={handleSignIn}
          loading={loading}
        >
          Sign In
        </Button>
      </div>
    </div>
  );
}
