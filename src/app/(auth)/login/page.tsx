"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/hooks/store";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { HeaderAuth } from "../components/Header";
import { LayoutAuth } from "../components/LayoutAuth";
import { LayoutAuthForm } from "../components/LayoutAuthForm";
import MainHeader from "@/components/headers/MainHeader";
import { FormLogin } from "./components/FormLogin";

export default function LoginPage() {
  const router = useRouter();
  const profile = useAppSelector((state) => state.authentication.profile);

  useEffect(() => {
    if (!profile.email) return router.replace("/home");
  }, []);

  return (
    <>
      <div className="lg:hidden">
        <MainHeader />
        <div className="flex items-center justify-center lg:hidden">
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormLogin />}
          />
        </div>
      </div>

      <LayoutAuth
        urlBackground={`url(${GET_STATIC_IMAGE_URL}/assets/images/auth/login-dvsk-bg.png)`}
        layoutTitle={"Đăng nhập ngay — Mở cổng thành, nhập doanh trại"}
        renderLayoutForm={
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormLogin />}
          />
        }
      />
    </>
  );
}
