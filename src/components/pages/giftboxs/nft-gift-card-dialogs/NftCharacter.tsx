import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const NftCharacter = () => {
  return (
    <div className="absolute bottom-0 right-0 z-[1] w-full xl:w-1/2">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/full-character-sample.png`}
        alt="background"
        width={1000}
        height={1000}
        className="relative z-[3] h-auto w-full translate-x-[10%] translate-y-[-10%] scale-125 xl:translate-y-[30%]"
      />
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/character-halo.png`}
        alt="background"
        width={500}
        height={500}
        className="absolute right-1/2 top-[-120px] z-[2] h-auto w-[90%] translate-x-1/2 xl:top-[5%]"
      />
      <div className="absolute right-1/2 top-[-120px] z-[1] h-1/2 w-1/2 translate-x-1/2 bg-[#F6DFA9] blur-[160px] xl:top-[10%] xl:w-[60%]" />
    </div>
  );
};

export default NftCharacter;
