"use client";

import { postSubmission } from "@/apis/collect-email.api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import { handleShowMessage } from "@/helpers/error-code";
import { useAppSelector } from "@/hooks/store";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { SUBMISSION_ENUM } from "@/types/submission";
import { cn } from "@/utils";
import { emailRegex } from "@/utils/regex";
import { useReCaptcha } from "next-recaptcha-v3";
import { useState } from "react";
import { useMediaQuery } from "react-responsive";

export const HomeBannerEmail = () => {
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const [mounted] = useCheckHydrationMismatch();

  const { executeRecaptcha } = useReCaptcha();
  const [email, setEmail] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const isLoggedIn = useAppSelector((state) => state.authentication.isLoggedIn);
  const profile = useAppSelector((state) => state.authentication.profile);

  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.MOBILE}px)`,
  });

  const validate = (): boolean => {
    if (!email) {
      showErrorMessage({
        description: "Email không được để trống!",
      });
      return false;
    }
    if (!emailRegex.test(email)) {
      showErrorMessage({
        description: "Email không đúng định dạng!",
      });
      return false;
    }

    return true;
  };

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value.trim();
    setEmail(email);
  };

  const onSubmit = async () => {
    if (!validate()) return;

    if (!isLoggedIn) {
      showErrorMessage({
        description: "Vui lòng đăng nhập để gửi email đến hệ thống!",
      });
      return;
    }

    if (!profile.email) {
      showErrorMessage({
        description:
          "Vui lòng cập nhập tài khoản của bạn để có thể gửi email đến hệ thống!",
      });
      return;
    }

    try {
      setIsLoading(true);
      const captchaToken = await executeRecaptcha("submission");

      const res = await postSubmission({
        formData: {
          email,
          content: "test flight",
          type: SUBMISSION_ENUM.COLLECT_EMAIL,
          metadata: {},
        },
        captchaToken,
      });

      if (!res.success) {
        showErrorMessage({
          errorCode: handleShowMessage(res.code),
        });
        return;
      }

      showSuccessMessage({
        description: `Bạn đã gửi email ${email} đến hệ thống thành công!`,
      });
      setEmail("");
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return;

  return (
    <div
      className={cn(
        "px-4 py-3",
        "mb-7",
        "h-full w-full",
        "relative",
        "max-w-[343px] sm:max-w-[531px]",
      )}
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "bg-collect-email.png" : "new-bg-collect-email-mobile.png"})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className={cn(
          "bg-white",
          "rounded-lg border border-solid border-[#BF0D0D]",
        )}
      >
        <div className="flex h-full items-center">
          <Input
            name="email"
            value={email}
            onChange={handleChangeEmail}
            placeholder="Nhập email ở đây"
            className={cn(
              "border-none bg-white focus-visible:ring-0 focus-visible:ring-transparent",
              "max-h-[40px]",
            )}
          />
          <Button
            className={cn(
              "h-full w-full rounded-lg px-6 text-base font-semibold",
              "rounded-none bg-[#BF0D0D]",
              "max-h-[40px] max-w-[120px]",
              "rounded-br-md rounded-tr-md",
            )}
            loading={isLoading}
            onClick={() => {
              onSubmit();
            }}
          >
            {!isLoading && (
              <p className={cn("text-base font-normal text-white")}>Gửi</p>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
