import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const ToggleButtons = () => {
  return (
    <div className="absolute bottom-0 left-[8%] right-[8%] z-[4] flex h-[18%] justify-between">
      <div className="flex h-[132px] w-[132px] cursor-pointer items-center justify-center rounded-full bg-[#6B0E01] transition-transform ease-in-out hover:rotate-12 hover:scale-105">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/drum-icon.svg`}
          alt="drum-icon"
          width={85}
          height={85}
          className="h-auto w-[85px]"
        />
      </div>
      <div className="flex h-[132px] w-[132px] cursor-pointer items-center justify-center rounded-full bg-[#6B0E01] transition-transform ease-in-out hover:rotate-12 hover:scale-105">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/ball-icon.svg`}
          alt="drum-icon"
          width={85}
          height={85}
          className="h-auto w-[85px]"
        />
      </div>
    </div>
  );
};

export default ToggleButtons;
