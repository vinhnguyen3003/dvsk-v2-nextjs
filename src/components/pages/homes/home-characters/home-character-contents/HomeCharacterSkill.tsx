import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeCharacterSkill = () => {
  return (
    <div className="mt-6 grid w-full max-w-[680px] grid-cols-5 gap-4 md:mt-10">
      {new Array(5).fill(null).map((_, index) => (
        <div
          key={index}
          className="flex flex-col items-center gap-4 md:flex-col md:items-center md:gap-2"
        >
          <div className="flex gap-4 md:gap-0">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/skill-sample.png`}
              alt="flag"
              width={100}
              height={100}
              className="h-[56px] w-[56px] flex-shrink-0 object-cover object-center md:h-[104px] md:w-[104px]"
            />
          </div>
          <span className="text-center text-base font-bold text-black md:text-2xl md:font-medium md:text-[#6B0E01]">
            Tản viên chi hồn
          </span>
        </div>
      ))}
    </div>
  );
};

export default HomeCharacterSkill;
