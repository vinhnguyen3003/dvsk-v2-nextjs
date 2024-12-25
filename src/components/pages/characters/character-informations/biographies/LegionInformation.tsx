import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const LegionInformation = () => {
  return (
    <div className="mt-10 flex flex-col items-center gap-10 lg:mt-24 lg:flex-row lg:items-start">
      <span className="mt-4 text-3xl font-bold lg:text-6xl">Binh Đoàn</span>
      <div className="flex gap-10">
        {new Array(3).fill(null).map((_, index) => (
          <div className="flex flex-col items-center gap-2" key={index}>
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/skill-sample.png`}
              alt="flag"
              width={100}
              height={100}
              className="h-[80px] w-[80px] object-cover object-center lg:h-[100px] lg:w-[100px]"
            />
            <span className="text-center text-sm font-medium text-[#000500] md:text-lg">
              Bộ binh
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LegionInformation;
