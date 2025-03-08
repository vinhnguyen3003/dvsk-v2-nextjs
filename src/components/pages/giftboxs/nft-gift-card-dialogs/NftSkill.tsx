import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const NftSkill = () => {
  return (
    <div className="mt-10 hidden w-full max-w-[640px] grid-cols-1 gap-4 pl-[2%] md:grid-cols-5 xl:grid">
      {new Array(5).fill(null).map((_, index) => (
        <div
          key={index}
          className="flex flex-col-reverse items-start gap-4 md:flex-col md:items-center md:gap-2"
        >
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/skill-sample.png`}
            alt="skill"
            width={100}
            height={100}
            className="h-[56px] w-[56px] flex-shrink-0 object-cover object-center md:h-[80px] md:w-[80px]"
          />
          <span className="text-center text-2xl font-bold text-[#F4F4ED] md:text-lg md:font-medium">
            Tản viên chi hồn
          </span>
        </div>
      ))}
    </div>
  );
};

export default NftSkill;
