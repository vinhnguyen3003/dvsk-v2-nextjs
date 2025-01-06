import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const GiftboxCountdown = () => {
  return (
    <div className="relative flex h-[140px] w-full items-center justify-center gap-8 overflow-hidden rounded-lg bg-[#6B0E01] p-4 md:h-[160px]">
      <div className="z-10 flex h-full flex-col justify-between bg-gradient-to-r from-[#FFFFFF] to-[#DED38B] bg-clip-text text-transparent">
        <span className="text-5xl font-semibold md:text-[56px]">05</span>
        <span className="text-2xl font-medium md:text-3xl">Phút</span>
      </div>
      <span className="z-10 bg-gradient-to-r from-[#FFFFFF] to-[#DED38B] bg-clip-text text-5xl font-semibold text-transparent md:text-[56px]">
        :
      </span>
      <div className="z-10 flex h-full flex-col justify-between bg-gradient-to-r from-[#FFFFFF] to-[#DED38B] bg-clip-text text-transparent">
        <span className="text-5xl font-semibold md:text-[56px]">00</span>
        <span className="text-2xl font-medium md:text-3xl">Giây</span>
      </div>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/countdown-flower-pattern.png`}
        alt="pattern"
        width={820}
        height={170}
        className="z-1 absolute inset-0 object-cover object-center"
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#7E000080] to-[#580101]" />
    </div>
  );
};

export default GiftboxCountdown;
