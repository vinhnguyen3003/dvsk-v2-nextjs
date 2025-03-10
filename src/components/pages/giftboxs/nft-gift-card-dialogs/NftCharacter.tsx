import React, { useMemo } from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { PHASE_2_CHARACTER_LIST } from "@/constants/character";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";

const NftCharacter = () => {
  const nftDialogData = useAppSelector((state) => state.giftbox.nftDialogData);
  const nftData = PHASE_2_CHARACTER_LIST.find(
    (character) => Number(character.id) === nftDialogData?.giftboxData.tokenId,
  );
  const blurHaloClassName = useMemo(() => {
    switch (nftData?.level) {
      case 5:
        return "bg-[#F6DFA9]";
      case 4:
        return "bg-[#A64CCC]";
      case 3:
        return "bg-[#A3C8FF]";
      default:
        return "";
    }
  }, [nftData?.level]);

  return (
    <div className="absolute bottom-0 right-0 z-[1] h-full w-full xl:w-1/2">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/models/3D/${nftData?.model}`}
        alt="character"
        width={1000}
        height={1000}
        className="relative z-[3] h-auto w-full translate-y-[45%] scale-150 xl:translate-y-[15%]"
      />
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/character-halo.png`}
        alt="halo"
        width={500}
        height={500}
        className="absolute right-1/2 top-[12%] z-[2] h-auto w-[80%] translate-x-1/2 xl:top-[15%]"
      />
      <div
        className={cn(
          "absolute right-1/2 top-[12%] z-[1] h-1/3 w-2/3 translate-x-1/2 blur-[160px] xl:top-[18%] xl:w-[60%]",
          blurHaloClassName,
        )}
      />
    </div>
  );
};

export default NftCharacter;
