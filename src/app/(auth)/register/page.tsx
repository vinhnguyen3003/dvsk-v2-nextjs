"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookie from "js-cookie";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { HeaderAuth } from "../components/Header";
import { LayoutAuth } from "../components/LayoutAuth";
import { LayoutAuthForm } from "../components/LayoutAuthForm";
import { FormRegister } from "./components/FormRegister";
import MainHeader from "@/components/headers/MainHeader";
import { ACCESS_TOKEN } from "@/constants/auth";

export default function RegisterPage() {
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
            body={<FormRegister />}
          />
        </div>
      </div>

      <LayoutAuth
        urlBackground={`url(${GET_STATIC_IMAGE_URL}/assets/images/auth/register-dvsk-bg.png)`}
        layoutTitle={"Xưng danh tướng sĩ — đăng ký ngay để nhập doanh"}
        renderLayoutForm={
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormRegister />}
          />
        }
      />
    </>
  );
}
