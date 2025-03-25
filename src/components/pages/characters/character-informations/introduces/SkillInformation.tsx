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
    <div className="rounded-2xl from-[#FEFEFCE5] to-[#F4F4EDE5] md:h-auto md:w-[680px] lg:bg-gradient-to-b">
      <div className="ml-auto mt-10 grid w-full max-w-[680px] grid-cols-1 justify-between gap-4 px-4 md:grid-cols-5">
        {data.map((skill, index) => (
          <div
            key={index}
            className="flex cursor-default flex-col-reverse items-start gap-4 md:cursor-pointer md:flex-col md:items-center md:gap-2"
            onClick={() => handleSelectSkill(index)}
          >
            <div
              className={cn(
                "flex gap-4 rounded-md border-[5px] border-none border-transparent md:gap-0 md:border-solid",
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
              <span className="inline-block text-base font-bold md:hidden">
                {skill.description}
              </span>
            </div>
            <span
              className={cn(
                "text-center text-2xl font-bold md:text-lg md:font-medium",
                selectedSkill === index
                  ? "text-[#6B0E01]"
                  : "text-[#6B0E01] md:text-[#404C4E]",
              )}
            >
              {skill.label}
            </span>
          </div>
        ))}
      </div>
      <span className="mt-2 hidden whitespace-pre-line px-10 text-center text-2xl font-bold text-[#6B0E01] md:inline-block md:min-h-40">
        {data[selectedSkill]?.description}
      </span>
    </div>
  );
};

export default SkillInformation;
