"use client";

import React from "react";
import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { NFT_CHARACTER_LIST } from "@/constants/character";

const NftTagName = () => {
  const nftDialogData = useAppSelector((state) => state.giftbox.nftDialogData);
  const nftData = NFT_CHARACTER_LIST.find(
    (character) => Number(character.id) === nftDialogData?.giftboxData.tokenId,
  );

  return (
    <div className="relative mt-[10%] flex w-fit items-center xl:mt-[2%] xl:-translate-x-1">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/${nftData?.level}-star-nft-tag-name.png`}
        alt="tag-name"
        width={640}
        height={250}
        className="scale-x-150 object-fill object-center xl:scale-100"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center xl:gap-2 xl:p-4 xl:pr-12">
        <span className="shadow-text font-utmSpring text-[32px] leading-none text-[#FFF2D3] xl:text-[64px]">
          {nftData?.name}
        </span>
        <div className="flex w-full items-center justify-between">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/tag-name-highlight.png`}
            alt="tag-name-highlight"
            width={170}
            height={32}
            className="w-1/4 object-fill object-center"
          />
          <div className="my-1 flex gap-1 xl:my-3 xl:gap-2">
            {new Array(nftData?.level).fill("").map((_, index) => (
              <i
                key={index}
                className="icon-star text-2xl text-[#E5BA54] xl:text-4xl"
              />
            ))}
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
