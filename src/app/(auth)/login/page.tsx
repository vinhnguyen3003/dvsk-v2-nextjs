"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookie from "js-cookie";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { HeaderAuth } from "../components/Header";
import { LayoutAuth } from "../components/LayoutAuth";
import { LayoutAuthForm } from "../components/LayoutAuthForm";
import MainHeader from "@/components/headers/MainHeader";
import { FormLogin } from "./components/FormLogin";
import { ACCESS_TOKEN } from "@/constants/auth";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    const accessToken = Cookie.get(ACCESS_TOKEN);
    if (!accessToken) return;

    router.push("/home");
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
