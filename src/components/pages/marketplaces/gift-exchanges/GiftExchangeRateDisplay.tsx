import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const GiftExchangeRateDisplay = () => {
  return (
    <div className="flex items-center gap-1 text-lg font-bold text-[#6B0E01] md:text-2xl">
      <span>1</span>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/icons/unsold-gift.svg`}
        alt="gift"
        width={30}
        height={30}
        className="h-6 w-6 md:h-7 md:w-7"
      />
      <span>=</span>
      <span>200 USDT</span>
    </div>
  );
};

export default GiftExchangeRateDisplay;
