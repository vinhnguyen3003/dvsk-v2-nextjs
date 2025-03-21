import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { NFT_CHARACTER_LIST } from "@/constants/character";
import { useAppSelector } from "@/hooks/store";
import { ICharacterItem } from "@/types/character";

const NftSkill = () => {
  const nftDialogData = useAppSelector((state) => state.giftbox.nftDialogData);
  const nftData = NFT_CHARACTER_LIST.find(
    (character) => Number(character.id) === nftDialogData?.giftboxData.tokenId,
  ) as Partial<ICharacterItem>;

  return (
    <div className="mt-10 hidden w-full max-w-[640px] grid-cols-1 gap-4 pl-[2%] md:grid-cols-5 xl:grid">
      {nftData?.skills?.map((skill, index) => (
        <div
          key={index}
          className="flex flex-col-reverse items-start gap-4 md:flex-col md:items-center md:gap-2"
        >
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/skills/${skill.image}`}
            alt="skill"
            width={100}
            height={100}
            className="h-[56px] w-[56px] flex-shrink-0 object-cover object-center md:h-[80px] md:w-[80px]"
          />
          <span className="text-center text-2xl font-bold text-[#F4F4ED] md:text-lg md:font-medium">
            {skill.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default NftSkill;
