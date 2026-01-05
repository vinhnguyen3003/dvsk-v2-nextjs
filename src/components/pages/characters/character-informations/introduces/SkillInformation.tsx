import React, { useState } from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import { ISkillItem } from "@/types/character";
import { cn } from "@/utils";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const SkillInformation = ({ data }: { data: Array<Partial<ISkillItem>> }) => {
  const [mounted] = useCheckHydrationMismatch();
  const isSmallTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });
  const [selectedSkill, setSelectedSkill] = useState(0);

  const handleSelectSkill = (value: number) => {
    if (!isSmallTablet) return;
    setSelectedSkill(value);
  };

  if (!mounted) return;

  return (
    <div className="md:h-auto md:w-[680px]">
      <div className="ml-auto mt-10 grid w-full max-w-[680px] grid-cols-1 justify-between gap-10 px-4 md:grid-cols-5 lg:gap-4">
        {data.map((skill, index) => (
          <div
            key={index}
            className="flex cursor-default flex-col-reverse items-start gap-10 md:cursor-pointer md:flex-col md:items-center md:gap-2"
            onClick={() => handleSelectSkill(index)}
          >
            <div
              className={cn(
                "flex gap-3 rounded-md border-[5px] border-none border-transparent md:gap-0 md:border-solid",
                selectedSkill === index && "border-[#D39400]",
              )}
            >
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/skills/${skill.image}`}
                alt="skill"
                width={100}
                height={100}
                className="h-[56px] w-[56px] flex-shrink-0 object-cover object-center md:h-[80px] md:w-[80px]"
              />

              <div className="flex flex-col md:hidden">
                <span className="font-bold text-[#6B0E01]">{skill.label}</span>
                <span className="text-xs font-semibold">
                  {skill.description}
                </span>
              </div>
            </div>

            <span
              className={cn(
                "hidden text-center text-base font-bold md:block",
                selectedSkill === index
                  ? "text-[#E16857]"
                  : "text-[#E16857] md:text-[#A2AFB1]",
              )}
            >
              {skill.label}
            </span>
          </div>
        ))}
      </div>

      <span className="mt-2 hidden w-full px-10 text-center text-xl font-semibold text-[#F4F4ED] md:inline-block md:min-h-40 md:text-black lg:text-[#F4F4ED]">
        {data[selectedSkill]?.description}
      </span>
    </div>
  );
};

export default SkillInformation;
