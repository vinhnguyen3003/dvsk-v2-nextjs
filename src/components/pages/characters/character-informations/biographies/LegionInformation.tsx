import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { ILegionItem } from "@/types/character";
import { generateUUID } from "@/utils";

const LegionInformation = ({ data }: { data: Array<Partial<ILegionItem>> }) => {
  return (
    <div className="mt-10 flex flex-col items-center gap-10 lg:mt-24 lg:flex-row lg:items-start">
      <span className="mt-4 text-3xl font-bold lg:text-6xl">Binh Đoàn</span>
      <div className="flex gap-10">
        {data.map((legion) => (
          <div
            className="flex flex-col items-center gap-2"
            key={generateUUID()}
          >
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/legions/${legion.image}`}
              alt="flag"
              width={100}
              height={100}
              className="h-[80px] w-[80px] object-cover object-center lg:h-[100px] lg:w-[100px]"
            />
            <span className="text-center text-sm font-medium text-[#000500] md:text-lg">
              {legion.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LegionInformation;
