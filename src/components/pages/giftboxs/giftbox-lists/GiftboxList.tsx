import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const GiftboxList = () => {
  return (
    <div className="relative flex flex-1 flex-col items-center gap-9 border-[2px] border-solid border-[#CC9933] bg-gradient-to-b from-[#FFFFC2B2] to-[#F4F4ED] p-8 shadow">
      <span className="bg-gradient-to-r from-[#D4B658] to-[#CB9A00] bg-clip-text text-xl font-bold leading-snug text-transparent md:text-4xl">
        Lựa chọn hộp quà mong muốn
      </span>
      <div className="grid grid-cols-10 gap-9">
        {new Array(100).fill(null).map((_, index) => (
          <Image
            key={index}
            src={`${GET_STATIC_IMAGE_URL}/assets/icons/selected-gift.svg`}
            alt="gift"
            width={30}
            height={30}
            className="h-8 w-8 flex-shrink-0 md:h-8 md:w-8"
          />
        ))}
      </div>
      <div className="absolute inset-4 z-[2] border-[2px] border-solid border-[#CC9933]" />
      <div className="absolute left-[-1px] top-[-1px] z-[1] h-8 w-8 border-[2px] border-solid border-[#CC9933]" />
      <div className="absolute right-[-1px] top-[-1px] z-[1] h-8 w-8 border-[2px] border-solid border-[#CC9933]" />
      <div className="absolute bottom-[-1px] left-[-1px] z-[1] h-8 w-8 border-[2px] border-solid border-[#CC9933]" />
      <div className="absolute bottom-[-1px] right-[-1px] z-[1] h-8 w-8 border-[2px] border-solid border-[#CC9933]" />
    </div>
  );
};

export default GiftboxList;
