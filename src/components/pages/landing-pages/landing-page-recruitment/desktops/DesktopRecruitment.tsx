"use client";

import React from "react";
import Image from "next/image";
import DevidedBackground from "./DevidedBackground";
import RecruitmentCenterText from "./RecruitmentCenterText";
import ToggleButtons from "./ToggleButtons";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";
import { RecruitmentInfoViewType } from "@/types/landingPage";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const DesktopRecruitment = () => {
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.5,
  });
  const recruitmentInfoViewType = useAppSelector(
    (state) => state.landingPage.recruitmentInfoViewType,
  );

  return (
    <div
      ref={ref}
      className="relative h-screen max-h-[1200px] w-full overflow-hidden"
    >
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/left-character-recruitment.png`}
        alt="character"
        width={800}
        height={1080}
        className={cn(
          "absolute -left-[1%] bottom-0 z-[3] h-auto w-[35%] max-w-[700px] transition-transform duration-500 ease-in-out",
          (recruitmentInfoViewType === RecruitmentInfoViewType.Right ||
            !isIntersecting) &&
            "-translate-x-24",
        )}
      />
      <DevidedBackground />
      <RecruitmentCenterText isIntersecting={isIntersecting} />
      <ToggleButtons />
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/right-character-recruitment.png`}
        alt="character"
        width={800}
        height={1080}
        className={cn(
          "absolute -right-[1%] bottom-0 z-[3] h-auto w-1/3 max-w-[700px] transition-transform duration-500 ease-in-out",
          (recruitmentInfoViewType === RecruitmentInfoViewType.Left ||
            !isIntersecting) &&
            "translate-x-24",
        )}
      />
    </div>
  );
};

export default DesktopRecruitment;
