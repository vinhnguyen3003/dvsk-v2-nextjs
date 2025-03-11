import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { ICastleItem } from "@/types/character";

const FactionInformation = ({ data }: { data: Partial<ICastleItem> }) => {
  return (
    <div className="mt-12 flex flex-col items-center lg:mt-24 lg:flex-row lg:items-start lg:gap-8">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/castles/${data.image}`}
        alt="flag"
        width={440}
        height={360}
        className="h-[120px] w-[140px] lg:h-[360px] lg:w-[440px]"
      />
      <div className="flex flex-col items-center lg:items-start">
        <span className="mt-4 text-2xl font-bold lg:text-6xl">
          {data.label}
        </span>
        <div className="mt-6 text-justify text-base leading-7 lg:mt-6 lg:text-2xl lg:leading-9">
          {data.description}
        </div>
      </div>
    </div>
  );
};

export default FactionInformation;
