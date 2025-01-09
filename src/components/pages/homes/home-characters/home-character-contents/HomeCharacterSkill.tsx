import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeCharacterSkill = ({
  skills,
}: {
  skills: Array<{ name: string; image: string; description: string }>;
}) => {
  return (
    <div className="grid w-full max-w-[680px] grid-cols-5 gap-2">
      {skills.map((skill, index) => (
        <div
          key={index}
          className="flex flex-col items-center gap-4 md:flex-col md:items-center md:gap-2"
        >
          <div className="flex gap-4 md:gap-0">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/${skill.image}`}
              alt="flag"
              width={100}
              height={100}
              className="h-[56px] w-[56px] flex-shrink-0 object-cover object-center md:h-[104px] md:w-[104px]"
            />
          </div>
          <span className="text-center text-xs font-bold text-black md:text-lg md:font-medium md:text-[#6B0E01]">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default HomeCharacterSkill;
