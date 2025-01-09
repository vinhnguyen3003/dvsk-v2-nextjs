"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";

const NftTagName = () => {
  const nftDialogData = useAppSelector((state) => state.giftbox.nftDialogData);

  return (
    <div className="relative mt-[14%] flex w-fit items-center xl:mt-[2%] xl:-translate-x-1">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/nft-tag-name.png`}
        alt="tag-name"
        width={640}
        height={250}
        className="scale-x-125 object-fill object-center xl:scale-100"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 pr-6 xl:pr-12">
        <span className="shadow-text font-utmSpring text-[32px] leading-none text-[#FFF2D3] xl:text-[64px]">
          {nftDialogData?.giftboxData.metadata.name}
        </span>
        <div className="flex w-full items-center justify-between">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/tag-name-highlight.png`}
            alt="tag-name-highlight"
            width={170}
            height={32}
            className="w-1/4 object-fill object-center"
          />
          <div className="my-3 flex gap-2">
            <Star className="h-5 w-5 fill-[#E5BA54] text-[#E5BA54] xl:h-8 xl:w-8" />
            <Star className="h-5 w-5 fill-[#E5BA54] text-[#E5BA54] xl:h-8 xl:w-8" />
            <Star className="h-5 w-5 fill-[#E5BA54] text-[#E5BA54] xl:h-8 xl:w-8" />
            <Star className="h-5 w-5 fill-[#E5BA54] text-[#E5BA54] xl:h-8 xl:w-8" />
            <Star className="h-5 w-5 fill-[#E5BA54] text-[#E5BA54] xl:h-8 xl:w-8" />
          </div>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/tag-name-highlight.png`}
            alt="tag-name-highlight"
            width={170}
            height={32}
            className="w-1/4 -scale-100 object-fill object-center"
          />
        </div>
      </div>
    </div>
  );
};

export default NftTagName;
