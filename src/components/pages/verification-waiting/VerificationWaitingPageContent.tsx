"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo } from "react";
import { useReCaptcha } from "next-recaptcha-v3";

import { verifyEmail } from "@/apis/authentication.api";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { VERIFICATION_TOKEN_KEY } from "@/constants/auth";
import DoubleCycleLoading from "@/components/commons/DoubleCycleLoading";
import { cn } from "@/utils";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { ERROR_MESSAGE } from "@/constants/message";

const VerificationWaitingPageContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const token = useMemo(
    () => searchParams.get(VERIFICATION_TOKEN_KEY),
    [searchParams],
  );

  const handleVerifyEmail = async (token: string) => {
    const recaptchaToken = await executeRecaptcha("verify_email");

    const res = await verifyEmail(token, recaptchaToken);

    if (res.success) {
      showSuccessMessage({
        description:
          "Email của bạn đã được xác minh thành công. Vui lòng đăng nhập vào tài khoản của mình!",
      });
      router.push("/login");
    } else {
      showErrorMessage({
        errorCode: ERROR_MESSAGE[res.code],
      });
    }
  };

  useEffect(() => {
    if (!token || !loaded) return;

    handleVerifyEmail(token);
  }, [token, loaded]);

  return (
    <div
      className={cn(
        "min-h-screen flex-col items-center justify-center",
        "lg:flex lg:flex-row",
      )}
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/auth/login-dvsk-bg.png)`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="container mx-auto flex h-screen flex-col items-center justify-center p-6 lg:p-20">
        <div className="text-primary-black space-y-2 text-center md:w-[500px] lg:w-[700px]">
          <h1 className="text-2xl font-semibold leading-loose text-white lg:text-[40px]">
            Đang trong quá trình xác thực!
          </h1>
          <p className="text-white lg:text-2xl">
            Cảm ơn bạn đã xác minh email! Tài khoản của bạn đang được kích hoạt.
            Vui lòng chờ trong giây lát, chúng tôi sẽ thiết lập mọi thứ cho bạn.
          </p>
        </div>
        <DoubleCycleLoading className="h-full" />
      </div>
    </div>
  );
};

export default VerificationWaitingPageContent;
