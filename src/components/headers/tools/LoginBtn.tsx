"use client";

import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

const LoginBtn = () => {
  const router = useRouter();
  const handleLogin = () => {
    router.push("/login");
  };
  return (
    <Button onClick={handleLogin} size="auto" variant="shadow">
      Đăng nhập
    </Button>
  );
};

export default LoginBtn;
