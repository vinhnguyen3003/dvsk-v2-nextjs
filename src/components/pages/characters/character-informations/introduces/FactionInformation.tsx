import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { ICastleItem } from "@/types/character";

const FactionInformation = ({ data }: { data: Partial<ICastleItem> }) => {
  return (
    <div className="z-[3] mt-2 flex flex-col items-center justify-center gap-1 md:mt-10 md:flex-row md:gap-5">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/castles/${data.image}`}
        alt="flag"
        width={140}
        height={100}
        className="w-[80px] md:w-[120px]"
      />
      <span className="mt-2 font-utmSpring text-2xl text-[#F4F4ED] md:mt-0 md:text-4xl">
        {data.label}
      </span>
    </div>
  );
};

export default FactionInformation;
