import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const LandingPageJoinNow = () => {
  return (
    <div className="h-screen bg-[#BEC7C8] lg:h-[1080px]">
      <div className="container flex h-full items-center justify-center">
        <div className="relative">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/join-us-banner.png`}
            alt="character"
            width={440}
            height={440}
            className="h-auto w-[320px] lg:w-[440px]"
          />
          <div className="absolute left-1/2 top-0 flex h-[56px] w-[200px] -translate-x-1/2 -translate-y-0 items-center justify-center whitespace-nowrap text-2xl font-bold text-whiteBase lg:h-[110px] lg:w-[440px] lg:-translate-y-1/2 lg:text-[56px]">
            <div className="absolute left-0 top-0 z-[-1] h-full w-full -skew-x-6 bg-[#6B0E01]"></div>
            Tham gia ngay
          </div>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
            alt="logo"
            width={100}
            height={24}
            className="absolute -top-[26%] left-1/2 h-auto w-[128px] -translate-x-1/2 lg:-top-[56%] lg:w-[280px]"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPageJoinNow;
