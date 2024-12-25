import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const SkillInformation = () => {
  return (
    <div className="mt-10 grid w-full max-w-[680px] grid-cols-1 gap-4 px-4 md:grid-cols-5">
      {new Array(5).fill(null).map((_, index) => (
        <div
          key={index}
          className="flex cursor-pointer flex-col-reverse items-start gap-4 md:flex-col md:items-center md:gap-2"
        >
          <div className="flex gap-4 md:gap-0">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/skill-sample.png`}
              alt="flag"
              width={100}
              height={100}
              className="h-[56px] w-[56px] flex-shrink-0 object-cover object-center md:h-[80px] md:w-[80px]"
            />
            <span className="inline-block text-base font-bold md:hidden">
              Kỹ năng chủ động dùng sức mạnh nước tấn công kẻ địch
            </span>
          </div>
          <span className="text-center text-2xl font-bold text-[#6B0E01] md:text-lg md:font-medium">
            Tản viên chi hồn
          </span>
        </div>
      ))}
    </div>
  );
};

export default SkillInformation;
