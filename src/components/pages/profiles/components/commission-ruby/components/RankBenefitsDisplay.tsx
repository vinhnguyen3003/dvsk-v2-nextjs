import React, { useMemo } from "react";

import { LEVEL_UP_REQUIREMENTS_WITH_BENEFITS } from "@/constants/profile";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";

const RankBenefitsDisplay = ({ canLevelUp }: { canLevelUp: boolean }) => {
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);
  const level = LEVEL_UP_REQUIREMENTS_WITH_BENEFITS.find(
    (item) => item.level === currentLevel,
  );

  const borderStyleByLevel = useMemo(() => {
    switch (currentLevel) {
      case 2:
        return "border-[#68B684]";
      case 3:
        return "border-[#0D49AA]";
      case 4:
        return "border-[#9F31CB]";
      case 5:
        return "border-[#6B0E01]";
    }
  }, [currentLevel]);

  if (currentLevel === 5) {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-6 rounded-2xl border border-solid border-[#6B0E01] p-6 md:h-[200px] lg:h-[300px] 2xl:h-[340px] 2xl:w-[720px]">
        <div className="absolute h-full w-full overflow-hidden rounded-2xl">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/highest-level-banner.png`}
            alt="bg"
            fill
            className="object-cover"
          />
          <div className="absolute h-full w-full [background:radial-gradient(65.67%_96.01%_at_50%_3.99%,rgba(195,82,66,0.70)_0%,#560B01_100%)]" />
        </div>
        <div className="relative z-10 flex w-full flex-col items-center justify-center gap-4 rounded-2xl border border-solid border-[#E16857] px-4 py-4 text-center [background:radial-gradient(104.22%_102.82%_at_50%_0%,rgba(198,27,39,0.8)_0%,#771017_100%)] md:px-10 md:py-5 lg:h-full lg:w-[432px] lg:px-10 lg:py-7">
          <h2 className="text-xl font-extrabold text-[#F4F4ED] lg:text-[32px]">
            Lợi ích của cấp {level?.label}
          </h2>
          <p className="font-extrabold text-white lg:text-2xl">
            {level?.benefitDescription}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-6 rounded-2xl border border-solid bg-[#F4F4ED] p-4",
        canLevelUp && "gap-2 px-6 py-2",
        borderStyleByLevel,
      )}
    >
      <h2
        className={cn(
          "text-2xl font-extrabold text-[#A63B2C] lg:text-[32px]",
          canLevelUp && "lg:text-2xl",
        )}
      >
        Lợi ích của cấp {level?.label}
      </h2>
      <div className="relative flex h-[68px] w-full items-center justify-center rounded-2xl bg-[#F0BDC0] lg:h-full lg:w-[432px]">
        <div className="absolute h-full w-full rounded-2xl [background:radial-gradient(104.22%_102.82%_at_50%_0%,rgba(198,_27,_39,_0.5)_0%,#4F0B10_100%)]" />
        <div className="absolute h-full w-full overflow-hidden opacity-30">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-bg.png`}
            alt="bg"
            fill
            quality={100}
            className="object-cover object-top"
          />
        </div>
        <p
          className={cn(
            "z-10 px-4 py-4 text-center font-extrabold text-white md:px-10 md:py-5 lg:px-16 lg:py-2 lg:text-2xl",
            canLevelUp && "lg:px-4 lg:py-3 lg:text-xl",
          )}
        >
          {level?.benefitDescription}
        </p>
      </div>
    </div>
  );
};

export default RankBenefitsDisplay;
