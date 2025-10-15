"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/hooks/store";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { HeaderAuth } from "../components/Header";
import { LayoutAuth } from "../components/LayoutAuth";
import { LayoutAuthForm } from "../components/LayoutAuthForm";
import { FormUpdateAccount } from "./components/FormUpdateAccount";
import MainHeader from "@/components/headers/MainHeader";

export default function UpdateAccountPage() {
  const router = useRouter();
  const profile = useAppSelector((state) => state.authentication.profile);

  useEffect(() => {
    if (!profile.email) return;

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
            body={<FormUpdateAccount />}
          />
        </div>
      </div>

      <LayoutAuth
        urlBackground={`url(${GET_STATIC_IMAGE_URL}/assets/images/auth/register-dvsk-bg.png)`}
        layoutTitle={"Chiêu mộ tướng tài — ghi danh ngay hôm nay"}
        renderLayoutForm={
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormUpdateAccount />}
          />
        }
      />
    </>
  );
}
