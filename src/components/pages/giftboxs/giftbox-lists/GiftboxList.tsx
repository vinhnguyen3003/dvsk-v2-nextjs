import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const GiftboxList = () => {
  return (
    <div className="relative flex flex-1 flex-col items-center gap-5 border-[1px] border-solid border-[#CC9933] bg-gradient-to-b from-[#FFFFC2B2] to-[#F4F4ED] p-6 shadow md:gap-9 md:p-8">
      <span className="z-[4] bg-gradient-to-r from-[#D4B658] to-[#CB9A00] bg-clip-text text-center text-xl font-bold leading-snug text-transparent md:text-3xl md:leading-normal">
        Lựa chọn hộp quà mong muốn
      </span>
      <div className="z-[4] grid h-full w-full grid-cols-5 gap-y-8 md:grid-cols-10">
        {new Array(100).fill(null).map((_, index) => (
          <div
            key={index}
            className="mx-auto h-8 w-8 cursor-pointer md:h-8 md:w-8"
          >
            <Image
              key={index}
              src={`${GET_STATIC_IMAGE_URL}/assets/icons/selected-gift.svg`}
              alt="gift"
              width={30}
              height={30}
              className="h-full w-full flex-shrink-0"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-2 z-[2] border-[2px] border-solid border-[#CC9933] md:inset-4" />
      <div className="absolute left-[-1px] top-[-1px] z-[1] h-6 w-6 border-[2px] border-solid border-[#CC9933] md:h-8 md:w-8" />
      <div className="absolute right-[-1px] top-[-1px] z-[1] h-6 w-6 border-[2px] border-solid border-[#CC9933] md:h-8 md:w-8" />
      <div className="absolute bottom-[-1px] left-[-1px] z-[1] h-6 w-6 border-[2px] border-solid border-[#CC9933] md:h-8 md:w-8" />
      <div className="absolute bottom-[-1px] right-[-1px] z-[1] h-6 w-6 border-[2px] border-solid border-[#CC9933] md:h-8 md:w-8" />
    </div>
  );
};

export default GiftboxList;
